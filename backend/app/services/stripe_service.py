import stripe

from app.config import settings


stripe.api_key = settings.STRIPE_SECRET_KEY


def create_payment(
    amount: float
):

    session = stripe.checkout.Session.create(

        payment_method_types=[
            "card"
        ],

        line_items=[
            {
                "price_data": {
                    "currency": "inr",
                    "product_data": {
                        "name": "Travel Package Booking"
                    },
                    "unit_amount": int(amount * 100)
                },
                "quantity": 1
            }
        ],

        mode="payment",

        success_url="http://localhost:5173/payment-success",

    )

    return session

def get_payment_intent(session_id: str):

    session = stripe.checkout.Session.retrieve(
        session_id,
        expand=["payment_intent"]
    )

    return session.payment_intent.id

def create_refund(
    payment_intent: str
):

    refund = stripe.Refund.create(
        payment_intent=payment_intent
    )

    return refund