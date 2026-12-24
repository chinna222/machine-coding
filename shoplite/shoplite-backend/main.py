import math
from typing import Annotated

from fastapi import FastAPI, HTTPException, Query

app = FastAPI(title="Shoplite API")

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


@app.get("/products")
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


@app.get("/products/{product_id}")
def get_product(product_id: int):
    for product in products:
        print(product)
        if product["id"] == product_id:
            return product
    raise HTTPException(status_code=404, detail="Product not found")
