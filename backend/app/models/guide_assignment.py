from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import ForeignKey

from app.database import Base


class GuideAssignment(Base):
    __tablename__ = "guide_assignments"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    package_id = Column(
        Integer,
        ForeignKey("tour_packages.id"),
        nullable=False
    )

    guide_id = Column(
        Integer,
        ForeignKey("tour_guides.id"),
        nullable=False
    )