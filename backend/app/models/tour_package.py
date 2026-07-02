from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Float
from sqlalchemy import Text
from sqlalchemy import Date
from sqlalchemy import DateTime

from datetime import datetime

from app.database import Base


class TourPackage(Base):
    __tablename__ = "tour_packages"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    title = Column(
        String(255),
        nullable=False
    )

    destination = Column(
        String(255),
        nullable=False
    )

    description = Column(
        Text,
        nullable=False
    )

    duration = Column(
        String(100),
        nullable=False
    )

    start_date = Column(
        Date,
        nullable=False
    )

    end_date = Column(
        Date,
        nullable=False
    )

    package_price = Column(
        Float,
        nullable=False
    )

    max_capacity = Column(
        Integer,
        nullable=False
    )

    available_slots = Column(
        Integer,
        nullable=False
    )

    image_url = Column(
        String(500),
        nullable=True
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )
