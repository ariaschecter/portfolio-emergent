from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime
from bson import ObjectId
from enum import Enum

class SkillCategory(str, Enum):
    FRONTEND = "Frontend"
    BACKEND = "Backend" 
    DATABASE = "Database"
    DEVOPS = "DevOps"

class Skill(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    name: str
    level: int = Field(..., ge=0, le=100)  # 0-100 percentage
    category: SkillCategory
    order: Optional[int] = 0
    createdAt: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        json_encoders = {ObjectId: str}

class SkillCreate(BaseModel):
    name: str
    level: int = Field(..., ge=0, le=100)
    category: SkillCategory
    order: Optional[int] = 0

class SkillUpdate(BaseModel):
    name: Optional[str] = None
    level: Optional[int] = Field(None, ge=0, le=100)
    category: Optional[SkillCategory] = None
    order: Optional[int] = None
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)