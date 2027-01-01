import math

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models.product import Product
from app.models.product_variant import ProductVariant


def list_products(
    db: Session,
    q: str | None = None,
    limit: int = 10,
    page: int = 1,
):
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

    if q and q.strip():
        stmt = stmt.where(Product.title.ilike(f"%{q.strip()}%"))

    count_stmt = select(func.count()).select_from(stmt.subquery())
    total = db.scalar(count_stmt) or 0
    total_pages = math.ceil(total / limit) if total > 0 else 0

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
