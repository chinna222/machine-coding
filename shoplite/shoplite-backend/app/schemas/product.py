from decimal import Decimal

from pydantic import BaseModel, Field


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
