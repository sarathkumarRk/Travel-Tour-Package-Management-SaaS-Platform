from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.tour_guide import TourGuide
from app.models.guide_assignment import GuideAssignment
from app.models.booking import Booking
from app.models.traveler import Traveler

from app.depens.auth import guide_required


router = APIRouter(
    prefix="/guide-dashboard",
    tags=["Guide Dashboard"]
)


@router.get("/stats")
def dashboard_stats(
    db: Session = Depends(get_db),
    current_user=Depends(guide_required)
):

    guide = db.query(TourGuide).filter(
        TourGuide.user_id == current_user.id
    ).first()

    if not guide:

        return {
            "assigned_trips": 0,
            "travelers": 0,
            "ongoing_trips": 0,
            "completed_trips": 0
        }

    assignments = db.query(
        GuideAssignment
    ).filter(
        GuideAssignment.guide_id == guide.id
    ).all()

    package_ids = [
        item.package_id
        for item in assignments
    ]

    assigned_trips = len(package_ids)

    bookings = db.query(
        Booking
    ).filter(
        Booking.package_id.in_(package_ids)
    ).all()

    booking_ids = [
        booking.id
        for booking in bookings
    ]

    travelers = db.query(
        Traveler
    ).filter(
        Traveler.booking_id.in_(booking_ids)
    ).count()

    ongoing = db.query(
        Booking
    ).filter(
        Booking.package_id.in_(package_ids),
        Booking.booking_status == "ongoing"
    ).count()

    completed = db.query(
        Booking
    ).filter(
        Booking.package_id.in_(package_ids),
        Booking.booking_status == "completed"
    ).count()

    return {

        "assigned_trips": assigned_trips,

        "travelers": travelers,

        "ongoing_trips": ongoing,

        "completed_trips": completed

    }