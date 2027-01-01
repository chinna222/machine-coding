from decimal import Decimal
from typing import Any, Literal

from pydantic import BaseModel, ConfigDict

SortBy = Literal[
    "price_asc",
    "price_desc",
    "title_asc",
    "title_desc",
]


class ProductVariantResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    sku: str
    price: Decimal
    stock: int
    attributes: dict[str, Any]


class ProductListResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    brand: str | None
    category_id: int
    thumbnail: str | None
    price: Decimal
    stock: int


class PaginatedProducts(BaseModel):
    items: list[ProductListResponse]
    total: int
    page: int
    limit: int
    total_pages: int


class ProductDetailResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    title: str
    description: str
    brand: str | None
    category_id: int
    thumbnail: str | None
    specifications: dict[str, Any]
    variants: list[ProductVariantResponse]
