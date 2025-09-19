from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from bson import ObjectId

class Education(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    institution: str
    degree: str
    duration: str
    description: str
    order: Optional[int] = 0
    createdAt: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        json_encoders = {ObjectId: str}

class EducationCreate(BaseModel):
    institution: str
    degree: str
    duration: str
    description: str
    order: Optional[int] = 0

class EducationUpdate(BaseModel):
    institution: Optional[str] = None
    degree: Optional[str] = None
    duration: Optional[str] = None
    description: Optional[str] = None
    order: Optional[int] = None
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)