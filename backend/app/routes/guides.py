from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.tour_guide import TourGuide
from app.models.guide_assignment import GuideAssignment
from app.models.booking import Booking
from app.models.traveler import Traveler
from app.models.tour_package import TourPackage

from app.depens.auth import (
    guide_required,
    admin_required
)


router = APIRouter(
    prefix="/guides",
    tags=["Tour Guides"]
)


@router.post("/create")
def create_tour_guide(
    user_id: int,
    specialization: str,
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):

    existing_guide = db.query(TourGuide).filter(
        TourGuide.user_id == user_id
    ).first()

    if existing_guide:

        raise HTTPException(
            status_code=400,
            detail="Guide already exists."
        )

    guide = TourGuide(
        user_id=user_id,
        specialization=specialization
    )

    db.add(guide)

    db.commit()

    db.refresh(guide)

    return {
        "message": "Tour guide created successfully.",
        "guide": guide
    }


@router.get("/trips")
def view_assigned_trips(
    db: Session = Depends(get_db),
    current_user=Depends(guide_required)
):

    guide = db.query(TourGuide).filter(
        TourGuide.user_id == current_user.id
    ).first()

    if not guide:

        raise HTTPException(
            status_code=404,
            detail="Guide not found."
        )

    assignments = db.query(
        GuideAssignment
    ).filter(
        GuideAssignment.guide_id == guide.id
    ).all()

    return assignments


@router.get("/travelers/{booking_id}")
def view_travelers(
    booking_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(guide_required)
):

    guide = db.query(TourGuide).filter(
        TourGuide.user_id == current_user.id
    ).first()

    if not guide:

        raise HTTPException(
            status_code=404,
            detail="Guide not found."
        )

    booking = db.query(Booking).filter(
        Booking.id == booking_id
    ).first()

    if not booking:

        raise HTTPException(
            status_code=404,
            detail="Booking not found."
        )

    assignment = db.query(
        GuideAssignment
    ).filter(
        GuideAssignment.package_id == booking.package_id,
        GuideAssignment.guide_id == guide.id
    ).first()

    if not assignment:

        raise HTTPException(
            status_code=403,
            detail="You are not assigned to this trip."
        )

    travelers = db.query(
        Traveler
    ).filter(
        Traveler.booking_id == booking_id
    ).all()

    return travelers


@router.get("/upcoming-trips")
def upcoming_trips(
    db: Session = Depends(get_db),
    current_user=Depends(guide_required)
):

    guide = db.query(TourGuide).filter(
        TourGuide.user_id == current_user.id
    ).first()

    if not guide:

        raise HTTPException(
            status_code=404,
            detail="Guide not found."
        )

    assignments = db.query(
        GuideAssignment
    ).filter(
        GuideAssignment.guide_id == guide.id
    ).all()

    package_ids = [
        assignment.package_id
        for assignment in assignments
    ]

    trips = db.query(
        Booking
    ).filter(
        Booking.package_id.in_(package_ids),
        Booking.booking_status == "confirmed"
    ).all()

    return trips


@router.put("/progress/{booking_id}")
def update_trip_progress(
    booking_id: int,
    progress: str,
    db: Session = Depends(get_db),
    current_user=Depends(guide_required)
):

    guide = db.query(TourGuide).filter(
        TourGuide.user_id == current_user.id
    ).first()

    if not guide:

        raise HTTPException(
            status_code=404,
            detail="Guide not found."
        )

    booking = db.query(
        Booking
    ).filter(
        Booking.id == booking_id
    ).first()

    if not booking:

        raise HTTPException(
            status_code=404,
            detail="Booking not found."
        )

    assignment = db.query(
        GuideAssignment
    ).filter(
        GuideAssignment.package_id == booking.package_id,
        GuideAssignment.guide_id == guide.id
    ).first()

    if not assignment:

        raise HTTPException(
            status_code=403,
            detail="You are not assigned to this trip."
        )

    return {
        "message": f"Trip Progress Updated : {progress}"
    }


@router.put("/status/{booking_id}")
def update_trip_status(
    booking_id: int,
    status: str,
    db: Session = Depends(get_db),
    current_user=Depends(guide_required)
):

    guide = db.query(TourGuide).filter(
        TourGuide.user_id == current_user.id
    ).first()

    if not guide:

        raise HTTPException(
            status_code=404,
            detail="Guide not found."
        )

    booking = db.query(
        Booking
    ).filter(
        Booking.id == booking_id
    ).first()

    if not booking:

        raise HTTPException(
            status_code=404,
            detail="Booking not found."
        )

    assignment = db.query(
        GuideAssignment
    ).filter(
        GuideAssignment.package_id == booking.package_id,
        GuideAssignment.guide_id == guide.id
    ).first()

    if not assignment:

        raise HTTPException(
            status_code=403,
            detail="You are not assigned to this trip."
        )

    booking.booking_status = status

    db.commit()

    return {
        "message": "Trip status updated successfully."
    }


@router.post("/assign")
def assign_tour_guide(
    package_id: int,
    guide_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):

    package = db.query(
        TourPackage
    ).filter(
        TourPackage.id == package_id
    ).first()

    if not package:

        raise HTTPException(
            status_code=404,
            detail="Package not found."
        )

    guide = db.query(
        TourGuide
    ).filter(
        TourGuide.id == guide_id
    ).first()

    if not guide:

        raise HTTPException(
            status_code=404,
            detail="Guide not found."
        )

    assignment = GuideAssignment(
        package_id=package_id,
        guide_id=guide_id
    )

    db.add(assignment)

    db.commit()

    db.refresh(assignment)

    return {
        "message": "Tour guide assigned successfully.",
        "assignment": assignment
    }

