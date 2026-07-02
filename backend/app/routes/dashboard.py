from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db

from app.models.tour_package import TourPackage
from app.models.booking import Booking
from app.models.payment import Payment

from app.depens.auth import admin_required


router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/stats")
def dashboard_stats(
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):

    total_packages = db.query(
        TourPackage
    ).count()

    total_bookings = db.query(
        Booking
    ).count()

    total_revenue = db.query(
        func.sum(Payment.amount)
    ).scalar()

    if total_revenue is None:
        total_revenue = 0

    upcoming_tours = db.query(
        Booking
    ).filter(
        Booking.booking_status == "confirmed"
    ).count()

    return {
        "total_packages": total_packages,
        "total_bookings": total_bookings,
        "total_revenue": total_revenue,
        "upcoming_tours": upcoming_tours
    }


@router.get("/monthly-revenue")
def monthly_revenue(
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):

    revenue = db.query(
        func.date(Payment.created_at),
        func.sum(Payment.amount)
    ).group_by(
        func.date(Payment.created_at)
    ).all()

    return [
        {
            "date": str(row[0]),
            "total_revenue": float(row[1])
        }
        for row in revenue
    ]

@router.get("/popular-destinations")
def popular_destinations(
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):

    result = db.query(
        TourPackage.destination.label("destination"),
        func.count(Booking.id).label("total_bookings")
    ).join(
        Booking,
        Booking.package_id == TourPackage.id
    ).group_by(
        TourPackage.destination
    ).all()

    return [
        {
            "destination": row.destination,
            "total_bookings": row.total_bookings
        }
        for row in result
    ]


@router.get("/booking-trends")
def booking_trends(
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):

    result = db.query(
        Booking.booking_status.label("booking_status"),
        func.count(Booking.id).label("total_bookings")
    ).group_by(
        Booking.booking_status
    ).all()

    return [
        {
            "booking_status": row.booking_status,
            "total_bookings": row.total_bookings
        }
        for row in result
    ]