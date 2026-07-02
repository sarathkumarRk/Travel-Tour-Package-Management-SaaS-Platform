from pydantic import BaseModel


class GuideCreate(BaseModel):
    user_id: int
    specialization: str


class GuideResponse(BaseModel):
    id: int
    user_id: int
    specialization: str

    class Config:
        from_attributes = True