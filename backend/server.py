from fastapi import FastAPI, APIRouter, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class ContactFormData(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    email: EmailStr
    company: Optional[str] = Field(None, max_length=100)
    phone: Optional[str] = Field(None, max_length=20)
    service: Optional[str] = Field(None, max_length=200)
    message: str = Field(..., min_length=10, max_length=2000)

class ContactSubmission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    company: Optional[str]
    phone: Optional[str]
    service: Optional[str]
    message: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    email_sent: bool = False

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "InnovInfo API - Strategic Coaching & Digital Transformation"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

@api_router.post("/contact")
async def submit_contact_form(form_data: ContactFormData):
    try:
        # Save to database
        contact_submission = ContactSubmission(**form_data.dict())
        await db.contact_submissions.insert_one(contact_submission.dict())
        
        # Send email (implement email service)
        email_sent = await send_contact_email(form_data.dict())
        
        # Update email status
        if email_sent:
            await db.contact_submissions.update_one(
                {"id": contact_submission.id},
                {"$set": {"email_sent": True}}
            )
        
        return {
            "success": True,
            "message": "Thank you for your inquiry! We'll respond within 24 hours.",
            "id": contact_submission.id
        }
        
    except Exception as e:
        logging.error(f"Contact form submission error: {e}")
        raise HTTPException(
            status_code=500, 
            detail="Sorry, there was an error processing your request. Please try again or contact us directly."
        )

@api_router.get("/contact-submissions")
async def get_contact_submissions():
    """Admin endpoint to view contact submissions"""
    submissions = await db.contact_submissions.find().sort("timestamp", -1).to_list(100)
    return submissions

# Email sending function (placeholder - implement with your email service)
async def send_contact_email(form_data: dict) -> bool:
    """
    Implement email sending logic here
    Return True if email sent successfully, False otherwise
    """
    try:
        # This is a placeholder - implement with nodemailer via subprocess
        # or integrate with a Python email service like SendGrid
        print(f"📧 Contact form received from {form_data['name']} ({form_data['email']})")
        print(f"Message: {form_data['message']}")
        
        # For now, return True to simulate successful email sending
        # Replace with actual email implementation
        return True
        
    except Exception as e:
        logging.error(f"Email sending failed: {e}")
        return False

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
