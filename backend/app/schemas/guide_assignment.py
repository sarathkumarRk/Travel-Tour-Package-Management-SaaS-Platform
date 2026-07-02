from pydantic import BaseModel


class GuideAssignmentCreate(BaseModel):
    package_id: int
    guide_id: int


class GuideAssignmentResponse(BaseModel):
    id: int
    package_id: int
    guide_id: int

    class Config:
        from_attributes = True