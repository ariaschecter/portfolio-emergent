from fastapi import APIRouter, HTTPException, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
from bson import ObjectId

from ..models.contact import Contact, ContactCreate, ContactResponse
from ..database import get_database

router = APIRouter()

@router.post("/contact", response_model=ContactResponse)
async def send_contact_message(contact_data: ContactCreate, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Send a contact form message"""
    try:
        contact_dict = contact_data.dict()
        result = await db.contacts.insert_one(contact_dict)
        
        if result.inserted_id:
            # Here you could integrate with email service
            # For now, we'll just save to database
            return ContactResponse(
                message="Thank you for your message! I'll get back to you soon.",
                success=True
            )
        else:
            raise HTTPException(status_code=500, detail="Failed to save contact message")
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error sending contact message: {str(e)}")

@router.get("/contact/messages", response_model=List[Contact])
async def get_contact_messages(db: AsyncIOMotorDatabase = Depends(get_database)):
    """Get all contact messages (admin endpoint)"""
    try:
        messages = await db.contacts.find().sort("createdAt", -1).to_list(100)
        
        # Convert ObjectId to string
        for message in messages:
            message["_id"] = str(message["_id"])
            
        return [Contact(**message) for message in messages]
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching contact messages: {str(e)}")

@router.put("/contact/messages/{message_id}/read")
async def mark_message_as_read(message_id: str, db: AsyncIOMotorDatabase = Depends(get_database)):
    """Mark a contact message as read"""
    try:
        if not ObjectId.is_valid(message_id):
            raise HTTPException(status_code=400, detail="Invalid message ID")
            
        result = await db.contacts.update_one(
            {"_id": ObjectId(message_id)},
            {"$set": {"isRead": True}}
        )
        
        if result.modified_count == 0:
            raise HTTPException(status_code=404, detail="Message not found")
            
        return {"message": "Message marked as read"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error updating message: {str(e)}")