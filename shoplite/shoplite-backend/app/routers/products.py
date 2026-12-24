import math
from typing import Annotated

from fastapi import APIRouter, HTTPException, Query, status

from app.data.products import products
from app.schemas.product import (
    PaginatedProducts,
    ProductCreate,
    ProductResponse,
    ProductUpdate,
)

router = APIRouter(prefix="/products", tags=["products"])


@router.get("", response_model=PaginatedProducts)
def get_products(
    category: str | None = None,
    q: Annotated[str | None, Query(max_length=100)] = None,
    limit: Annotated[int, Query(ge=1, le=100)] = 10,
    page: Annotated[int, Query(ge=1)] = 1,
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


@router.get("/{product_id}", response_model=ProductResponse)
def get_product(product_id: int):
    for product in products:
        if product["id"] == product_id:
            return product
    raise HTTPException(status_code=404, detail="Product not found")


@router.post(
    "",
    response_model=ProductResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_product(product: ProductCreate):
    new_id = max((p["id"] for p in products), default=0) + 1
    new_product = {"id": new_id, **product.model_dump()}
    products.append(new_product)
    return new_product


@router.patch("/{product_id}", response_model=ProductResponse)
def update_product(product_id: int, product_update: ProductUpdate):
    updates = product_update.model_dump(exclude_unset=True)
    for product in products:
        if product["id"] == product_id:
            product.update(updates)
            return product
    raise HTTPException(status_code=404, detail="Product not found")


@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_product(product_id: int):
    for index, product in enumerate(products):
        if product["id"] == product_id:
            products.pop(index)
            return
    raise HTTPException(status_code=404, detail="Product not found")
