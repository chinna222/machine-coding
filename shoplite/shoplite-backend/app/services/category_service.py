from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.category import Category


def get_categories(db: Session, parent_id: int | None = None):
    stmt = select(Category)

    if parent_id is not None:
        stmt = stmt.where(Category.parent_id == parent_id)

    stmt = stmt.order_by(Category.id)

    return db.scalars(stmt).all()
