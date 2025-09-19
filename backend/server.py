from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from contextlib import asynccontextmanager

# Import routes
from routes.profile import router as profile_router
from routes.experience import router as experience_router
from routes.education import router as education_router
from routes.skills import router as skills_router
from routes.contact import router as contact_router
from database import init_database, close_database

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await init_database()
    yield
    # Shutdown
    await close_database()

# Create the main app
app = FastAPI(lifespan=lifespan, title="ARLX Portfolio API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Add basic health check
@api_router.get("/")
async def root():
    return {"message": "ARLX Portfolio API is running!", "version": "1.0.0"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "message": "API is running properly"}

# Include all routers
api_router.include_router(profile_router, tags=["Profile"])
api_router.include_router(experience_router, tags=["Experience"])
api_router.include_router(education_router, tags=["Education"])
api_router.include_router(skills_router, tags=["Skills"])
api_router.include_router(contact_router, tags=["Contact"])

# Include the main router in the app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)
