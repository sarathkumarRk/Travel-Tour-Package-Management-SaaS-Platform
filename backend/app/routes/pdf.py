from fastapi import APIRouter
from fastapi import Depends
from fastapi.responses import FileResponse

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.booking import Booking
from app.models.payment import Payment
from app.models.tour_package import TourPackage

from app.depens.auth import customer_required

from app.services.pdf_service import (
    generate_booking_pdf,
    generate_itinerary_pdf,
    generate_payment_receipt_pdf
)


router = APIRouter(
    prefix="/pdf",
    tags=["PDF"]
)


@router.get("/booking/{booking_id}")
def booking_pdf(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(customer_required)
):

    booking = db.query(Booking).filter(
        Booking.id == booking_id,
        Booking.customer_id == current_user.id
    ).first()

    filename = f"booking_{booking.id}.pdf"

    generate_booking_pdf(
        filename,
        booking
    )

    return FileResponse(
        filename,
        media_type="application/pdf",
        filename=filename
    )


@router.get("/itinerary/{booking_id}")
def itinerary_pdf(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(customer_required)
):

    booking = db.query(Booking).filter(
        Booking.id == booking_id,
        Booking.customer_id == current_user.id
    ).first()

    package = db.query(TourPackage).filter(
        TourPackage.id == booking.package_id
    ).first()

    filename = f"itinerary_{booking.id}.pdf"

    generate_itinerary_pdf(
        filename,
        package,
        booking
    )

    return FileResponse(
        filename,
        media_type="application/pdf",
        filename=filename
    )


@router.get("/payment/{payment_id}")
def payment_receipt(
    payment_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(customer_required)
):

    payment = db.query(Payment).filter(
        Payment.id == payment_id
    ).first()

    filename = f"payment_{payment.id}.pdf"

    generate_payment_receipt_pdf(
        filename,
        payment
    )

    return FileResponse(
        filename,
        media_type="application/pdf",
        filename=filename
    )