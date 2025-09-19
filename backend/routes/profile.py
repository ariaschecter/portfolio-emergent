from fastapi import APIRouter, HTTPException, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import Optional
import os
from bson import ObjectId

from ..models.profile import Profile, ProfileCreate, ProfileUpdate
from ..database import get_database

router = APIRouter()

@router.get("/profile", response_model=Profile)
async def get_profile(db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get the user profile"""
    try:
        profile = await db.profiles.find_one()
        if not profile:
            raise HTTPException(status_code=404, detail="Profile not found")
        
        # Convert ObjectId to string
        profile["_id"] = str(profile["_id"])
        return Profile(**profile)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching profile: {str(e)}")

@router.post("/profile", response_model=Profile)
async def create_profile(profile_data: ProfileCreate, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Create a new profile"""
    try:
        # Check if profile already exists
        existing_profile = await db.profiles.find_one()
        if existing_profile:
            raise HTTPException(status_code=400, detail="Profile already exists. Use PUT to update.")
        
        profile_dict = profile_data.dict()
        result = await db.profiles.insert_one(profile_dict)
        
        created_profile = await db.profiles.find_one({"_id": result.inserted_id})
        created_profile["_id"] = str(created_profile["_id"])
        
        return Profile(**created_profile)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error creating profile: {str(e)}")

@router.put("/profile", response_model=Profile)
async def update_profile(profile_data: ProfileUpdate, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Update the user profile"""
    try:
        # Get existing profile
        existing_profile = await db.profiles.find_one()
        if not existing_profile:
            raise HTTPException(status_code=404, detail="Profile not found")

        # Update with non-None values
        update_data = {k: v for k, v in profile_data.dict().items() if v is not None}
        
        if update_data:
            await db.profiles.update_one(
                {"_id": existing_profile["_id"]}, 
                {"$set": update_data}
            )

        updated_profile = await db.profiles.find_one({"_id": existing_profile["_id"]})
        updated_profile["_id"] = str(updated_profile["_id"])
        
        return Profile(**updated_profile)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error updating profile: {str(e)}")