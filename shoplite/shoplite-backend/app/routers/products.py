from decimal import Decimal
from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.product import (
    PaginatedProducts,
    ProductDetailResponse,
    SortBy,
)
from app.services import product_service
from app.services.attribute_filters import InvalidFilterError

router = APIRouter(prefix="/products", tags=["products"])


@router.get("", response_model=PaginatedProducts)
def get_products(
    db: Annotated[Session, Depends(get_db)],
    category: str | None = None,
    q: Annotated[str | None, Query(max_length=100)] = None,
    brand: Annotated[str | None, Query(max_length=100)] = None,
    min_price: Annotated[Decimal | None, Query(ge=0)] = None,
    max_price: Annotated[Decimal | None, Query(ge=0)] = None,
    in_stock: bool = False,
    attr: Annotated[
        list[str] | None,
        Query(
            max_length=20,
            description="Repeatable name:operator:value, e.g. ram_gb:gte:8",
        ),
    ] = None,
    sort_by: SortBy | None = None,
    limit: Annotated[int, Query(ge=1, le=100)] = 10,
    page: Annotated[int, Query(ge=1)] = 1,
):
    try:
        return product_service.list_products(
            db,
            category=category,
            q=q,
            brand=brand,
            min_price=min_price,
            max_price=max_price,
            in_stock=in_stock,
            attrs=attr or [],
            sort_by=sort_by,
            limit=limit,
            page=page,
        )
    except InvalidFilterError as error:
        raise HTTPException(status_code=422, detail=str(error)) from error


@router.get("/{product_id}", response_model=ProductDetailResponse)
def get_product(db: Annotated[Session, Depends(get_db)], product_id: int):
    product = product_service.get_product_by_id(db, product_id)
    if product is None:
        raise HTTPException(status_code=404, detail="Product not found")
    return product
