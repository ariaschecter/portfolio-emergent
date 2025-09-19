// Mock data for portfolio website
export const profileData = {
  name: "Developer ARLX",
  title: "Full Stack Web Developer",
  location: "Jakarta, Indonesia",
  email: "dev@arlx.com",
  phone: "+62 812-3456-7890",
  bio: "Passionate web developer with 5+ years of experience building scalable web applications. Specialized in React, Node.js, and modern web technologies.",
  profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
};

export const socialLinks = {
  github: "https://github.com/arlx",
  linkedin: "https://linkedin.com/in/arlx"
};

export const experiences = [
  {
    id: 1,
    company: "TechCorp Solutions",
    position: "Senior Full Stack Developer",
    duration: "2022 - Present",
    description: "Lead development of enterprise web applications using React, Node.js, and PostgreSQL. Managed team of 4 developers and improved system performance by 40%.",
    technologies: ["React", "Node.js", "PostgreSQL", "AWS", "Docker"]
  },
  {
    id: 2,
    company: "StartupXYZ",
    position: "Frontend Developer",
    duration: "2020 - 2022",
    description: "Built responsive web applications and collaborated with design team to implement pixel-perfect UI/UX designs.",
    technologies: ["Vue.js", "TypeScript", "Tailwind CSS", "Firebase"]
  },
  {
    id: 3,
    company: "Digital Agency",
    position: "Junior Web Developer",
    duration: "2019 - 2020",
    description: "Developed client websites and learned full-stack development fundamentals.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"]
  }
];

export const education = [
  {
    id: 1,
    institution: "Universitas Indonesia",
    degree: "Bachelor of Computer Science",
    duration: "2015 - 2019",
    description: "Graduated Magna Cum Laude with focus on Software Engineering and Web Development"
  },
  {
    id: 2,
    institution: "Dicoding Indonesia",
    degree: "Full Stack Web Developer",
    duration: "2019",
    description: "Intensive bootcamp covering modern web development technologies"
  }
];

export const skills = [
  { name: "JavaScript", level: 95, category: "Frontend" },
  { name: "React", level: 90, category: "Frontend" },
  { name: "Vue.js", level: 85, category: "Frontend" },
  { name: "Node.js", level: 88, category: "Backend" },
  { name: "Python", level: 80, category: "Backend" },
  { name: "PostgreSQL", level: 85, category: "Database" },
  { name: "MongoDB", level: 82, category: "Database" },
  { name: "AWS", level: 75, category: "DevOps" },
  { name: "Docker", level: 78, category: "DevOps" }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    position: "Project Manager at TechCorp",
    content: "ARLX consistently delivers high-quality code and is always willing to go the extra mile. His problem-solving skills are exceptional.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 2,
    name: "Mike Chen",
    position: "CTO at StartupXYZ",
    content: "Working with ARLX was a game-changer for our product. He transformed our ideas into a beautiful, functional web application.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 3,
    name: "Lisa Wang",
    position: "Lead Designer at Digital Agency",
    content: "ARLX has excellent attention to detail and always implements designs pixel-perfectly. Great collaboration skills too!",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
  }
];

export const awards = [
  {
    id: 1,
    title: "Best Developer Award 2023",
    organization: "TechCorp Solutions",
    year: "2023",
    description: "Recognized for outstanding contribution to company's flagship product development"
  },
  {
    id: 2,
    title: "Innovation Challenge Winner",
    organization: "Jakarta Tech Meetup",
    year: "2022",
    description: "Won first place in 48-hour hackathon for developing sustainable transportation app"
  },
  {
    id: 3,
    title: "Academic Excellence Award",
    organization: "Universitas Indonesia",
    year: "2019",
    description: "Graduated Magna Cum Laude with GPA 3.85/4.00"
  }
];

export const portfolioProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration and admin dashboard",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
    technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
    liveUrl: "https://demo-ecommerce.com",
    githubUrl: "https://github.com/arlx/ecommerce",
    featured: true
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative project management tool with real-time updates",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
    technologies: ["Vue.js", "Firebase", "Socket.io"],
    liveUrl: "https://demo-taskapp.com",
    githubUrl: "https://github.com/arlx/taskapp",
    featured: true
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "Beautiful weather application with location-based forecasts",
    image: "https://images.unsplash.com/photo-1504608524841-42fe1f5e8b1a?w=600&h=400&fit=crop",
    technologies: ["React", "OpenWeather API", "Chart.js"],
    liveUrl: "https://demo-weather.com",
    githubUrl: "https://github.com/arlx/weather",
    featured: false
  },
  {
    id: 4,
    title: "Blog CMS",
    description: "Content management system for bloggers with rich text editor",
    image: "https://images.unsplash.com/photo-1486312338219-ce68e2c6b7d3?w=600&h=400&fit=crop",
    technologies: ["Next.js", "MongoDB", "TinyMCE"],
    liveUrl: "https://demo-blog.com",
    githubUrl: "https://github.com/arlx/blog-cms",
    featured: false
  }
];

export const blogPosts = [
  {
    id: 1,
    title: "Building Scalable React Applications",
    excerpt: "Learn best practices for structuring large React applications with proper state management and component architecture.",
    date: "2024-01-15",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=300&fit=crop",
    tags: ["React", "JavaScript", "Architecture"]
  },
  {
    id: 2,
    title: "Modern CSS Techniques for 2024",
    excerpt: "Explore the latest CSS features and techniques that will make your web development workflow more efficient.",
    date: "2024-01-10",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1523437113738-bbd3cc89fb19?w=600&h=300&fit=crop",
    tags: ["CSS", "Frontend", "Web Design"]
  },
  {
    id: 3,
    title: "Node.js Performance Optimization",
    excerpt: "Tips and tricks to optimize your Node.js applications for better performance and scalability.",
    date: "2024-01-05",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&h=300&fit=crop",
    tags: ["Node.js", "Backend", "Performance"]
  }
];