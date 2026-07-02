from fastapi_mail import ConnectionConfig
from fastapi_mail import FastMail
from fastapi_mail import MessageSchema

from app.config import settings


conf = ConnectionConfig(
    MAIL_USERNAME=settings.MAIL_USERNAME,
    MAIL_PASSWORD=settings.MAIL_PASSWORD,
    MAIL_FROM=settings.MAIL_FROM,
    MAIL_PORT=settings.MAIL_PORT,
    MAIL_SERVER=settings.MAIL_SERVER,
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True
)


async def send_email(
    subject: str,
    recipients: list,
    body: str
):

    message = MessageSchema(
        subject=subject,
        recipients=recipients,
        body=body,
        subtype="plain"
    )

    fm = FastMail(conf)

    await fm.send_message(message)


async def send_booking_confirmation_email(
    recipient: str,
    booking_id: int
):

    await send_email(
        subject="Booking Confirmation",
        recipients=[recipient],
        body=f"""
Dear Customer,

Your travel package booking has been confirmed successfully.

Booking ID : {booking_id}

Thank you for choosing our Travel & Tour Package Management System.

Have a wonderful trip!

Regards,
Travel Team
"""
    )


async def send_payment_confirmation_email(
    recipient: str,
    booking_id: int
):

    await send_email(
        subject="Payment Confirmation",
        recipients=[recipient],
        body=f"""
Dear Customer,

Your payment has been received successfully.

Booking ID : {booking_id}

Your booking is now confirmed.

Thank you for your payment.

Regards,
Travel Team
"""
    )


async def send_trip_reminder_email(
    recipient: str,
    booking_id: int
):

    await send_email(
        subject="Upcoming Trip Reminder",
        recipients=[recipient],
        body=f"""
Dear Customer,

This is a reminder that your trip is coming soon.

Booking ID : {booking_id}

Please carry all required travel documents and arrive on time.

We wish you a safe and enjoyable journey.

Regards,
Travel Team
"""
    )


async def send_cancellation_email(
    recipient: str,
    booking_id: int
):

    await send_email(
        subject="Booking Cancellation",
        recipients=[recipient],
        body=f"""
Dear Customer,

Your booking has been cancelled successfully.

Booking ID : {booking_id}

If applicable, your refund will be processed shortly.

Regards,
Travel Team
"""
    )


async def send_refund_email(
    recipient: str,
    booking_id: int,
    amount: float
):

    await send_email(
        subject="Refund Completed",
        recipients=[recipient],
        body=f"""
Dear Customer,

Your refund has been processed successfully.

Booking ID : {booking_id}

Refund Amount : ₹{amount}

The amount will be credited to your original payment method.

Thank you for choosing our service.

Regards,
Travel Team
"""
    )