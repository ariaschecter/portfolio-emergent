from pydantic import BaseModel, Field
from typing import Optional, Dict
from datetime import datetime
from bson import ObjectId

class SocialLinks(BaseModel):
    github: Optional[str] = None
    linkedin: Optional[str] = None

class Profile(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    name: str
    title: str
    location: str
    email: str
    phone: str
    bio: str
    profileImage: Optional[str] = None
    socialLinks: SocialLinks
    createdAt: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        json_encoders = {ObjectId: str}

class ProfileCreate(BaseModel):
    name: str
    title: str
    location: str
    email: str
    phone: str
    bio: str
    profileImage: Optional[str] = None
    socialLinks: SocialLinks

class ProfileUpdate(BaseModel):
    name: Optional[str] = None
    title: Optional[str] = None
    location: Optional[str] = None
    email: Optional[str] = None
    phone: Optional[str] = None
    bio: Optional[str] = None
    profileImage: Optional[str] = None
    socialLinks: Optional[SocialLinks] = None
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)