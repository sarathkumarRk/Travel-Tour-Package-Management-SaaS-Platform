from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import (
    Base,
    engine
)

import app.models

from app.routes.auth import router as auth_router
from app.routes.packages import router as package_router
from app.routes.bookings import router as booking_router
from app.routes.guides import router as guide_router
from app.routes.payments import router as payment_router
from app.routes.refunds import router as refund_router
from app.routes.uploads import router as upload_router
from app.routes.dashboard import router as dashboard_router
from app.routes.travelers import router as traveler_router
from app.routes.pdf import router as pdf_router
from app.routes.guide_dashboard import router as guide_dashboard_router
from app.routes.customer_dashboard import router as customer_dashboard_router


Base.metadata.create_all(
    bind=engine
)


app = FastAPI(
    title="Travel & Tour Package Management SaaS",
    version="1.0.0"
)


# -----------------------------
# CORS Configuration
# -----------------------------

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]


app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():

    return {
        "message": "Welcome to Travel & Tour Package Management SaaS API"
    }

app.include_router(auth_router)
app.include_router(package_router)
app.include_router(booking_router)
app.include_router(guide_router)
app.include_router(payment_router)
app.include_router(refund_router)
app.include_router(upload_router)
app.include_router(traveler_router)
app.include_router(pdf_router)
app.include_router(dashboard_router)
app.include_router(guide_dashboard_router)
app.include_router(customer_dashboard_router)
