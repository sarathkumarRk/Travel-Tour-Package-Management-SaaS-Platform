from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from datetime import date

from app.database import get_db

from app.models.booking import Booking
from app.models.payment import Payment
from app.models.refund import Refund
from app.models.user import User

from app.depens.auth import admin_required

from app.services.stripe_service import create_refund

from app.services.email_service import (
    send_cancellation_email,
    send_refund_email
)


router = APIRouter(
    prefix="/refunds",
    tags=["Refunds"]
)


@router.post("/{booking_id}")
async def process_refund(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(admin_required)
):

    booking = db.query(Booking).filter(
        Booking.id == booking_id
    ).first()

    if not booking:

        raise HTTPException(
            status_code=404,
            detail="Booking not found."
        )

    if booking.booking_status != "confirmed":

        raise HTTPException(
            status_code=400,
            detail="Only confirmed bookings can be cancelled."
        )

    if booking.trip_start_date <= date.today():

        raise HTTPException(
            status_code=400,
            detail="Refund cannot be processed after the trip has started."
        )

    payment = db.query(Payment).filter(
        Payment.booking_id == booking.id
    ).first()

    if not payment:

        raise HTTPException(
            status_code=404,
            detail="Payment not found."
        )

    booking.booking_status = "cancelled"

    refund = Refund(
        booking_id=booking.id,
        refund_amount=payment.amount,
        refund_status="refund_initiated"
    )

    db.add(refund)

    db.commit()

    create_refund(
        payment.stripe_payment_id
    )

    refund.refund_status = "refund_completed"

    db.commit()

    db.refresh(refund)

    user = db.query(User).filter(
        User.id == booking.customer_id
    ).first()

    await send_cancellation_email(
        user.email,
        booking.id
    )

    await send_refund_email(
        user.email,
        booking.id,
        payment.amount
    )

    return {
        "message": "Refund completed successfully.",
        "refund": refund
    }