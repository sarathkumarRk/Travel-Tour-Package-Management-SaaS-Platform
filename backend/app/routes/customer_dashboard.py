from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.booking import Booking
from app.models.traveler import Traveler
from app.models.payment import Payment

from app.depens.auth import customer_required


router = APIRouter(
    prefix="/customer-dashboard",
    tags=["Customer Dashboard"]
)


@router.get("/stats")
def customer_dashboard(
    db: Session = Depends(get_db),
    current_user=Depends(customer_required)
):

    bookings = db.query(Booking).filter(
        Booking.customer_id == current_user.id
    ).all()

    booking_ids = [
        booking.id
        for booking in bookings
    ]

    total_bookings = len(bookings)

    total_travelers = db.query(
        Traveler
    ).filter(
        Traveler.booking_id.in_(booking_ids)
    ).count()

    total_paid = db.query(
        Payment
    ).filter(
        Payment.booking_id.in_(booking_ids),
        Payment.status == "paid"
    ).count()

    upcoming_trips = db.query(
        Booking
    ).filter(
        Booking.customer_id == current_user.id,
        Booking.booking_status == "confirmed"
    ).count()

    return {

        "total_bookings": total_bookings,

        "total_travelers": total_travelers,

        "total_paid": total_paid,

        "upcoming_trips": upcoming_trips

    }