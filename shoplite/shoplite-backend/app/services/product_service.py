import math

from app.data.products import products
from app.schemas.product import ProductCreate, ProductUpdate


def list_products(
    category: str | None = None,
    q: str | None = None,
    limit: int = 10,
    page: int = 1,
):
    results = products
    category = (category or "").strip().lower()
    q = (q or "").strip().lower()

    if category:
        results = [p for p in results if p["category"].lower() == category]
    if q:
        results = [p for p in results if q in p["title"].lower()]

    total = len(results)
    start = (page - 1) * limit
    end = start + limit
    total_pages = math.ceil(total / limit)

    return {
        "products": results[start:end],
        "total": total,
        "page": page,
        "limit": limit,
        "total_pages": total_pages,
    }


def get_product_by_id(product_id: int):
    for product in products:
        if product["id"] == product_id:
            return product

    return None


def create_product(product: ProductCreate):
    new_id = max((p["id"] for p in products), default=0) + 1
    new_product = {"id": new_id, **product.model_dump()}
    products.append(new_product)
    return new_product


def update_product(product_id: int, product_update: ProductUpdate):
    product = get_product_by_id(product_id)
    if product is None:
        return None

    updates = product_update.model_dump(exclude_unset=True)
    product.update(updates)
    return product


def delete_product(product_id: int) -> bool:
    for index, product in enumerate(products):
        if product["id"] == product_id:
            products.pop(index)
            return True

    return False
