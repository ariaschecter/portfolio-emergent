# API Contracts & Integration Protocol

## Overview
This document outlines the API contracts between frontend and backend for the ARLX portfolio website.

## Current Mock Data Structure

### Profile Data (`/app/frontend/src/mock/data.js`)
```javascript
profileData = {
  name, title, location, email, phone, bio, profileImage
}
socialLinks = { github, linkedin }
```

### Experience Data
```javascript
experiences = [{
  id, company, position, duration, description, technologies[]
}]
```

### Education Data
```javascript
education = [{
  id, institution, degree, duration, description
}]
```

### Skills Data
```javascript
skills = [{
  name, level, category
}]
```

### Testimonials Data
```javascript
testimonials = [{
  id, name, position, content, avatar
}]
```

### Awards Data
```javascript
awards = [{
  id, title, organization, year, description
}]
```

### Portfolio Projects
```javascript
portfolioProjects = [{
  id, title, description, image, technologies[], liveUrl, githubUrl, featured
}]
```

### Blog Posts
```javascript
blogPosts = [{
  id, title, excerpt, date, readTime, image, tags[]
}]
```

## Backend API Endpoints to Implement

### 1. Profile & Settings
- `GET /api/profile` - Get profile information
- `PUT /api/profile` - Update profile information

### 2. Experience Management
- `GET /api/experiences` - Get all experiences
- `POST /api/experiences` - Create new experience
- `PUT /api/experiences/:id` - Update experience
- `DELETE /api/experiences/:id` - Delete experience

### 3. Education Management
- `GET /api/education` - Get all education records
- `POST /api/education` - Create new education record
- `PUT /api/education/:id` - Update education record
- `DELETE /api/education/:id` - Delete education record

### 4. Skills Management
- `GET /api/skills` - Get all skills by category
- `POST /api/skills` - Create new skill
- `PUT /api/skills/:id` - Update skill
- `DELETE /api/skills/:id` - Delete skill

### 5. Testimonials Management
- `GET /api/testimonials` - Get all testimonials
- `POST /api/testimonials` - Create new testimonial
- `PUT /api/testimonials/:id` - Update testimonial
- `DELETE /api/testimonials/:id` - Delete testimonial

### 6. Awards Management
- `GET /api/awards` - Get all awards
- `POST /api/awards` - Create new award
- `PUT /api/awards/:id` - Update award
- `DELETE /api/awards/:id` - Delete award

### 7. Portfolio Management
- `GET /api/portfolio` - Get all projects
- `GET /api/portfolio/featured` - Get featured projects only
- `POST /api/portfolio` - Create new project
- `PUT /api/portfolio/:id` - Update project
- `DELETE /api/portfolio/:id` - Delete project

### 8. Blog Management
- `GET /api/blog` - Get all blog posts (with pagination, search, filter)
- `GET /api/blog/:id` - Get single blog post
- `POST /api/blog` - Create new blog post
- `PUT /api/blog/:id` - Update blog post
- `DELETE /api/blog/:id` - Delete blog post

### 9. Contact Management
- `POST /api/contact` - Send contact form message
- `GET /api/contact/messages` - Get all contact messages (admin)

## MongoDB Collections Structure

### profiles
```javascript
{
  _id: ObjectId,
  name: String,
  title: String,
  location: String,
  email: String,
  phone: String,
  bio: String,
  profileImage: String,
  socialLinks: {
    github: String,
    linkedin: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

### experiences
```javascript
{
  _id: ObjectId,
  company: String,
  position: String,
  duration: String,
  description: String,
  technologies: [String],
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### education
```javascript
{
  _id: ObjectId,
  institution: String,
  degree: String,
  duration: String,
  description: String,
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### skills
```javascript
{
  _id: ObjectId,
  name: String,
  level: Number,
  category: String, // Frontend, Backend, Database, DevOps
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### testimonials
```javascript
{
  _id: ObjectId,
  name: String,
  position: String,
  content: String,
  avatar: String,
  isActive: Boolean,
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### awards
```javascript
{
  _id: ObjectId,
  title: String,
  organization: String,
  year: String,
  description: String,
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### projects
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  image: String,
  technologies: [String],
  liveUrl: String,
  githubUrl: String,
  featured: Boolean,
  isActive: Boolean,
  order: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### blogposts
```javascript
{
  _id: ObjectId,
  title: String,
  excerpt: String,
  content: String, // Full blog content
  image: String,
  tags: [String],
  readTime: String,
  isPublished: Boolean,
  isFeatured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### contacts
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  message: String,
  isRead: Boolean,
  createdAt: Date
}
```

## Frontend Integration Plan

### Phase 1: Basic Data Fetching
- Replace mock data imports with API calls
- Implement loading states
- Add error handling

### Phase 2: Interactive Features
- Contact form submission
- Blog search and filtering
- Portfolio filtering

### Phase 3: Admin Features (Optional)
- Add admin interface for content management
- Authentication for admin routes

## Implementation Priority

1. **Profile & Basic Data**: Profile, Experience, Education, Skills
2. **Portfolio & Awards**: Projects and Awards display
3. **Blog System**: Blog posts with search/filter
4. **Contact System**: Contact form and message handling
5. **Testimonials**: Testimonials management

## Error Handling Strategy

### Frontend
- Loading spinners during API calls
- Error messages for failed requests
- Fallback to cached data when possible
- Toast notifications for user actions

### Backend
- Consistent error response format
- Proper HTTP status codes
- Input validation errors
- Database connection error handling

## Security Considerations

- Input sanitization for all forms
- Rate limiting for contact form
- CORS configuration
- Basic validation for all endpoints

## Testing Strategy

- Backend API testing with proper test cases
- Frontend integration testing
- Contact form functionality testing
- Data fetching and error scenarios testing