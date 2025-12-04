// Mock Data for Portfolio

export const profileData = {
  name: "Ahmad Rizky",
  title: "Web Developer",
  headline: "Specializing in clean, fast, and scalable web applications",
  description: "Passionate Web Developer with expertise in building modern web applications using Laravel, Vue.js, React, and Docker. I focus on creating efficient, maintainable, and user-friendly solutions that solve real-world problems.",
  email: "ahmad.rizky@example.com",
  phone: "+62 812 3456 7890",
  location: "Jakarta, Indonesia",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  social: {
    github: "https://github.com/ahmadrizky",
    linkedin: "https://linkedin.com/in/ahmadrizky",
    twitter: "https://twitter.com/ahmadrizky"
  }
};

export const aboutData = {
  bio: "I'm a Web Developer with 5+ years of experience building robust web applications. My journey started with PHP and has evolved to include modern frameworks and DevOps practices. I believe in writing clean, maintainable code and building solutions that make a difference.",
  experience: [
    {
      id: 1,
      role: "Senior Web Developer",
      company: "Tech Innovations Ltd",
      period: "2021 - Present",
      description: "Leading development of enterprise web applications using Laravel and Vue.js. Implemented CI/CD pipelines with Jenkins and Docker."
    },
    {
      id: 2,
      role: "Full Stack Developer",
      company: "Digital Solutions Co",
      period: "2019 - 2021",
      description: "Developed and maintained multiple client projects using Laravel, React, and PostgreSQL. Managed cloud infrastructure on Cloudflare."
    },
    {
      id: 3,
      role: "Junior Web Developer",
      company: "Startup Hub",
      period: "2018 - 2019",
      description: "Started career building web applications with PHP, JavaScript, and MySQL. Learned best practices in software development."
    }
  ]
};

export const skillsData = [
  {
    id: 1,
    category: "Backend",
    skills: [
      "PHP (Laravel)",
      "Node.js",
      "API Development",
      "RESTful Services"
    ]
  },
  {
    id: 2,
    category: "Frontend",
    skills: [
      "Vue.js",
      "React",
      "TypeScript",
      "JavaScript (ES6+)",
      "TailwindCSS",
      "HTML5 & CSS3"
    ]
  },
  {
    id: 3,
    category: "Database",
    skills: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Redis"
    ]
  },
  {
    id: 4,
    category: "DevOps & Tools",
    skills: [
      "Docker",
      "Jenkins (CI/CD)",
      "Linux Server",
      "Cloudflare",
      "Git & GitHub",
      "Nginx"
    ]
  }
];

export const blogData = [
  {
    id: 1,
    title: "Building Scalable APIs with Laravel and Docker",
    slug: "building-scalable-apis-laravel-docker",
    excerpt: "Learn how to create production-ready APIs using Laravel and containerize them with Docker for better scalability and deployment.",
    content: "Full blog content here...",
    category: "Backend",
    tags: ["Laravel", "Docker", "API", "DevOps"],
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=500&fit=crop",
    author: "Ahmad Rizky",
    publishedAt: "2024-12-01",
    readTime: "8 min read"
  },
  {
    id: 2,
    title: "Modern Frontend Development with Vue 3 and Composition API",
    slug: "modern-frontend-vue3-composition-api",
    excerpt: "Explore the power of Vue 3's Composition API and how it revolutionizes component logic organization in modern web applications.",
    content: "Full blog content here...",
    category: "Frontend",
    tags: ["Vue.js", "JavaScript", "Frontend"],
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=500&fit=crop",
    author: "Ahmad Rizky",
    publishedAt: "2024-11-25",
    readTime: "6 min read"
  },
  {
    id: 3,
    title: "CI/CD Pipeline with Jenkins and GitHub Actions",
    slug: "cicd-pipeline-jenkins-github-actions",
    excerpt: "A comprehensive guide to setting up automated deployment pipelines using Jenkins and GitHub Actions for continuous integration.",
    content: "Full blog content here...",
    category: "DevOps",
    tags: ["Jenkins", "CI/CD", "DevOps", "GitHub"],
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&h=500&fit=crop",
    author: "Ahmad Rizky",
    publishedAt: "2024-11-20",
    readTime: "10 min read"
  },
  {
    id: 4,
    title: "Database Optimization Techniques for High Traffic Apps",
    slug: "database-optimization-high-traffic",
    excerpt: "Proven strategies to optimize database performance including indexing, query optimization, and caching mechanisms.",
    content: "Full blog content here...",
    category: "Database",
    tags: ["PostgreSQL", "MySQL", "Performance", "Optimization"],
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&h=500&fit=crop",
    author: "Ahmad Rizky",
    publishedAt: "2024-11-15",
    readTime: "7 min read"
  },
  {
    id: 5,
    title: "Building Real-time Applications with WebSockets",
    slug: "realtime-applications-websockets",
    excerpt: "Learn how to implement real-time features in your web applications using WebSockets and Socket.io for instant data synchronization.",
    content: "Full blog content here...",
    category: "Backend",
    tags: ["WebSockets", "Real-time", "Node.js", "Socket.io"],
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop",
    author: "Ahmad Rizky",
    publishedAt: "2024-11-10",
    readTime: "9 min read"
  },
  {
    id: 6,
    title: "Responsive Design Best Practices with TailwindCSS",
    slug: "responsive-design-tailwindcss",
    excerpt: "Master responsive web design using TailwindCSS utility classes and create beautiful, mobile-first interfaces.",
    content: "Full blog content here...",
    category: "Frontend",
    tags: ["TailwindCSS", "CSS", "Responsive", "Design"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&h=500&fit=crop",
    author: "Ahmad Rizky",
    publishedAt: "2024-11-05",
    readTime: "5 min read"
  }
];

export const projectsData = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-featured e-commerce platform with payment integration, inventory management, and admin dashboard.",
    role: "Lead Developer",
    stack: ["Laravel", "Vue.js", "PostgreSQL", "Redis", "Docker"],
    image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?w=800&h=500&fit=crop",
    link: "https://example.com/project1",
    github: "https://github.com/example/project1"
  },
  {
    id: 2,
    title: "Project Management System",
    description: "Collaborative project management tool with real-time updates, task tracking, and team communication.",
    role: "Full Stack Developer",
    stack: ["Laravel", "React", "MongoDB", "Socket.io"],
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=500&fit=crop",
    link: "https://example.com/project2",
    github: "https://github.com/example/project2"
  },
  {
    id: 3,
    title: "Learning Management System",
    description: "Online learning platform with course management, video streaming, and progress tracking.",
    role: "Backend Developer",
    stack: ["Laravel", "Vue.js", "MySQL", "AWS S3"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=500&fit=crop",
    link: "https://example.com/project3",
    github: "https://github.com/example/project3"
  },
  {
    id: 4,
    title: "Restaurant Management App",
    description: "Complete restaurant management solution with POS system, inventory tracking, and customer orders.",
    role: "Full Stack Developer",
    stack: ["Laravel", "React", "PostgreSQL", "Docker"],
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=500&fit=crop",
    link: "https://example.com/project4",
    github: "https://github.com/example/project4"
  },
  {
    id: 5,
    title: "Healthcare Appointment System",
    description: "Medical appointment booking system with patient records, doctor schedules, and telemedicine features.",
    role: "Lead Developer",
    stack: ["Laravel", "Vue.js", "MySQL", "WebRTC"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop",
    link: "https://example.com/project5",
    github: "https://github.com/example/project5"
  },
  {
    id: 6,
    title: "Analytics Dashboard",
    description: "Real-time analytics dashboard with data visualization, reporting, and export capabilities.",
    role: "Frontend Developer",
    stack: ["React", "TypeScript", "Chart.js", "Node.js"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop",
    link: "https://example.com/project6",
    github: "https://github.com/example/project6"
  }
];

export const awardsData = [
  {
    id: 1,
    title: "AWS Certified Developer",
    issuer: "Amazon Web Services",
    date: "2023",
    type: "square",
    icon: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=200&h=200&fit=crop"
  },
  {
    id: 2,
    title: "Laravel Certified Developer",
    issuer: "Laravel",
    date: "2022",
    type: "square",
    icon: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=200&h=200&fit=crop"
  },
  {
    id: 3,
    title: "Best Innovation Award",
    issuer: "Tech Conference 2023",
    date: "2023",
    type: "rectangle",
    icon: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400&h=200&fit=crop"
  },
  {
    id: 4,
    title: "Docker Certified Associate",
    issuer: "Docker Inc",
    date: "2022",
    type: "square",
    icon: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=200&h=200&fit=crop"
  },
  {
    id: 5,
    title: "Hackathon Winner",
    issuer: "CodeFest 2023",
    date: "2023",
    type: "rectangle",
    icon: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=200&fit=crop"
  },
  {
    id: 6,
    title: "Vue.js Certification",
    issuer: "Vue School",
    date: "2021",
    type: "square",
    icon: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=200&h=200&fit=crop"
  },
  {
    id: 7,
    title: "Top Contributor 2023",
    issuer: "Open Source Community",
    date: "2023",
    type: "rectangle",
    icon: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=200&fit=crop"
  },
  {
    id: 8,
    title: "React Developer Certification",
    issuer: "Meta",
    date: "2022",
    type: "square",
    icon: "https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=200&h=200&fit=crop"
  }
];
