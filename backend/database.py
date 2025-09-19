from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv
from pathlib import Path

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
db_name = os.environ.get('DB_NAME', 'test_database')
client = AsyncIOMotorClient(mongo_url)
db = client[db_name]

async def get_database():
    """Dependency to get database instance"""
    return db

async def init_database():
    """Initialize database with sample data if collections are empty"""
    try:
        # Check if we already have data
        profile_count = await db.profiles.count_documents({})
        
        if profile_count == 0:
            # Insert sample profile data
            sample_profile = {
                "name": "Developer ARLX",
                "title": "Full Stack Web Developer",
                "location": "Jakarta, Indonesia",
                "email": "dev@arlx.com",
                "phone": "+62 812-3456-7890",
                "bio": "Passionate web developer with 5+ years of experience building scalable web applications. Specialized in React, Node.js, and modern web technologies.",
                "profileImage": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
                "socialLinks": {
                    "github": "https://github.com/arlx",
                    "linkedin": "https://linkedin.com/in/arlx"
                }
            }
            await db.profiles.insert_one(sample_profile)
            
            # Insert sample experiences
            sample_experiences = [
                {
                    "company": "TechCorp Solutions",
                    "position": "Senior Full Stack Developer",
                    "duration": "2022 - Present",
                    "description": "Lead development of enterprise web applications using React, Node.js, and PostgreSQL. Managed team of 4 developers and improved system performance by 40%.",
                    "technologies": ["React", "Node.js", "PostgreSQL", "AWS", "Docker"],
                    "order": 1
                },
                {
                    "company": "StartupXYZ",
                    "position": "Frontend Developer", 
                    "duration": "2020 - 2022",
                    "description": "Built responsive web applications and collaborated with design team to implement pixel-perfect UI/UX designs.",
                    "technologies": ["Vue.js", "TypeScript", "Tailwind CSS", "Firebase"],
                    "order": 2
                },
                {
                    "company": "Digital Agency",
                    "position": "Junior Web Developer",
                    "duration": "2019 - 2020", 
                    "description": "Developed client websites and learned full-stack development fundamentals.",
                    "technologies": ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
                    "order": 3
                }
            ]
            await db.experiences.insert_many(sample_experiences)
            
            # Insert sample education
            sample_education = [
                {
                    "institution": "Universitas Indonesia",
                    "degree": "Bachelor of Computer Science",
                    "duration": "2015 - 2019",
                    "description": "Graduated Magna Cum Laude with focus on Software Engineering and Web Development",
                    "order": 1
                },
                {
                    "institution": "Dicoding Indonesia", 
                    "degree": "Full Stack Web Developer",
                    "duration": "2019",
                    "description": "Intensive bootcamp covering modern web development technologies",
                    "order": 2
                }
            ]
            await db.education.insert_many(sample_education)
            
            # Insert sample skills
            sample_skills = [
                {"name": "JavaScript", "level": 95, "category": "Frontend", "order": 1},
                {"name": "React", "level": 90, "category": "Frontend", "order": 2},
                {"name": "Vue.js", "level": 85, "category": "Frontend", "order": 3},
                {"name": "Node.js", "level": 88, "category": "Backend", "order": 1},
                {"name": "Python", "level": 80, "category": "Backend", "order": 2},
                {"name": "PostgreSQL", "level": 85, "category": "Database", "order": 1},
                {"name": "MongoDB", "level": 82, "category": "Database", "order": 2},
                {"name": "AWS", "level": 75, "category": "DevOps", "order": 1},
                {"name": "Docker", "level": 78, "category": "DevOps", "order": 2}
            ]
            await db.skills.insert_many(sample_skills)
            
            print("✅ Database initialized with sample data")
        else:
            print("✅ Database already has data")
            
    except Exception as e:
        print(f"❌ Error initializing database: {str(e)}")

async def close_database():
    """Close database connection"""
    client.close()