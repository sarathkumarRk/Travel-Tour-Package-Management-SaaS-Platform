from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.booking import Booking
from app.models.tour_package import TourPackage
from app.models.user import User

from app.schemas.booking import (
    BookingCreate,
    BookingResponse
)

from app.depens.auth import (
    customer_required,
    admin_required
)

from app.services.email_service import (
    send_trip_reminder_email
)


router = APIRouter(
    prefix="/bookings",
    tags=["Bookings"]
)


@router.post(
    "/",
    response_model=BookingResponse
)
def create_booking(
    booking: BookingCreate,
    db: Session = Depends(get_db),
    current_user = Depends(customer_required)
):

    package = db.query(TourPackage).filter(
        TourPackage.id == booking.package_id
    ).first()

    if not package:

        raise HTTPException(
            status_code=404,
            detail="Package not found."
        )

    if booking.travelers_count > package.available_slots:

        raise HTTPException(
            status_code=400,
            detail="Not enough available slots."
        )

    total_amount = (
        package.package_price *
        booking.travelers_count
    )

    new_booking = Booking(
        customer_id=current_user.id,
        package_id=booking.package_id,
        travelers_count=booking.travelers_count,
        total_amount=total_amount,
        trip_start_date=booking.trip_start_date,
        booking_status="pending",
        payment_status="pending"
    )

    db.add(new_booking)

    package.available_slots -= booking.travelers_count

    db.commit()

    db.refresh(new_booking)

    return new_booking


@router.get(
    "/",
    response_model=list[BookingResponse]
)
def booking_history(
    db: Session = Depends(get_db),
    current_user = Depends(customer_required)
):

    bookings = db.query(Booking).filter(
        Booking.customer_id == current_user.id
    ).all()

    return bookings


@router.get(
    "/{booking_id}",
    response_model=BookingResponse
)
def booking_details(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(customer_required)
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

    return booking


@router.get(
    "/admin/all",
    response_model=list[BookingResponse]
)
def manage_bookings(
    db: Session = Depends(get_db),
    current_user = Depends(admin_required)
):

    bookings = db.query(
        Booking
    ).all()

    return bookings


@router.post("/{booking_id}/trip-reminder")
async def trip_reminder(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(customer_required)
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

    user = db.query(User).filter(
        User.id == booking.customer_id
    ).first()

    await send_trip_reminder_email(
        user.email,
        booking.id
    )

    return {
        "message": "Trip reminder sent successfully."
    }

@router.put("/{booking_id}/cancel-request")
def cancel_request(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user = Depends(customer_required)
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

    if booking.booking_status != "confirmed":

        raise HTTPException(
            status_code=400,
            detail="Only confirmed bookings can be cancelled."
        )

    return {
        "message": "Cancellation request submitted successfully."
    }