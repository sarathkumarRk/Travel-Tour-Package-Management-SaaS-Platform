from pydantic import BaseModel
from datetime import datetime


class RefundCreate(BaseModel):
    booking_id: int
    refund_amount: float


class RefundResponse(BaseModel):
    id: int
    booking_id: int
    refund_amount: float
    refund_status: str
    created_at: datetime

    class Config:
        from_attributes = True