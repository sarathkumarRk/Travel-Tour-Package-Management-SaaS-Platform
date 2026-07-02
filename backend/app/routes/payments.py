from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.booking import Booking
from app.models.payment import Payment
from app.models.user import User

from app.depens.auth import customer_required

from app.services.stripe_service import (
    create_payment,
    get_payment_intent
)

from app.services.email_service import (
    send_booking_confirmation_email,
    send_payment_confirmation_email
)


router = APIRouter(
    prefix="/payments",
    tags=["Payments"]
)


@router.post("/{booking_id}")
def make_payment(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(customer_required)
):

    booking = db.query(Booking).filter(
        Booking.id == booking_id,
        Booking.customer_id == current_user.id
    ).first()

    if not booking:

        raise HTTPException(
            status_code=404,
            detail="Booking not found."
        )

    if booking.payment_status == "paid":

        raise HTTPException(
            status_code=400,
            detail="Payment already completed."
        )

    session = create_payment(
        booking.total_amount
    )

    payment = Payment(

        booking_id=booking.id,

        stripe_payment_id=session.id,

        amount=booking.total_amount,

        status="pending"

    )

    db.add(payment)

    db.commit()

    return {

        "payment_url": session.url

    }


@router.put("/{booking_id}/complete")
async def payment_complete(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(customer_required)
):

    booking = db.query(Booking).filter(
        Booking.id == booking_id,
        Booking.customer_id == current_user.id
    ).first()

    if not booking:

        raise HTTPException(
            status_code=404,
            detail="Booking not found."
        )

    if booking.payment_status == "paid":

        raise HTTPException(
            status_code=400,
            detail="Payment already completed."
        )

    payment = db.query(Payment).filter(
        Payment.booking_id == booking.id
    ).first()

    if not payment:

        raise HTTPException(
            status_code=404,
            detail="Payment session not found."
        )

    payment_intent = get_payment_intent(
        payment.stripe_payment_id
    )

    payment.stripe_payment_id = payment_intent

    payment.status = "paid"

    booking.payment_status = "paid"

    booking.booking_status = "confirmed"

    db.commit()

    db.refresh(payment)

    user = db.query(User).filter(
        User.id == booking.customer_id
    ).first()

    await send_booking_confirmation_email(
        user.email,
        booking.id
    )

    await send_payment_confirmation_email(
        user.email,
        booking.id
    )

    return {

        "message": "Payment completed successfully.",

        "payment": payment

    }