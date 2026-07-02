from pydantic import BaseModel


class TravelerCreate(BaseModel):
    booking_id: int
    full_name: str
    age: int
    passport_number: str


class TravelerResponse(BaseModel):
    id: int
    booking_id: int
    full_name: str
    age: int
    passport_number: str
    document_url: str | None

    class Config:
        from_attributes = True