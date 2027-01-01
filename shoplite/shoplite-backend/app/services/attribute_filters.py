import operator
import re
from dataclasses import dataclass
from decimal import Decimal
from typing import Any

from sqlalchemy import ColumnElement, Numeric, cast, func

from app.models.product import Product
from app.models.product_variant import ProductVariant


class InvalidFilterError(ValueError):
    """Raised when a product filter is malformed or unsupported."""


@dataclass(frozen=True)
class AttributeDefinition:
    column: Any
    is_number: bool


# Variant attributes differ per SKU; specifications are shared by the product.
SUPPORTED_ATTRIBUTES = {
    "ram_gb": AttributeDefinition(ProductVariant.attributes, True),
    "storage_gb": AttributeDefinition(ProductVariant.attributes, True),
    "size": AttributeDefinition(ProductVariant.attributes, False),
    "color": AttributeDefinition(ProductVariant.attributes, False),
    "battery_mah": AttributeDefinition(Product.specifications, True),
    "screen_size_in": AttributeDefinition(Product.specifications, True),
    "capacity_l": AttributeDefinition(Product.specifications, True),
    "power_w": AttributeDefinition(Product.specifications, True),
    "fabric": AttributeDefinition(Product.specifications, False),
}

NUMBER_OPERATORS = {
    "eq": operator.eq,
    "gt": operator.gt,
    "gte": operator.ge,
    "lt": operator.lt,
    "lte": operator.le,
}
TEXT_OPERATORS = {"eq": operator.eq}

NUMBER_PATTERN = re.compile(r"[0-9]{1,10}(\.[0-9]{1,4})?")


def build_attribute_condition(raw_filter: str) -> ColumnElement[bool]:
    """Convert a 'name:operator:value' filter into a SQL condition."""
    parts = [part.strip() for part in raw_filter.split(":", 2)]
    if len(parts) != 3 or not all(parts):
        raise InvalidFilterError(
            f"Invalid attr '{raw_filter}'. Expected name:operator:value"
        )

    name, operator_name, value = parts

    definition = SUPPORTED_ATTRIBUTES.get(name)
    if definition is None:
        raise InvalidFilterError(
            f"Unsupported attribute '{name}'. "
            f"Supported: {', '.join(SUPPORTED_ATTRIBUTES)}"
        )

    operators = NUMBER_OPERATORS if definition.is_number else TEXT_OPERATORS
    compare = operators.get(operator_name)
    if compare is None:
        raise InvalidFilterError(
            f"Unsupported operator '{operator_name}' for '{name}'. "
            f"Supported: {', '.join(operators)}"
        )

    json_text = definition.column[name].astext

    if definition.is_number:
        if not NUMBER_PATTERN.fullmatch(value):
            raise InvalidFilterError(
                f"Attribute '{name}' requires a numeric value, got '{value}'"
            )
        return compare(cast(json_text, Numeric), Decimal(value))

    return compare(func.lower(json_text), value.lower())
