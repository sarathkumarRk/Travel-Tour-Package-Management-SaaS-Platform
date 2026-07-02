from fastapi import APIRouter
from fastapi import Depends
from fastapi import File
from fastapi import UploadFile
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.booking import Booking
from app.models.traveler import Traveler

from app.depens.auth import (
    customer_required,
    admin_required
)

from app.services.cloudinary_service import upload_file


router = APIRouter(
    prefix="/uploads",
    tags=["Uploads"]
)


@router.post("/package-image")
def upload_package_image(
    file: UploadFile = File(...),
    current_user=Depends(admin_required)
):

    image_url = upload_file(file)

    return {
        "message": "Package image uploaded successfully.",
        "image_url": image_url
    }


@router.put("/{traveler_id}")
def upload_traveler_document(
    traveler_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user = Depends(customer_required)
):

    traveler = db.query(
        Traveler
    ).filter(
        Traveler.id == traveler_id
    ).first()

    if not traveler:

        raise HTTPException(
            status_code=404,
            detail="Traveler not found."
        )

    booking = db.query(
        Booking
    ).filter(
        Booking.id == traveler.booking_id,
        Booking.customer_id == current_user.id
    ).first()

    if not booking:

        raise HTTPException(
            status_code=403,
            detail="You are not allowed to upload documents for this traveler."
        )

    document_url = upload_file(file)

    traveler.document_url = document_url

    db.commit()

    db.refresh(traveler)

    return {
        "message": "Document uploaded successfully.",
        "document_url": traveler.document_url
    }