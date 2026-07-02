from pydantic import BaseModel

from datetime import date
from datetime import datetime


class BookingCreate(BaseModel):

    package_id: int

    travelers_count: int

    total_amount: float

    trip_start_date: date


class BookingResponse(BaseModel):

    id: int

    customer_id: int

    package_id: int

    travelers_count: int

    total_amount: float

    trip_start_date: date

    booking_status: str

    payment_status: str

    created_at: datetime

    class Config:

        from_attributes = True