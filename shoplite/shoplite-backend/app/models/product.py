from typing import TYPE_CHECKING, Any

from sqlalchemy import ForeignKey, String, Text, text
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base

if TYPE_CHECKING:
    from app.models.product_variant import ProductVariant


class Product(Base):
    __tablename__ = "products"

    id: Mapped[int] = mapped_column(primary_key=True)

    title: Mapped[str] = mapped_column(String(200))

    description: Mapped[str] = mapped_column(Text)

    brand: Mapped[str | None] = mapped_column(String(100))

    category_id: Mapped[int] = mapped_column(
        ForeignKey("categories.id"), index=True
    )

    thumbnail: Mapped[str | None] = mapped_column(String(2048))

    specifications: Mapped[dict[str, Any]] = mapped_column(
        JSONB,
        default=dict,
        server_default=text("'{}'::jsonb"),
    )

    variants: Mapped[list["ProductVariant"]] = relationship()
