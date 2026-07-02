from pydantic import BaseModel
from datetime import datetime


class PaymentCreate(BaseModel):
    booking_id: int
    amount: float


class PaymentResponse(BaseModel):
    id: int
    booking_id: int
    stripe_payment_id: str
    amount: float
    status: str
    created_at: datetime

    class Config:
        from_attributes = True