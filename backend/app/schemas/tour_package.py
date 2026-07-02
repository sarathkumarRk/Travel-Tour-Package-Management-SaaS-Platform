from pydantic import BaseModel

from datetime import date
from datetime import datetime


class TourPackageCreate(BaseModel):
    title: str
    destination: str
    description: str
    duration: str
    start_date: date
    end_date: date
    package_price: float
    max_capacity: int
    available_slots: int
    image_url: str


class TourPackageUpdate(BaseModel):
    title: str
    destination: str
    description: str
    duration: str
    start_date: date
    end_date: date
    package_price: float
    max_capacity: int
    available_slots: int


class TourPackageResponse(BaseModel):
    id: int
    title: str
    destination: str
    description: str
    duration: str
    start_date: date
    end_date: date
    package_price: float
    max_capacity: int
    available_slots: int
    image_url: str | None
    created_at: datetime

    class Config:
        from_attributes = True