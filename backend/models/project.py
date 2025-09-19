from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from bson import ObjectId

class Project(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    title: str
    description: str
    image: Optional[str] = None
    technologies: List[str]
    liveUrl: Optional[str] = None
    githubUrl: Optional[str] = None
    featured: Optional[bool] = False
    isActive: Optional[bool] = True
    order: Optional[int] = 0
    createdAt: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        json_encoders = {ObjectId: str}

class ProjectCreate(BaseModel):
    title: str
    description: str
    image: Optional[str] = None
    technologies: List[str]
    liveUrl: Optional[str] = None
    githubUrl: Optional[str] = None
    featured: Optional[bool] = False
    isActive: Optional[bool] = True
    order: Optional[int] = 0

class ProjectUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    image: Optional[str] = None
    technologies: Optional[List[str]] = None
    liveUrl: Optional[str] = None
    githubUrl: Optional[str] = None
    featured: Optional[bool] = None
    isActive: Optional[bool] = None
    order: Optional[int] = None
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)