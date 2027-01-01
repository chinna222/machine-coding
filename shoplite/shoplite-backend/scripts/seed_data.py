import json
from decimal import Decimal
from pathlib import Path

from sqlalchemy import select

from app.database import SessionLocal
from app.models import Category, Product, ProductVariant


def seed_products():
    file_path = Path(__file__).parent / "data" / "products.json"

    products = json.loads(file_path.read_text(encoding="utf-8"))

    with SessionLocal.begin() as db:
        for item in products:
            category = db.scalar(
                select(Category).where(
                    Category.slug == item["category"]
                )
            )

            if category is None:
                raise ValueError(
                    f"Category not found: {item['category']}"
                )

            skus = [variant["sku"] for variant in item["variants"]]

            existing_skus = db.scalars(
                select(ProductVariant.sku).where(
                    ProductVariant.sku.in_(skus)
                )
            ).all()

            if existing_skus:
                if set(existing_skus) == set(skus):
                    print(f"Skipping: {item['title']}")
                    continue

                raise ValueError(f"Partial SKU match: {item['title']}")

            product = Product(
                title=item["title"],
                description=item["description"],
                brand=item["brand"],
                category_id=category.id,
                thumbnail=item["thumbnail"],
                specifications=item["specifications"],
            )

            db.add(product)
            db.flush()

            for variant in item["variants"]:
                product_variant = ProductVariant(
                    product_id=product.id,
                    sku=variant["sku"],
                    price=Decimal(str(variant["price"])),
                    stock=variant["stock"],
                    attributes=variant["attributes"],
                )

                db.add(product_variant)

            print(f"Added: {product.title}")

    print("Seeding completed successfully")


if __name__ == "__main__":
    seed_products()
