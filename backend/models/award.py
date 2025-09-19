from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from bson import ObjectId

class Award(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    title: str
    organization: str
    year: str
    description: str
    order: Optional[int] = 0
    createdAt: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        json_encoders = {ObjectId: str}

class AwardCreate(BaseModel):
    title: str
    organization: str
    year: str
    description: str
    order: Optional[int] = 0

class AwardUpdate(BaseModel):
    title: Optional[str] = None
    organization: Optional[str] = None
    year: Optional[str] = None
    description: Optional[str] = None
    order: Optional[int] = None
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)