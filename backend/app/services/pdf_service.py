from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph
)

from reportlab.lib.styles import (
    getSampleStyleSheet
)


def generate_booking_pdf(
    filename: str,
    booking
):

    pdf = SimpleDocTemplate(filename)

    styles = getSampleStyleSheet()

    story = []

    story.append(
        Paragraph(
            "Travel Booking Confirmation",
            styles["Heading1"]
        )
    )

    story.append(
        Paragraph(
            f"Booking ID : {booking.id}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Customer ID : {booking.customer_id}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Package ID : {booking.package_id}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Travelers : {booking.travelers_count}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Trip Start Date : {booking.trip_start_date}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Amount : {booking.total_amount}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Status : {booking.booking_status}",
            styles["BodyText"]
        )
    )

    pdf.build(story)

    return filename


def generate_itinerary_pdf(
    filename: str,
    package,
    booking
):

    pdf = SimpleDocTemplate(filename)

    styles = getSampleStyleSheet()

    story = []

    story.append(
        Paragraph(
            "Travel Itinerary",
            styles["Heading1"]
        )
    )

    story.append(
        Paragraph(
            f"Package : {package.title}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Destination : {package.destination}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Duration : {package.duration}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Trip Start Date : {booking.trip_start_date}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Booking ID : {booking.id}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Travelers : {booking.travelers_count}",
            styles["BodyText"]
        )
    )

    pdf.build(story)

    return filename


def generate_payment_receipt_pdf(
    filename: str,
    payment
):

    pdf = SimpleDocTemplate(filename)

    styles = getSampleStyleSheet()

    story = []

    story.append(
        Paragraph(
            "Payment Receipt",
            styles["Heading1"]
        )
    )

    story.append(
        Paragraph(
            f"Payment ID : {payment.id}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Booking ID : {payment.booking_id}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Stripe Payment ID : {payment.stripe_payment_id}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Amount : {payment.amount}",
            styles["BodyText"]
        )
    )

    story.append(
        Paragraph(
            f"Status : {payment.status}",
            styles["BodyText"]
        )
    )

    pdf.build(story)

    return filename