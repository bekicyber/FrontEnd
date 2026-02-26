const courses = [
  {
    id: "1",
    title: "Full Stack Web Development Bootcamp",
    instructor: "Lidetu Tadesse",
    level: "Intermediate",
    duration: "12 weeks",
    thumbnail:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
    rating: 4.9,
    enrolled: 3124,
    category: "Web Development",
    description:
      "A comprehensive journey from frontend basics to backend mastery. Learn to build dynamic, database-driven applications using modern frameworks like React and Node.js.",
    descriptionTwo: [
      "HTML, CSS & JavaScript Fundamentals",
      "Build Responsive Websites",
      "Frontend & Backend Basics",
      "Work with Databases",
      "Deploy Websites to the Internet",
    ],
    courseDescription:
      "Master modern frontend and backend technologies to build dynamic, full-stack web applications. Learn how to create responsive interfaces, connect APIs, and deploy real-world projects with confidence.",
  },
  {
    id: "2",
    title: "Practical Machine Learning",
    instructor: "Bereket Tesfaye Kebede",
    level: "Advanced",
    duration: "10 weeks",
    thumbnail:
      "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80",
    rating: 4.8,
    enrolled: 1742,
    category: "Data Science",
    description:
      "Move beyond theory and start building intelligent systems. Gain hands-on experience with regression, classification, and clustering algorithms using real-world datasets.",
    descriptionTwo: [
      "Understand Machine Learning Basics",
      "Work with Real Datasets",
      "Train & Test ML Models",
      "Use Python Libraries (Scikit-learn, Pandas)",
      "Build Simple AI Projects",
    ],
    courseDescription:
      "Learn how to analyze data, build predictive models, and extract meaningful insights. Work with real datasets and practical tools used in modern data-driven industries.",
  },
  {
    id: "3",
    title: "UI/UX Design for Modern Products",
    instructor: "Hana Alemayehu",
    level: "Beginner",
    duration: "8 weeks",
    thumbnail:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    rating: 4.7,
    enrolled: 2891,
    category: "Design",
    description:
      "Step into the world of user-centered design. Learn to create high-fidelity prototypes, conduct user research, and build beautiful, functional interfaces using industry-standard tools like Figma.",
    descriptionTwo: [
      "Design Principles & Color Theory",
      "Wireframing & Prototyping",
      "User Research Basics",
      "Figma & Design Tools",
      "Creating User-Friendly Interfaces",
    ],
    courseDescription:
      "Design intuitive and visually engaging digital experiences. Master user research, wireframing, and prototyping using industry-standard design tools.",
  },
  {
    id: "4",
    title: "Cloud Engineering with AWS",
    instructor: "Samuel Getachew",
    level: "Intermediate",
    duration: "9 weeks",
    thumbnail:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    rating: 4.6,
    enrolled: 2015,
    category: "Cloud Computing",
    description:
      "Learn how modern companies deploy and scale applications in the cloud. Build resilient infrastructure, automate deployments, and understand cost-efficient architecture.",
    descriptionTwo: [
      "AWS Core Services (EC2, S3, RDS)",
      "CI/CD Pipelines",
      "Docker & Containers",
      "Infrastructure Basics",
      "Cloud Deployment Strategies",
    ],
    courseDescription:
      "Understand how modern applications are deployed and scaled in the cloud. Learn infrastructure management, automation, and secure cloud architecture.",
  },
  {
    id: "5",
    title: "Mobile App Development with Flutter",
    instructor: "Natnael Desta",
    level: "Intermediate",
    duration: "10 weeks",
    thumbnail:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
    rating: 4.8,
    enrolled: 2563,
    category: "Mobile Development",
    description:
      "Build high-performance, cross-platform applications for iOS and Android using a single codebase. Master the Flutter framework, Dart programming, and reactive UI design patterns.",
    descriptionTwo: [
      "Mobile App Fundamentals",
      "Android / iOS Basics",
      "UI Design for Mobile",
      "App Testing & Debugging",
      "Publish Apps to App Stores",
    ],
    courseDescription:
      "Build high-performance mobile applications for iOS and Android using a single codebase. Learn modern UI development and real-world deployment strategies.",
  },
  {
    id: "6",
    title: "Cybersecurity Foundations",
    instructor: "Meklit Girma",
    level: "Beginner",
    duration: "6 weeks",
    thumbnail:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    rating: 4.7,
    enrolled: 1489,
    category: "Security",
    description:
      "Protect digital assets by thinking like a hacker. Learn to identify vulnerabilities, implement defensive strategies, and ensure data integrity across modern network infrastructures.",
    descriptionTwo: [
      "Cybersecurity Fundamentals",
      "Network Security Basics",
      "Identify System Vulnerabilities",
      "Defensive Security Strategies",
      "Threat & Risk Management",
    ],
    courseDescription:
      "Protect systems and networks from modern cyber threats. Learn vulnerability detection, ethical hacking fundamentals, and security best practices.",
  },
  {
    id: "7",
    title: "Data Analytics with Python",
    instructor: "Abel Hailu",
    level: "Beginner",
    duration: "7 weeks",
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    rating: 4.8,
    enrolled: 2674,
    category: "Data Science",
    description:
      "Transform raw data into meaningful insights. Master Python libraries like Pandas and NumPy to analyze trends, visualize patterns, and drive data-informed decision making.",
    descriptionTwo: [
      "Python for Data Analysis",
      "Working with Pandas & NumPy",
      "Data Visualization with Matplotlib",
      "Real-World Data Projects",
      "Business Insights from Data",
    ],
    courseDescription:
      "Transform raw data into actionable insights using Python and analytics tools. Learn to visualize trends and support smart decision-making.",
  },
  {
    id: "8",
    title: "Blockchain & Fintech Systems",
    instructor: "Yonas Bekele",
    level: "Advanced",
    duration: "11 weeks",
    thumbnail:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80",
    rating: 4.5,
    enrolled: 1321,
    category: "Blockchain",
    description:
      "Explore the future of decentralized finance. Understand smart contracts, ledger security, and how blockchain technology is revolutionizing the global financial landscape.",
    descriptionTwo: [
      "Blockchain Fundamentals",
      "How Cryptocurrencies Work",
      "Smart Contracts Basics",
      "Web3 Introduction",
      "Real-World Blockchain Use Cases",
    ],
    courseDescription:
      "Explore decentralized systems and smart contracts powering modern fintech solutions. Understand how blockchain technology is reshaping digital finance.",
  },
];

export default courses;
