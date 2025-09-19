from fastapi import APIRouter, HTTPException, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from bson import ObjectId

from ..models.education import Education, EducationCreate, EducationUpdate
from ..database import get_database

router = APIRouter()

@router.get("/education", response_model=List[Education])
async def get_education(db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get all education records ordered by order field"""
    try:
        education = await db.education.find().sort("order", 1).to_list(100)
        
        # Convert ObjectId to string
        for edu in education:
            edu["_id"] = str(edu["_id"])
            
        return [Education(**edu) for edu in education]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching education: {str(e)}")

@router.post("/education", response_model=Education)
async def create_education(education_data: EducationCreate, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Create a new education record"""
    try:
        education_dict = education_data.dict()
        result = await db.education.insert_one(education_dict)
        
        created_education = await db.education.find_one({"_id": result.inserted_id})
        created_education["_id"] = str(created_education["_id"])
        
        return Education(**created_education)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error creating education: {str(e)}")

@router.put("/education/{education_id}", response_model=Education)
async def update_education(education_id: str, education_data: EducationUpdate, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Update an education record"""
    try:
        if not ObjectId.is_valid(education_id):
            raise HTTPException(status_code=400, detail="Invalid education ID")
            
        # Check if education exists
        existing_education = await db.education.find_one({"_id": ObjectId(education_id)})
        if not existing_education:
            raise HTTPException(status_code=404, detail="Education not found")

        # Update with non-None values
        update_data = {k: v for k, v in education_data.dict().items() if v is not None}
        
        if update_data:
            await db.education.update_one(
                {"_id": ObjectId(education_id)}, 
                {"$set": update_data}
            )

        updated_education = await db.education.find_one({"_id": ObjectId(education_id)})
        updated_education["_id"] = str(updated_education["_id"])
        
        return Education(**updated_education)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error updating education: {str(e)}")

@router.delete("/education/{education_id}")
async def delete_education(education_id: str, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Delete an education record"""
    try:
        if not ObjectId.is_valid(education_id):
            raise HTTPException(status_code=400, detail="Invalid education ID")
            
        result = await db.education.delete_one({"_id": ObjectId(education_id)})
        
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Education not found")
            
        return {"message": "Education deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error deleting education: {str(e)}")