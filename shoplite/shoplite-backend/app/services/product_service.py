import math
from collections.abc import Sequence
from decimal import Decimal

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models.category import Category
from app.models.product import Product
from app.models.product_variant import ProductVariant
from app.schemas.product import SortBy
from app.services.attribute_filters import (
    InvalidFilterError,
    build_attribute_condition,
)

SORT_EXPRESSIONS = {
    "price_asc": func.min(ProductVariant.price).asc(),
    "price_desc": func.min(ProductVariant.price).desc(),
    "title_asc": func.lower(Product.title).asc(),
    "title_desc": func.lower(Product.title).desc(),
}


def list_products(
    db: Session,
    category: str | None = None,
    q: str | None = None,
    brand: str | None = None,
    min_price: Decimal | None = None,
    max_price: Decimal | None = None,
    in_stock: bool = False,
    attrs: Sequence[str] = (),
    sort_by: SortBy | None = None,
    limit: int = 10,
    page: int = 1,
):
    if (
        min_price is not None
        and max_price is not None
        and min_price > max_price
    ):
        raise InvalidFilterError("min_price cannot exceed max_price")

    stmt = (
        select(
            Product.id,
            Product.title,
            Product.brand,
            Product.category_id,
            Product.thumbnail,
            func.min(ProductVariant.price).label("price"),
            func.sum(ProductVariant.stock).label("stock"),
        )
        .join(ProductVariant, Product.id == ProductVariant.product_id)
        .group_by(Product.id)
    )

    if category and category.strip():
        category_cte = (
            select(Category.id)
            .where(Category.slug == category.strip())
            .cte(name="category_tree", recursive=True)
        )
        category_cte = category_cte.union_all(
            select(Category.id).where(Category.parent_id == category_cte.c.id)
        )
        stmt = stmt.where(Product.category_id.in_(select(category_cte.c.id)))

    if q and q.strip():
        stmt = stmt.where(Product.title.icontains(q.strip(), autoescape=True))

    if brand and brand.strip():
        stmt = stmt.where(func.lower(Product.brand) == brand.strip().lower())

    # These run in WHERE, before grouping, so every condition must hold for
    # the same variant row. Price and stock then aggregate matching variants.
    if min_price is not None:
        stmt = stmt.where(ProductVariant.price >= min_price)

    if max_price is not None:
        stmt = stmt.where(ProductVariant.price <= max_price)

    if in_stock:
        stmt = stmt.where(ProductVariant.stock > 0)

    for attr in attrs:
        stmt = stmt.where(build_attribute_condition(attr))

    count_stmt = select(func.count()).select_from(stmt.subquery())
    total = db.scalar(count_stmt) or 0
    total_pages = math.ceil(total / limit) if total > 0 else 0

    if sort_by is not None:
        stmt = stmt.order_by(SORT_EXPRESSIONS[sort_by])

    # Product.id breaks ties so pages stay stable.
    stmt = stmt.order_by(Product.id).offset((page - 1) * limit).limit(limit)
    items = db.execute(stmt).mappings().all()

    return {
        "items": items,
        "total": total,
        "page": page,
        "limit": limit,
        "total_pages": total_pages,
    }


def get_product_by_id(db: Session, product_id: int):
    product = db.get(Product, product_id)
    print(product)
    return product
