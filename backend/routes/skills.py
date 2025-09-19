from fastapi import APIRouter, HTTPException, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List, Dict
from bson import ObjectId

from ..models.skill import Skill, SkillCreate, SkillUpdate, SkillCategory
from ..database import get_database

router = APIRouter()

@router.get("/skills", response_model=Dict[str, List[Skill]])
async def get_skills(db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get all skills grouped by category"""
    try:
        skills = await db.skills.find().sort("order", 1).to_list(100)
        
        # Convert ObjectId to string
        for skill in skills:
            skill["_id"] = str(skill["_id"])
        
        # Group by category
        skills_by_category = {
            "Frontend": [],
            "Backend": [],
            "Database": [],
            "DevOps": []
        }
        
        for skill in skills:
            skill_obj = Skill(**skill)
            skills_by_category[skill_obj.category].append(skill_obj)
            
        return skills_by_category
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching skills: {str(e)}")

@router.get("/skills/flat", response_model=List[Skill])
async def get_skills_flat(db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get all skills as a flat list"""
    try:
        skills = await db.skills.find().sort("order", 1).to_list(100)
        
        # Convert ObjectId to string
        for skill in skills:
            skill["_id"] = str(skill["_id"])
            
        return [Skill(**skill) for skill in skills]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching skills: {str(e)}")

@router.post("/skills", response_model=Skill)
async def create_skill(skill_data: SkillCreate, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Create a new skill"""
    try:
        skill_dict = skill_data.dict()
        result = await db.skills.insert_one(skill_dict)
        
        created_skill = await db.skills.find_one({"_id": result.inserted_id})
        created_skill["_id"] = str(created_skill["_id"])
        
        return Skill(**created_skill)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error creating skill: {str(e)}")

@router.put("/skills/{skill_id}", response_model=Skill)
async def update_skill(skill_id: str, skill_data: SkillUpdate, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Update a skill"""
    try:
        if not ObjectId.is_valid(skill_id):
            raise HTTPException(status_code=400, detail="Invalid skill ID")
            
        # Check if skill exists
        existing_skill = await db.skills.find_one({"_id": ObjectId(skill_id)})
        if not existing_skill:
            raise HTTPException(status_code=404, detail="Skill not found")

        # Update with non-None values
        update_data = {k: v for k, v in skill_data.dict().items() if v is not None}
        
        if update_data:
            await db.skills.update_one(
                {"_id": ObjectId(skill_id)}, 
                {"$set": update_data}
            )

        updated_skill = await db.skills.find_one({"_id": ObjectId(skill_id)})
        updated_skill["_id"] = str(updated_skill["_id"])
        
        return Skill(**updated_skill)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error updating skill: {str(e)}")

@router.delete("/skills/{skill_id}")
async def delete_skill(skill_id: str, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Delete a skill"""
    try:
        if not ObjectId.is_valid(skill_id):
            raise HTTPException(status_code=400, detail="Invalid skill ID")
            
        result = await db.skills.delete_one({"_id": ObjectId(skill_id)})
        
        if result.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Skill not found")
            
        return {"message": "Skill deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error deleting skill: {str(e)}")