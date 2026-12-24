import math
from decimal import Decimal
from typing import Annotated

from fastapi import FastAPI, HTTPException, Query, status
from pydantic import BaseModel, Field

app = FastAPI(title="Shoplite API")


class ProductBase(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    price: Decimal = Field(gt=0, max_digits=12, decimal_places=2)
    stock: int = Field(ge=0)
    category: str = Field(min_length=1, max_length=100)


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=200)
    price: Decimal | None = Field(default=None, gt=0, max_digits=12, decimal_places=2)
    stock: int | None = Field(default=None, ge=0)
    category: str | None = Field(default=None, min_length=1, max_length=100)


class ProductResponse(ProductBase):
    id: int


class PaginatedProducts(BaseModel):
    products: list[ProductResponse]
    total: int
    page: int
    limit: int
    total_pages: int


products = [
    {
        "id": 1,
        "title": "Laptop",
        "price": 50000,
        "stock": 10,
        "category": "electronics",
    },
    {
        "id": 2,
        "title": "Mobile",
        "price": 20000,
        "stock": 25,
        "category": "electronics",
    },
    {"id": 3, "title": "Shoes", "price": 3000, "stock": 15, "category": "fashion"},
]


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.get("/products", response_model=PaginatedProducts)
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


@app.get("/products/{product_id}", response_model=ProductResponse)
def get_product(product_id: int):
    for product in products:
        if product["id"] == product_id:
            return product
    raise HTTPException(status_code=404, detail="Product not found")


@app.post(
    "/products",
    response_model=ProductResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_product(product: ProductCreate):
    new_id = max((p["id"] for p in products), default=0) + 1
    new_product = {"id": new_id, **product.model_dump()}
    products.append(new_product)
    return new_product


@app.patch("/products/{product_id}", response_model=ProductResponse)
def update_product(product_id: int, product_update: ProductUpdate):
    updates = product_update.model_dump(exclude_unset=True)
    for product in products:
        if product["id"] == product_id:
            product.update(updates)
            return product
    raise HTTPException(status_code=404, detail="Product not found")


@app.delete("/products/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_product(product_id: int):
    for index, product in enumerate(products):
        if product["id"] == product_id:
            products.pop(index)
            return
    raise HTTPException(status_code=404, detail="Product not found")
