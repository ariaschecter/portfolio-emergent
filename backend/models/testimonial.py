from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from bson import ObjectId

class Testimonial(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    name: str
    position: str
    content: str
    avatar: Optional[str] = None
    isActive: Optional[bool] = True
    order: Optional[int] = 0
    createdAt: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        json_encoders = {ObjectId: str}

class TestimonialCreate(BaseModel):
    name: str
    position: str
    content: str
    avatar: Optional[str] = None
    isActive: Optional[bool] = True
    order: Optional[int] = 0

class TestimonialUpdate(BaseModel):
    name: Optional[str] = None
    position: Optional[str] = None
    content: Optional[str] = None
    avatar: Optional[str] = None
    isActive: Optional[bool] = None
    order: Optional[int] = None
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)