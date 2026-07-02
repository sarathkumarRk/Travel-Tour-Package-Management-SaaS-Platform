from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.booking import Booking
from app.models.traveler import Traveler

from app.schemas.traveler import (
    TravelerCreate,
    TravelerResponse
)

from app.depens.auth import customer_required


router = APIRouter(
    prefix="/travelers",
    tags=["Travelers"]
)


@router.post(
    "/",
    response_model=TravelerResponse
)
def add_traveler(
    traveler: TravelerCreate,
    db: Session = Depends(get_db),
    current_user=Depends(customer_required)
):

    booking = db.query(Booking).filter(
        Booking.id == traveler.booking_id,
        Booking.customer_id == current_user.id
    ).first()

    if not booking:

        raise HTTPException(
            status_code=404,
            detail="Booking not found."
        )

    if booking.booking_status != "pending":

        raise HTTPException(
            status_code=400,
            detail="Traveler details can only be added before payment."
        )

    new_traveler = Traveler(
        booking_id=traveler.booking_id,
        full_name=traveler.full_name,
        age=traveler.age,
        passport_number=traveler.passport_number,
        document_url=""
    )

    db.add(new_traveler)

    db.commit()

    db.refresh(new_traveler)

    return new_traveler


@router.get(
    "/{booking_id}",
    response_model=list[TravelerResponse]
)
def get_travelers(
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

    travelers = db.query(
        Traveler
    ).filter(
        Traveler.booking_id == booking.id
    ).all()

    return travelers