from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
from bson import ObjectId

class BlogPost(BaseModel):
    id: Optional[str] = Field(default_factory=lambda: str(ObjectId()), alias="_id")
    title: str
    excerpt: str
    content: Optional[str] = None  # Full blog content
    image: Optional[str] = None
    tags: List[str]
    readTime: Optional[str] = "5 min read"
    isPublished: Optional[bool] = True
    isFeatured: Optional[bool] = False
    createdAt: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)

    class Config:
        allow_population_by_field_name = True
        json_encoders = {ObjectId: str}

class BlogPostCreate(BaseModel):
    title: str
    excerpt: str
    content: Optional[str] = None
    image: Optional[str] = None
    tags: List[str]
    readTime: Optional[str] = "5 min read"
    isPublished: Optional[bool] = True
    isFeatured: Optional[bool] = False

class BlogPostUpdate(BaseModel):
    title: Optional[str] = None
    excerpt: Optional[str] = None
    content: Optional[str] = None
    image: Optional[str] = None
    tags: Optional[List[str]] = None
    readTime: Optional[str] = None
    isPublished: Optional[bool] = None
    isFeatured: Optional[bool] = None
    updatedAt: Optional[datetime] = Field(default_factory=datetime.utcnow)