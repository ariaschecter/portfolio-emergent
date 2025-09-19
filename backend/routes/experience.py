from fastapi import APIRouter, HTTPException, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from bson import ObjectId

from ..models.experience import Experience, ExperienceCreate, ExperienceUpdate
from ..database import get_database

router = APIRouter()

@router.get("/experiences", response_model=List[Experience])
async def get_experiences(db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get all experiences ordered by order field"""
    try:
        experiences = await db.experiences.find().sort("order", 1).to_list(100)
        
        # Convert ObjectId to string
        for exp in experiences:
            exp["_id"] = str(exp["_id"])
            
        return [Experience(**exp) for exp in experiences]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching experiences: {str(e)}")

@router.post("/experiences", response_model=Experience)
async def create_experience(experience_data: ExperienceCreate, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Create a new experience"""
    try:
        experience_dict = experience_data.dict()
        result = await db.experiences.insert_one(experience_dict)
        
        created_experience = await db.experiences.find_one({"_id": result.inserted_id})
        created_experience["_id"] = str(created_experience["_id"])
        
        return Experience(**created_experience)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error creating experience: {str(e)}")

@router.put("/experiences/{experience_id}", response_model=Experience)
async def update_experience(experience_id: str, experience_data: ExperienceUpdate, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Update an experience"""
    try:
        if not ObjectId.is_valid(experience_id):
            raise HTTPException(status_code=400, detail="Invalid experience ID")
            
        # Check if experience exists
        existing_experience = await db.experiences.find_one({"_id": ObjectId(experience_id)})
        if not existing_experience:
            raise HTTPException(status_code=404, detail="Experience not found")

        # Update with non-None values
        update_data = {k: v for k, v in experience_data.dict().items() if v is not None}
        
        if update_data:
            await db.experiences.update_one(
                {"_id": ObjectId(experience_id)}, 
                {"$set": update_data}
            )

        updated_experience = await db.experiences.find_one({"_id": ObjectId(experience_id)})
        updated_experience["_id"] = str(updated_experience["_id"])
        
        return Experience(**updated_experience)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error updating experience: {str(e)}")

@router.delete("/experiences/{experience_id}")
async def delete_experience(experience_id: str, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Delete an experience"""
    try:
        if not ObjectId.is_valid(experience_id):
            raise HTTPException(status_code=400, detail="Invalid experience ID")
            
        result = await db.experiences.delete_one({"_id": ObjectId(experience_id)})
        
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Experience not found")
            
        return {"message": "Experience deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error deleting experience: {str(e)}")