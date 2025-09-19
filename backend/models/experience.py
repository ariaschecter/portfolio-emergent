from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from bson import ObjectId

class Experience(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    company: str
    position: str
    duration: str
    description: str
    technologies: List[str]
    order: Optional[int] = 0
    createdAt: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        json_encoders = {ObjectId: str}

class ExperienceCreate(BaseModel):
    company: str
    position: str
    duration: str
    description: str
    technologies: List[str]
    order: Optional[int] = 0

class ExperienceUpdate(BaseModel):
    company: Optional[str] = None
    position: Optional[str] = None
    duration: Optional[str] = None
    description: Optional[str] = None
    technologies: Optional[List[str]] = None
    order: Optional[int] = None
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)