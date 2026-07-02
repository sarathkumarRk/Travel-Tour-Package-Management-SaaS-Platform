from fastapi import APIRouter
from fastapi import Depends
from fastapi import Query
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database import get_db

from app.models.tour_package import TourPackage

from app.schemas.tour_package import (
    TourPackageCreate,
    TourPackageResponse
)

from app.depens.auth import admin_required


router = APIRouter(
    prefix="/packages",
    tags=["Tour Packages"]
)


@router.post(
    "/",
    response_model=TourPackageResponse
)
def create_package(
    package: TourPackageCreate,
    db: Session = Depends(get_db),
    current_user=Depends(admin_required)
):

    new_package = TourPackage(
        title=package.title,
        destination=package.destination,
        description=package.description,
        duration=package.duration,
        start_date=package.start_date,
        end_date=package.end_date,
        package_price=package.package_price,
        max_capacity=package.max_capacity,
        available_slots=package.available_slots,
        image_url=package.image_url
    )

    db.add(new_package)

    db.commit()

    db.refresh(new_package)

    return new_package


@router.get(
    "/",
    response_model=list[TourPackageResponse]
)
def get_packages(
    destination: str = Query(None),
    min_price: float = Query(None),
    max_price: float = Query(None),
    duration: str = Query(None),
    db: Session = Depends(get_db)
):

    packages = db.query(TourPackage)

    if destination:

        packages = packages.filter(
            TourPackage.destination == destination
        )

    if min_price is not None:

        packages = packages.filter(
            TourPackage.package_price >= min_price
        )

    if max_price is not None:

        packages = packages.filter(
            TourPackage.package_price <= max_price
        )

    if duration:

        packages = packages.filter(
            TourPackage.duration == duration
        )

    return packages.all()


@router.get(
    "/{package_id}",
    response_model=TourPackageResponse
)
def get_package(
    package_id: int,
    db: Session = Depends(get_db)
):

    package = db.query(TourPackage).filter(
        TourPackage.id == package_id
    ).first()

    if not package:

        raise HTTPException(
            status_code=404,
            detail="Package not found."
        )

    return package