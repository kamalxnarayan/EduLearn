
// =====================================
// EduLearn - Centralized Course Catalog
// =====================================

const courses = [

    {
        id: 1,
        title: "Web Development",
        category: "Development",
        description: "Learn HTML, CSS and JavaScript from scratch and build responsive websites.",
        duration: 12,
        level: "Beginner",
        price: 0,
        icon: "fa-solid fa-code",
        gradient: "linear-gradient(135deg, #4338ca, #7c3aed)",
        featured: true,
        curriculum: [
            "Introduction to Web Development",
            "HTML5 Fundamentals",
            "CSS3 Styling",
            "Flexbox and CSS Grid",
            "JavaScript Fundamentals",
            "Build a Responsive Website"
        ]
    },

    {
        id: 2,
        title: "Data Analytics",
        category: "Data Science",
        description: "Master Excel, SQL and data visualization to turn raw data into meaningful insights.",
        duration: 15,
        level: "Beginner",
        price: 0,
        icon: "fa-solid fa-chart-column",
        gradient: "linear-gradient(135deg, #0f766e, #14b8a6)",
        featured: true,
        curriculum: [
            "Introduction to Data Analytics",
            "Microsoft Excel",
            "Data Cleaning",
            "SQL Fundamentals",
            "Power BI",
            "Data Analytics Project"
        ]
    },

    {
        id: 3,
        title: "Python Programming",
        category: "Programming",
        description: "Learn Python fundamentals and develop practical programming and problem-solving skills.",
        duration: 10,
        level: "Beginner",
        price: 0,
        icon: "fa-brands fa-python",
        gradient: "linear-gradient(135deg, #1d4ed8, #0284c7)",
        featured: true,
        curriculum: [
            "Introduction to Python",
            "Variables and Data Types",
            "Conditional Statements",
            "Loops",
            "Functions",
            "Object-Oriented Programming"
        ]
    },

    {
        id: 4,
        title: "Cloud Computing",
        category: "Cloud Computing",
        description: "Understand cloud infrastructure, virtualization and modern cloud services.",
        duration: 18,
        level: "Intermediate",
        price: 0,
        icon: "fa-solid fa-cloud",
        gradient: "linear-gradient(135deg, #0369a1, #38bdf8)",
        featured: false,
        curriculum: [
            "Introduction to Cloud Computing",
            "Cloud Service Models",
            "Virtualization",
            "AWS Fundamentals",
            "Microsoft Azure Fundamentals",
            "Cloud Security"
        ]
    },

    {
        id: 5,
        title: "Cyber Security",
        category: "Cyber Security",
        description: "Learn essential cybersecurity concepts, network security and threat prevention.",
        duration: 20,
        level: "Intermediate",
        price: 0,
        icon: "fa-solid fa-shield-halved",
        gradient: "linear-gradient(135deg, #1e293b, #475569)",
        featured: false,
        curriculum: [
            "Cyber Security Fundamentals",
            "Networking Basics",
            "Common Security Threats",
            "Authentication and Authorization",
            "Network Security",
            "Security Best Practices"
        ]
    },

    {
        id: 6,
        title: "UI/UX Design",
        category: "Design",
        description: "Create user-friendly digital experiences using modern design principles.",
        duration: 14,
        level: "Beginner",
        price: 0,
        icon: "fa-solid fa-palette",
        gradient: "linear-gradient(135deg, #be185d, #ec4899)",
        featured: false,
        curriculum: [
            "Introduction to UI and UX",
            "Design Principles",
            "Color and Typography",
            "Wireframing",
            "Figma Fundamentals",
            "Interactive Prototyping"
        ]
    },

    {
        id: 7,
        title: "Advanced JavaScript",
        category: "Development",
        description: "Explore modern JavaScript, asynchronous programming and API integration.",
        duration: 16,
        level: "Advanced",
        price: 0,
        icon: "fa-brands fa-js",
        gradient: "linear-gradient(135deg, #a16207, #eab308)",
        featured: false,
        curriculum: [
            "Modern JavaScript ES6+",
            "Array Methods",
            "Closures and Scope",
            "Promises",
            "Async and Await",
            "Fetch API"
        ]
    },

    {
        id: 8,
        title: "SQL and Database Management",
        category: "Data Science",
        description: "Learn relational databases, SQL queries and database management concepts.",
        duration: 14,
        level: "Intermediate",
        price: 0,
        icon: "fa-solid fa-database",
        gradient: "linear-gradient(135deg, #c2410c, #f97316)",
        featured: false,
        curriculum: [
            "Database Fundamentals",
            "SQL Commands",
            "Joins and Subqueries",
            "Aggregate Functions",
            "Database Normalization",
            "Database Project"
        ]
    },

    {
        id: 9,
        title: "Java Programming",
        category: "Programming",
        description: "Develop Java programming skills and understand object-oriented concepts.",
        duration: 22,
        level: "Intermediate",
        price: 0,
        icon: "fa-brands fa-java",
        gradient: "linear-gradient(135deg, #b91c1c, #f97316)",
        featured: false,
        curriculum: [
            "Java Fundamentals",
            "Variables and Operators",
            "Control Statements",
            "Classes and Objects",
            "Inheritance and Polymorphism",
            "Exception Handling"
        ]
    },

    {
        id: 10,
        title: "Microsoft Azure Fundamentals",
        category: "Cloud Computing",
        description: "Explore Azure services, cloud architecture and resource management.",
        duration: 16,
        level: "Beginner",
        price: 0,
        icon: "fa-brands fa-microsoft",
        gradient: "linear-gradient(135deg, #1e40af, #06b6d4)",
        featured: false,
        curriculum: [
            "Azure Introduction",
            "Azure Architecture",
            "Virtual Machines",
            "Azure Storage",
            "Azure Networking",
            "Identity and Access Management"
        ]
    },

    {
        id: 11,
        title: "Network Security",
        category: "Cyber Security",
        description: "Understand network protocols, firewalls and secure network architecture.",
        duration: 18,
        level: "Advanced",
        price: 0,
        icon: "fa-solid fa-network-wired",
        gradient: "linear-gradient(135deg, #065f46, #10b981)",
        featured: false,
        curriculum: [
            "Network Fundamentals",
            "TCP/IP Protocols",
            "Firewalls",
            "Virtual Private Networks",
            "Network Monitoring",
            "Secure Network Design"
        ]
    },

    {
        id: 12,
        title: "Graphic Design Fundamentals",
        category: "Design",
        description: "Learn visual communication, composition and graphic design fundamentals.",
        duration: 12,
        level: "Beginner",
        price: 0,
        icon: "fa-solid fa-pen-nib",
        gradient: "linear-gradient(135deg, #6d28d9, #d946ef)",
        featured: false,
        curriculum: [
            "Introduction to Graphic Design",
            "Color Theory",
            "Typography",
            "Layout and Composition",
            "Brand Identity",
            "Design Project"
        ]
    }

];
