export const config = {
    developer: {
        name: "Mayank",
        fullName: "Mayank Sharma",
        title: "Full Stack Developer",
        description: "Full Stack Developer building scalable web & mobile platforms, intelligent backend systems, and AI-integrated applications. Passionate about React, React Native, TypeScript, Node.js, FastAPI, and delivering production-grade solutions."
    },
    social: {
        github: "Sharma-Mayank15",
        email: "Mayankaryan309@gmail.com",
        location: "Chandigarh, India"
    },
    about: {
        title: "About Me",
        description: "Computer Science graduate and Full Stack Developer specializing in React, Node.js, FastAPI, and AI-integrated systems. Currently building a multi-role wellness platform at Ditstek Innovations using React, TypeScript, and MongoDB. Experienced in REST APIs, microservices, mobile apps (React Native), and deep learning projects. Published researcher at ICCMST 2024 and NPTEL Gold Medalist from IIT Kharagpur. Open to full-stack, AI, and research opportunities."
    },
    experiences: [
        {
            position: "Associate Intern - React JS",
            company: "Ditstek Innovations",
            period: "2025 - Present",
            location: "Mohali, India",
            description: "Building Happy Whole Human, a Spain-based multi-role wellness platform using React, TypeScript, RTK Query, and MongoDB, delivering role-based dashboards (Admin, Coach, Client) with protected routing, Stripe payment integration, and dual language (EN/ES) i18n support.",
            responsibilities: [
                "Developing 30+ reusable ShadCN UI components and API-driven CRUD modules",
                "Implementing lazy queries, debounced search, and server-side pagination",
                "Building role-based dashboards with protected routing and Stripe integration",
                "Reducing code duplication and improving page load performance"
            ],
            technologies: ["React", "TypeScript", "RTK Query", "MongoDB", "ShadCN UI", "Stripe", "i18n"]
        },
        {
            position: "AI/Backend Developer",
            company: "GitHub Projects & Independent Research",
            period: "2023 - Present",
            location: "India",
            description: "Building AI-powered applications and scalable backend systems through personal projects and independent research. Published research paper at ICCMST 2024.",
            responsibilities: [
                "Developing AI-integrated web applications using FastAPI and OpenAI API",
                "Building production-grade REST APIs and microservices",
                "Designing scalable backend architectures with Docker and CI/CD",
                "Integrating LLMs and LangChain for intelligent automation"
            ],
            technologies: ["Python", "FastAPI", "OpenAI API", "LangChain", "Docker", "Node.js"]
        },
        {
            position: "Computer Science Graduate",
            company: "Chandigarh University (B.E. CSE)",
            period: "2021 - 2025",
            location: "Chandigarh, India",
            description: "Bachelor of Engineering in Computer Science. Worked on academic projects and research in AI, backend development, and reinforcement learning. Published research and earned NPTEL Gold Medal.",
            responsibilities: [
                "Published research paper at ICCMST 2024 on Generative Pre-Training",
                "Achieved NPTEL Gold Medal from IIT Kharagpur for IoT expertise",
                "Built AI-powered Traffic Signal Control using Deep RL",
                "Completed certifications from Coursera and Infosys Springboard"
            ],
            technologies: ["Python", "Java", "C++", "SQL", "Data Structures", "Algorithms"]
        }
    ],
    projects: [
        {
            id: 1,
            title: "LLM Resume Screening API",
            category: "AI / Backend",
            technologies: "Python, FastAPI, LangChain, OpenAI API, Docker",
            image: "/images/project-1.webp",
            description: "Built a scalable API using FastAPI + LangChain, integrating GPT to automate smart screening with 90%+ accuracy. Ensured 99% deployment uptime with Dockerized CI/CD; integrated OpenAI API for dynamic role-based responses."
        },
        {
            id: 2,
            title: "Order Processing System",
            category: "Full Stack / Backend",
            technologies: "JavaScript, Node.js, Express.js, MySQL, Docker",
            image: "/images/project-2.webp",
            description: "Built and deployed a complete RESTful API system for managing orders, supporting frontend dashboards via modular JSON data. Containerized backend with Docker + CI/CD, reducing setup and enabling seamless integration with frontend clients."
        },
        {
            id: 3,
            title: "IntelliTraffic DRL",
            category: "AI / ML",
            technologies: "Python, Keras, SUMO, TraCI, DQN",
            image: "/images/project-3.webp",
            description: "Developed a DQN-based traffic controller with frontend data output for visualizing real-time wait time reductions of 35%. Improved RL model convergence by 28% through custom reward tuning; results piped to dashboards for agile iteration."
        },
        {
            id: 4,
            title: "Happy Whole Human",
            category: "Full Stack",
            technologies: "React, TypeScript, RTK Query, MongoDB, ShadCN UI, Stripe",
            image: "/images/project-4.webp",
            description: "Spain-based multi-role wellness platform with Admin, Coach, and Client dashboards. Built 30+ reusable components with lazy queries, debounced search, server-side pagination, Stripe payments, and EN/ES i18n support."
        }
    ],
    education: [
        {
            degree: "Bachelor of Engineering in Computer Science",
            institution: "Chandigarh University",
            location: "Punjab, India",
            period: "Aug 2021 – June 2025",
            grade: ""
        }
    ],
    publications: [
        {
            title: "Unlocking the Power of Generative Pre-Training",
            conference: "ICCMST 2024",
            url: "https://www.taylorfrancis.com/chapters/edit/10.1201/9781003561651-11/unlocking-power-generative-pre-training-gpt-3-based-conversational-ai-framework-ishdeep-singla-mayank-sharma-shivam-dubey-aditya-ayush-tyagi-rahul-tiwari",
            description: "Published research paper exploring GPT-3 based conversational AI frameworks and the capabilities of generative pre-training models in modern AI systems."
        }
    ],
    achievements: [
        "Published research paper \"Unlocking the Power of Generative Pre-Training\" at ICCMST 2024",
        "Achieved Gold Medal certification from NPTEL, IIT Kharagpur, for expertise in Internet of Things (IoT)"
    ],
    certifications: [
        "Coursera: Java Application Code, Data Structures and Performance, Developing AI Applications with Python Flask",
        "Infosys Springboard: CSS3, JavaScript, HTML"
    ],
    contact: {
        email: "Mayankaryan309@gmail.com",
        github: "https://github.com/Sharma-Mayank15",
        linkedin: "https://www.linkedin.com/in/mayank-sharma15/",
        twitter: "",
        facebook: "",
        instagram: "",
        stackOverflow: "https://stackoverflow.com/users/30898109/mayank-sharma?tab=profile",
        leetcode: "https://leetcode.com/u/Mayank_1511/"
    },
    skills: {
        develop: {
            title: "BACKEND & AI",
            description: "Building scalable backend systems & AI solutions",
            details: "Developing production-grade REST APIs, microservices, and AI-integrated applications using Python, FastAPI, Node.js, and Docker. Specializing in LLMs, LangChain, CI/CD pipelines, and cloud deployment with AWS.",
            tools: ["Python", "FastAPI", "Flask", "Node.js", "Express.js", "Java", "Spring Boot", "Docker", "CI/CD", "LangChain"]
        },
        design: {
            title: "FULL-STACK",
            description: "Modern web development & scalable applications",
            details: "Building responsive, role-based web applications using React, TypeScript, RTK Query, and ShadCN UI. Experienced with MySQL, PostgreSQL, MongoDB, and cloud platforms like AWS, Render, and Vercel.",
            tools: ["React", "TypeScript", "JavaScript", "RTK Query", "ShadCN UI", "Bootstrap", "MySQL", "MongoDB", "PostgreSQL", "AWS"]
        }
    }
};


