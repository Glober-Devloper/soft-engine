export interface MCQQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}

export const mcqQuestions: MCQQuestion[] = [
  {
    id: 1,
    question: "Software Engineering is defined as:",
    options: [
      "The application of systematic, disciplined approach to software development",
      "Writing code in any programming language",
      "Testing software applications",
      "Managing software projects only"
    ],
    correctAnswer: "A"
  },
  {
    id: 2,
    question: "Which is NOT a software characteristic?",
    options: [
      "Software is intangible",
      "Software deteriorates over time like hardware",
      "Software is developed, not manufactured",
      "Software is complex"
    ],
    correctAnswer: "B"
  },
  {
    id: 3,
    question: "The software crisis refers to:",
    options: [
      "Hardware failures in computers",
      "Difficulties in developing quality software on time and within budget",
      "Lack of programming languages",
      "Shortage of computers"
    ],
    correctAnswer: "B"
  },
  {
    id: 4,
    question: "In the Waterfall model, which phase comes immediately after Requirements Analysis?",
    options: [
      "Implementation",
      "Testing",
      "System Design",
      "Deployment"
    ],
    correctAnswer: "C"
  },
  {
    id: 5,
    question: "Which SDLC model is best for projects with changing requirements?",
    options: [
      "Waterfall Model",
      "Agile Model",
      "V-Model",
      "Big Bang Model"
    ],
    correctAnswer: "B"
  },
  {
    id: 6,
    question: "The prototype model is used primarily to:",
    options: [
      "Reduce development time",
      "Clarify user requirements",
      "Reduce costs",
      "Improve testing"
    ],
    correctAnswer: "B"
  },
  {
    id: 7,
    question: "RAD stands for:",
    options: [
      "Rapid Application Development",
      "Reliable Application Design",
      "Responsive Application Deployment",
      "Reusable Application Development"
    ],
    correctAnswer: "A"
  },
  {
    id: 8,
    question: "The Spiral model emphasizes:",
    options: [
      "Linear development",
      "Risk management",
      "Rapid prototyping only",
      "Documentation"
    ],
    correctAnswer: "B"
  },
  {
    id: 9,
    question: "Software quality attribute that refers to ease of use is:",
    options: [
      "Reliability",
      "Efficiency",
      "Usability",
      "Maintainability"
    ],
    correctAnswer: "C"
  },
  {
    id: 10,
    question: "LOC stands for:",
    options: [
      "Lines of Code",
      "Level of Complexity",
      "Logic of Control",
      "Language Oriented Coding"
    ],
    correctAnswer: "A"
  },
  {
    id: 11,
    question: "SRS stands for:",
    options: [
      "Software Requirements Specification",
      "System Requirements Standard",
      "Software Requirement Standard",
      "System Requirement Specification"
    ],
    correctAnswer: "A"
  },
  {
    id: 12,
    question: "A good SRS should be:",
    options: [
      "Ambiguous and incomplete",
      "Complete and unambiguous",
      "Implementation dependent",
      "Non-verifiable"
    ],
    correctAnswer: "B"
  },
  {
    id: 13,
    question: "Requirements elicitation involves:",
    options: [
      "Writing code",
      "Testing software",
      "Gathering requirements from stakeholders",
      "Designing architecture"
    ],
    correctAnswer: "C"
  },
  {
    id: 14,
    question: "Which is a requirements elicitation technique?",
    options: [
      "Coding",
      "Testing",
      "Interviews",
      "Deployment"
    ],
    correctAnswer: "C"
  },
  {
    id: 15,
    question: "Feasibility study assesses:",
    options: [
      "Only technical aspects",
      "Technical, economic, and operational viability",
      "Only economic aspects",
      "Only schedule constraints"
    ],
    correctAnswer: "B"
  },
  {
    id: 16,
    question: "In DFD, a circle represents:",
    options: [
      "Data store",
      "External entity",
      "Process",
      "Data flow"
    ],
    correctAnswer: "C"
  },
  {
    id: 17,
    question: "ERD stands for:",
    options: [
      "Entity Relationship Diagram",
      "External Resource Diagram",
      "Entity Resource Diagram",
      "External Relationship Diagram"
    ],
    correctAnswer: "A"
  },
  {
    id: 18,
    question: "Data dictionary contains:",
    options: [
      "Only data types",
      "Detailed definitions of data elements",
      "Only database schema",
      "Only variable names"
    ],
    correctAnswer: "B"
  },
  {
    id: 19,
    question: "Decision tables are used to represent:",
    options: [
      "Data flow",
      "System architecture",
      "Complex business logic",
      "User interface design"
    ],
    correctAnswer: "C"
  },
  {
    id: 20,
    question: "Requirements validation ensures:",
    options: [
      "Code is bug-free",
      "Requirements are correct and complete",
      "System is deployed",
      "Testing is complete"
    ],
    correctAnswer: "B"
  },
  {
    id: 21,
    question: "Software design can be classified as:",
    options: [
      "Only architectural design",
      "Architectural and detailed design",
      "Only detailed design",
      "Only interface design"
    ],
    correctAnswer: "B"
  },
  {
    id: 22,
    question: "Cohesion refers to:",
    options: [
      "Interaction between modules",
      "Relationship of elements within a module",
      "Number of modules in system",
      "Size of modules"
    ],
    correctAnswer: "B"
  },
  {
    id: 23,
    question: "High cohesion is:",
    options: [
      "Undesirable",
      "Desirable",
      "Neutral",
      "Sometimes good, sometimes bad"
    ],
    correctAnswer: "B"
  },
  {
    id: 24,
    question: "Coupling refers to:",
    options: [
      "Elements within a module",
      "Interconnection between modules",
      "Module size",
      "Module complexity"
    ],
    correctAnswer: "B"
  },
  {
    id: 25,
    question: "Low coupling is:",
    options: [
      "Undesirable",
      "Desirable",
      "Neutral",
      "Always bad"
    ],
    correctAnswer: "B"
  },
  {
    id: 26,
    question: "Which type of coupling is WORST?",
    options: [
      "Data coupling",
      "Control coupling",
      "Content coupling",
      "Stamp coupling"
    ],
    correctAnswer: "C"
  },
  {
    id: 27,
    question: "Function-oriented design focuses on:",
    options: [
      "Objects and classes",
      "Functions and data flow",
      "User interface only",
      "Database design only"
    ],
    correctAnswer: "B"
  },
  {
    id: 28,
    question: "Object-oriented design is based on:",
    options: [
      "Functions only",
      "Data only",
      "Objects containing data and methods",
      "Procedures only"
    ],
    correctAnswer: "C"
  },
  {
    id: 29,
    question: "UI design is important because it:",
    options: [
      "Makes software look good",
      "Directly impacts user experience",
      "Is easy to implement",
      "Reduces development time"
    ],
    correctAnswer: "B"
  },
  {
    id: 30,
    question: "The UI design process starts with:",
    options: [
      "Visual design",
      "User research",
      "Coding",
      "Testing"
    ],
    correctAnswer: "B"
  },
  {
    id: 31,
    question: "Coding standards help in:",
    options: [
      "Faster execution",
      "Better readability and maintainability",
      "Reduced memory usage",
      "Better security only"
    ],
    correctAnswer: "B"
  },
  {
    id: 32,
    question: "Software documentation includes:",
    options: [
      "Only code comments",
      "Only user manuals",
      "All written materials describing the software",
      "Only technical specifications"
    ],
    correctAnswer: "C"
  },
  {
    id: 33,
    question: "Unit testing is performed by:",
    options: [
      "End users",
      "Testers only",
      "Developers",
      "Managers"
    ],
    correctAnswer: "C"
  },
  {
    id: 34,
    question: "Black box testing focuses on:",
    options: [
      "Internal code structure",
      "Input-output behavior without internal knowledge",
      "Code coverage",
      "Algorithm efficiency"
    ],
    correctAnswer: "B"
  },
  {
    id: 35,
    question: "White box testing examines:",
    options: [
      "Only user interface",
      "Internal code structure and logic",
      "Only input-output",
      "Only database design"
    ],
    correctAnswer: "B"
  },
  {
    id: 36,
    question: "Statement coverage ensures:",
    options: [
      "All branches are tested",
      "All statements are executed at least once",
      "All paths are tested",
      "All conditions are tested"
    ],
    correctAnswer: "B"
  },
  {
    id: 37,
    question: "Debugging is the process of:",
    options: [
      "Writing new code",
      "Finding and fixing bugs",
      "Testing software",
      "Documenting code"
    ],
    correctAnswer: "B"
  },
  {
    id: 38,
    question: "System testing verifies:",
    options: [
      "Individual modules only",
      "The complete integrated system",
      "Only user interface",
      "Only database functionality"
    ],
    correctAnswer: "B"
  },
  {
    id: 39,
    question: "Integration testing focuses on:",
    options: [
      "Individual modules",
      "Interfaces between modules",
      "Complete system",
      "User acceptance"
    ],
    correctAnswer: "B"
  },
  {
    id: 40,
    question: "Program analysis tools help in:",
    options: [
      "Writing code faster",
      "Automatically finding code issues",
      "Deploying applications",
      "Managing databases"
    ],
    correctAnswer: "B"
  },
  {
    id: 41,
    question: "Software maintenance typically accounts for what percentage of total lifecycle cost?",
    options: [
      "10-20%",
      "30-40%",
      "60-80%",
      "90-95%"
    ],
    correctAnswer: "C"
  },
  {
    id: 42,
    question: "Corrective maintenance involves:",
    options: [
      "Adding new features",
      "Fixing bugs and defects",
      "Adapting to new environment",
      "Preventing future problems"
    ],
    correctAnswer: "B"
  },
  {
    id: 43,
    question: "Adaptive maintenance is performed to:",
    options: [
      "Fix bugs",
      "Add new features",
      "Adapt to environmental changes",
      "Improve performance only"
    ],
    correctAnswer: "C"
  },
  {
    id: 44,
    question: "Perfective maintenance involves:",
    options: [
      "Fixing defects only",
      "Improving and enhancing functionality",
      "Adapting to new platforms only",
      "Preventing bugs only"
    ],
    correctAnswer: "B"
  },
  {
    id: 45,
    question: "Preventive maintenance includes:",
    options: [
      "Bug fixes only",
      "New feature additions only",
      "Code refactoring and restructuring",
      "Platform changes only"
    ],
    correctAnswer: "C"
  },
  {
    id: 46,
    question: "Reverse engineering is used to:",
    options: [
      "Write new software",
      "Understand existing software design",
      "Test software",
      "Deploy software"
    ],
    correctAnswer: "B"
  },
  {
    id: 47,
    question: "The Quick Fix model is characterized by:",
    options: [
      "Thorough analysis and testing",
      "Immediate fixes with minimal analysis",
      "Complete system redesign",
      "Extensive documentation"
    ],
    correctAnswer: "B"
  },
  {
    id: 48,
    question: "Iterative Enhancement model involves:",
    options: [
      "One-time fixes only",
      "Planned cycles of maintenance activities",
      "Emergency fixes only",
      "Complete system replacement"
    ],
    correctAnswer: "B"
  },
  {
    id: 49,
    question: "Software maintenance cost estimation depends on:",
    options: [
      "System complexity only",
      "Team size only",
      "Multiple factors including complexity, age, and documentation quality",
      "Programming language only"
    ],
    correctAnswer: "C"
  },
  {
    id: 50,
    question: "Legacy system maintenance is challenging because:",
    options: [
      "Systems are too new",
      "Documentation is complete",
      "Original developers may be unavailable and documentation outdated",
      "Technology is too advanced"
    ],
    correctAnswer: "C"
  },
  // Continue with more questions to reach 200+
  {
    id: 51,
    question: "Agile methodology emphasizes:",
    options: [
      "Comprehensive documentation",
      "Following rigid plans",
      "Individuals and interactions over processes",
      "Contract negotiation"
    ],
    correctAnswer: "C"
  },
  {
    id: 52,
    question: "Scrum is a framework for:",
    options: [
      "Database design",
      "Agile project management",
      "Software testing only",
      "System architecture"
    ],
    correctAnswer: "B"
  },
  {
    id: 53,
    question: "In Scrum, a Sprint is:",
    options: [
      "A bug in the system",
      "A time-boxed iteration",
      "A testing phase",
      "A documentation review"
    ],
    correctAnswer: "B"
  },
  {
    id: 54,
    question: "Functional requirements specify:",
    options: [
      "How the system should perform",
      "What the system should do",
      "System constraints only",
      "Hardware specifications"
    ],
    correctAnswer: "B"
  },
  {
    id: 55,
    question: "Non-functional requirements include:",
    options: [
      "System features only",
      "User stories only",
      "Performance, security, usability",
      "Database design only"
    ],
    correctAnswer: "C"
  },
  {
    id: 56,
    question: "Use case diagrams show:",
    options: [
      "System architecture",
      "Database structure",
      "User interactions with the system",
      "Code structure"
    ],
    correctAnswer: "C"
  },
  {
    id: 57,
    question: "Stakeholders in a software project include:",
    options: [
      "Developers only",
      "Users only",
      "All parties affected by or involved in the project",
      "Managers only"
    ],
    correctAnswer: "C"
  },
  {
    id: 58,
    question: "Risk management in software projects involves:",
    options: [
      "Ignoring potential problems",
      "Identifying, analyzing, and mitigating risks",
      "Only technical risks",
      "Only budget risks"
    ],
    correctAnswer: "B"
  },
  {
    id: 59,
    question: "Software metrics are used to:",
    options: [
      "Measure software attributes",
      "Write better code",
      "Design user interfaces",
      "Deploy applications"
    ],
    correctAnswer: "A"
  },
  {
    id: 60,
    question: "COCOMO model is used for:",
    options: [
      "Requirements analysis",
      "Cost estimation",
      "Testing",
      "Design"
    ],
    correctAnswer: "B"
  },
  {
    id: 61,
    question: "Alpha testing is performed by:",
    options: [
      "End users at their site",
      "Developers and internal testers",
      "Third-party testers",
      "Customer support team"
    ],
    correctAnswer: "B"
  },
  {
    id: 62,
    question: "Beta testing is performed by:",
    options: [
      "Developers only",
      "Internal testers only",
      "Selected customers at their locations",
      "Automated tools only"
    ],
    correctAnswer: "C"
  },
  {
    id: 63,
    question: "Regression testing is done to:",
    options: [
      "Test new features only",
      "Ensure existing functionality still works after changes",
      "Test performance only",
      "Test user interface only"
    ],
    correctAnswer: "B"
  },
  {
    id: 64,
    question: "Load testing checks:",
    options: [
      "System functionality only",
      "System behavior under expected load",
      "Code quality only",
      "User interface design only"
    ],
    correctAnswer: "B"
  },
  {
    id: 65,
    question: "Stress testing evaluates:",
    options: [
      "Normal operating conditions",
      "System behavior beyond normal capacity",
      "Code readability",
      "Documentation quality"
    ],
    correctAnswer: "B"
  },
  {
    id: 66,
    question: "Configuration management involves:",
    options: [
      "Managing hardware only",
      "Managing software versions and changes",
      "Managing user accounts only",
      "Managing network settings only"
    ],
    correctAnswer: "B"
  },
  {
    id: 67,
    question: "Version control systems help in:",
    options: [
      "Code compilation only",
      "Managing code changes and collaboration",
      "Bug detection only",
      "Performance optimization only"
    ],
    correctAnswer: "B"
  },
  {
    id: 68,
    question: "Software architecture defines:",
    options: [
      "Code implementation details",
      "High-level structure of the system",
      "User interface design only",
      "Database schema only"
    ],
    correctAnswer: "B"
  },
  {
    id: 69,
    question: "Design patterns provide:",
    options: [
      "Specific code implementations",
      "Reusable solutions to common design problems",
      "Database designs only",
      "User interface layouts only"
    ],
    correctAnswer: "B"
  },
  {
    id: 70,
    question: "MVC stands for:",
    options: [
      "Model View Controller",
      "Multiple Version Control",
      "Managed Virtual Component",
      "Master View Configuration"
    ],
    correctAnswer: "A"
  },
  {
    id: 71,
    question: "Inheritance in OOP allows:",
    options: [
      "Hiding data only",
      "Creating new classes based on existing classes",
      "Calling multiple functions",
      "Managing memory only"
    ],
    correctAnswer: "B"
  },
  {
    id: 72,
    question: "Polymorphism enables:",
    options: [
      "Data hiding only",
      "Objects of different types to be treated uniformly",
      "Code compilation only",
      "Memory management only"
    ],
    correctAnswer: "B"
  },
  {
    id: 73,
    question: "Exception handling is used to:",
    options: [
      "Improve performance only",
      "Manage runtime errors gracefully",
      "Write faster code",
      "Reduce memory usage"
    ],
    correctAnswer: "B"
  },
  {
    id: 74,
    question: "Code review helps in:",
    options: [
      "Faster development only",
      "Finding defects and improving code quality",
      "Automatic code generation",
      "Hardware optimization"
    ],
    correctAnswer: "B"
  },
  {
    id: 75,
    question: "Continuous integration involves:",
    options: [
      "Manual code compilation",
      "Frequent integration of code changes",
      "One-time testing",
      "Manual deployment only"
    ],
    correctAnswer: "B"
  },
  {
    id: 76,
    question: "DevOps aims to:",
    options: [
      "Separate development and operations",
      "Integrate development and operations teams",
      "Focus only on development",
      "Focus only on operations"
    ],
    correctAnswer: "B"
  },
  {
    id: 77,
    question: "Automated testing provides:",
    options: [
      "Slower feedback only",
      "Fast feedback and repeatability",
      "Manual verification only",
      "Documentation generation only"
    ],
    correctAnswer: "B"
  },
  {
    id: 78,
    question: "Test-driven development (TDD) involves:",
    options: [
      "Writing tests after code",
      "Writing tests before code",
      "No testing",
      "Only manual testing"
    ],
    correctAnswer: "B"
  },
  {
    id: 79,
    question: "Refactoring means:",
    options: [
      "Adding new features",
      "Improving code structure without changing functionality",
      "Fixing bugs only",
      "Writing documentation"
    ],
    correctAnswer: "B"
  },
  {
    id: 80,
    question: "Technical debt refers to:",
    options: [
      "Financial costs only",
      "Long-term costs of poor technical decisions",
      "Hardware costs only",
      "Training costs only"
    ],
    correctAnswer: "B"
  },
  {
    id: 81,
    question: "Software complexity can be measured by:",
    options: [
      "Lines of code only",
      "Cyclomatic complexity and other metrics",
      "File size only",
      "Number of developers only"
    ],
    correctAnswer: "B"
  },
  {
    id: 82,
    question: "Code smell indicates:",
    options: [
      "Good code quality",
      "Potential problems in code design",
      "Fast execution",
      "Good documentation"
    ],
    correctAnswer: "B"
  },
  {
    id: 83,
    question: "Pair programming involves:",
    options: [
      "One programmer working alone",
      "Two programmers working together on same code",
      "Multiple teams working separately",
      "Automated programming only"
    ],
    correctAnswer: "B"
  },
  {
    id: 84,
    question: "Software estimation accuracy improves with:",
    options: [
      "Random guessing",
      "Historical data and experience",
      "Ignoring project details",
      "Using only one estimation technique"
    ],
    correctAnswer: "B"
  },
  {
    id: 85,
    question: "Project management triangle includes:",
    options: [
      "Time, cost, and scope",
      "Only time and cost",
      "Only scope and quality",
      "Only time and scope"
    ],
    correctAnswer: "A"
  },
  {
    id: 86,
    question: "Software process improvement involves:",
    options: [
      "Ignoring current processes",
      "Systematically enhancing development processes",
      "Only changing tools",
      "Only training people"
    ],
    correctAnswer: "B"
  },
  {
    id: 87,
    question: "CMMI stands for:",
    options: [
      "Capability Maturity Model Integration",
      "Computer Memory Management Integration",
      "Code Management Model Integration",
      "Customer Management Model Integration"
    ],
    correctAnswer: "A"
  },
  {
    id: 88,
    question: "Software quality assurance focuses on:",
    options: [
      "Finding bugs only",
      "Preventing defects and ensuring quality processes",
      "Writing code only",
      "Documentation only"
    ],
    correctAnswer: "B"
  },
  {
    id: 89,
    question: "ISO standards in software engineering provide:",
    options: [
      "Programming languages",
      "International best practices and guidelines",
      "Hardware specifications only",
      "Operating system features only"
    ],
    correctAnswer: "B"
  },
  {
    id: 90,
    question: "Software licensing is important for:",
    options: [
      "Code compilation only",
      "Legal use and distribution of software",
      "Hardware compatibility only",
      "Network configuration only"
    ],
    correctAnswer: "B"
  },
  {
    id: 91,
    question: "Open source software allows:",
    options: [
      "Viewing and modifying source code",
      "Only using the software",
      "Only commercial use",
      "No modifications allowed"
    ],
    correctAnswer: "A"
  },
  {
    id: 92,
    question: "Software ethics involves:",
    options: [
      "Technical aspects only",
      "Moral principles in software development and use",
      "Hardware design only",
      "Network protocols only"
    ],
    correctAnswer: "B"
  },
  {
    id: 93,
    question: "User experience (UX) design focuses on:",
    options: [
      "Code optimization only",
      "Overall user satisfaction and interaction",
      "Database performance only",
      "Network speed only"
    ],
    correctAnswer: "B"
  },
  {
    id: 94,
    question: "Accessibility in software means:",
    options: [
      "Fast processing only",
      "Usable by people with disabilities",
      "Small file size only",
      "Network availability only"
    ],
    correctAnswer: "B"
  },
  {
    id: 95,
    question: "Security testing checks for:",
    options: [
      "Performance only",
      "Vulnerabilities and security flaws",
      "User interface only",
      "Code style only"
    ],
    correctAnswer: "B"
  },
  {
    id: 96,
    question: "Penetration testing involves:",
    options: [
      "User interface testing only",
      "Simulating attacks to find security weaknesses",
      "Performance testing only",
      "Code review only"
    ],
    correctAnswer: "B"
  },
  {
    id: 97,
    question: "Cloud computing impacts software development by:",
    options: [
      "Making it more complex only",
      "Providing scalable infrastructure and services",
      "Eliminating the need for software",
      "Only reducing costs"
    ],
    correctAnswer: "B"
  },
  {
    id: 98,
    question: "Microservices architecture involves:",
    options: [
      "Single large application",
      "Small, independent, communicating services",
      "Desktop applications only",
      "Database design only"
    ],
    correctAnswer: "B"
  },
  {
    id: 99,
    question: "API stands for:",
    options: [
      "Application Programming Interface",
      "Automatic Program Integration",
      "Advanced Programming Implementation",
      "Application Process Integration"
    ],
    correctAnswer: "A"
  },
  {
    id: 100,
    question: "REST API is characterized by:",
    options: [
      "Complex protocols only",
      "Stateless communication and standard HTTP methods",
      "Database access only",
      "File system operations only"
    ],
    correctAnswer: "B"
  },
  {
    id: 101,
    question: "Software documentation should be:",
    options: [
      "Written only at the end",
      "Created and maintained throughout development",
      "Only for technical staff",
      "Optional for small projects"
    ],
    correctAnswer: "B"
  },
  {
    id: 102,
    question: "Peer review in software development helps:",
    options: [
      "Slow down development",
      "Improve code quality and share knowledge",
      "Increase complexity",
      "Reduce team collaboration"
    ],
    correctAnswer: "B"
  },
  {
    id: 103,
    question: "Software deployment involves:",
    options: [
      "Writing code only",
      "Making software available for use",
      "Testing only",
      "Documentation only"
    ],
    correctAnswer: "B"
  },
  {
    id: 104,
    question: "Continuous deployment means:",
    options: [
      "Manual deployment only",
      "Automatic deployment of tested changes",
      "One-time deployment",
      "No deployment process"
    ],
    correctAnswer: "B"
  },
  {
    id: 105,
    question: "Database normalization aims to:",
    options: [
      "Increase data redundancy",
      "Reduce data redundancy and improve integrity",
      "Slow down queries",
      "Increase storage requirements"
    ],
    correctAnswer: "B"
  },
  {
    id: 106,
    question: "SQL injection is a:",
    options: [
      "Database feature",
      "Security vulnerability",
      "Performance optimization",
      "Data backup method"
    ],
    correctAnswer: "B"
  },
  {
    id: 107,
    question: "Cryptography in software is used for:",
    options: [
      "Code compilation",
      "Data protection and security",
      "User interface design",
      "Performance optimization"
    ],
    correctAnswer: "B"
  },
  {
    id: 108,
    question: "Artificial Intelligence in software can provide:",
    options: [
      "Only data storage",
      "Intelligent behavior and automation",
      "Only network connectivity",
      "Only user interfaces"
    ],
    correctAnswer: "B"
  },
  {
    id: 109,
    question: "Machine learning requires:",
    options: [
      "No data",
      "Training data and algorithms",
      "Only algorithms",
      "Only hardware"
    ],
    correctAnswer: "B"
  },
  {
    id: 110,
    question: "Big data processing requires:",
    options: [
      "Traditional databases only",
      "Specialized tools and techniques",
      "Small storage systems",
      "Single processor systems"
    ],
    correctAnswer: "B"
  },
  {
    id: 111,
    question: "Mobile app development differs from desktop development in:",
    options: [
      "No differences",
      "Screen size, touch interfaces, and platform constraints",
      "Only programming languages",
      "Only deployment methods"
    ],
    correctAnswer: "B"
  },
  {
    id: 112,
    question: "Cross-platform development allows:",
    options: [
      "Running on single platform only",
      "Running on multiple platforms with shared code",
      "Better performance only",
      "Smaller application size only"
    ],
    correctAnswer: "B"
  },
  {
    id: 113,
    question: "Web application security includes:",
    options: [
      "Only password protection",
      "Authentication, authorization, and data protection",
      "Only encryption",
      "Only access logs"
    ],
    correctAnswer: "B"
  },
  {
    id: 114,
    question: "Progressive Web Apps (PWAs) combine:",
    options: [
      "Desktop features only",
      "Web and mobile app features",
      "Only web features",
      "Only mobile features"
    ],
    correctAnswer: "B"
  },
  {
    id: 115,
    question: "Software performance optimization involves:",
    options: [
      "Only hardware upgrades",
      "Improving code efficiency and resource usage",
      "Only increasing memory",
      "Only using faster processors"
    ],
    correctAnswer: "B"
  },
  {
    id: 116,
    question: "Caching improves performance by:",
    options: [
      "Increasing processing time",
      "Storing frequently accessed data for quick retrieval",
      "Using more memory always",
      "Slowing down applications"
    ],
    correctAnswer: "B"
  },
  {
    id: 117,
    question: "Load balancing helps in:",
    options: [
      "Reducing server capacity",
      "Distributing work across multiple servers",
      "Centralizing all processing",
      "Slowing down responses"
    ],
    correctAnswer: "B"
  },
  {
    id: 118,
    question: "Software localization involves:",
    options: [
      "Code optimization only",
      "Adapting software for different languages and regions",
      "Performance testing only",
      "Security testing only"
    ],
    correctAnswer: "B"
  },
  {
    id: 119,
    question: "Internationalization prepares software for:",
    options: [
      "Local use only",
      "Multiple languages and regions",
      "Single language only",
      "Specific hardware only"
    ],
    correctAnswer: "B"
  },
  {
    id: 120,
    question: "Software licensing models include:",
    options: [
      "Only commercial licenses",
      "Commercial, open source, and various other models",
      "Only free software",
      "Only proprietary software"
    ],
    correctAnswer: "B"
  },
  {
    id: 121,
    question: "Software piracy refers to:",
    options: [
      "Legal software use",
      "Unauthorized copying and distribution of software",
      "Software development",
      "Software testing"
    ],
    correctAnswer: "B"
  },
  {
    id: 122,
    question: "Digital rights management (DRM) is used to:",
    options: [
      "Improve performance",
      "Control access to copyrighted digital content",
      "Speed up software",
      "Reduce file sizes"
    ],
    correctAnswer: "B"
  },
  {
    id: 123,
    question: "Software patents protect:",
    options: [
      "Hardware only",
      "Inventive software algorithms and methods",
      "All software code",
      "Only open source software"
    ],
    correctAnswer: "B"
  },
  {
    id: 124,
    question: "Intellectual property in software includes:",
    options: [
      "Only source code",
      "Code, designs, algorithms, and documentation",
      "Only documentation",
      "Only user interfaces"
    ],
    correctAnswer: "B"
  },
  {
    id: 125,
    question: "Software maintenance planning should consider:",
    options: [
      "Only immediate needs",
      "Long-term evolution and changing requirements",
      "Only current technology",
      "Only current team"
    ],
    correctAnswer: "B"
  },
  {
    id: 126,
    question: "Legacy system migration involves:",
    options: [
      "Keeping everything unchanged",
      "Moving from old to new systems gradually",
      "Immediate replacement only",
      "Only hardware changes"
    ],
    correctAnswer: "B"
  },
  {
    id: 127,
    question: "Software reengineering aims to:",
    options: [
      "Create completely new software",
      "Improve existing software structure and functionality",
      "Only fix bugs",
      "Only update documentation"
    ],
    correctAnswer: "B"
  },
  {
    id: 128,
    question: "Change management in software projects involves:",
    options: [
      "Resisting all changes",
      "Controlling and managing changes systematically",
      "Accepting all changes",
      "Ignoring change requests"
    ],
    correctAnswer: "B"
  },
  {
    id: 129,
    question: "Software retirement occurs when:",
    options: [
      "Software is brand new",
      "Software is no longer viable or needed",
      "Software is performing well",
      "Software is being enhanced"
    ],
    correctAnswer: "B"
  },
  {
    id: 130,
    question: "Data migration involves:",
    options: [
      "Deleting all data",
      "Moving data from one system to another",
      "Creating new data only",
      "Backing up data only"
    ],
    correctAnswer: "B"
  },
  {
    id: 131,
    question: "Software evolution is driven by:",
    options: [
      "Technology changes only",
      "Changing user needs, technology, and business requirements",
      "Developer preferences only",
      "Hardware limitations only"
    ],
    correctAnswer: "B"
  },
  {
    id: 132,
    question: "Evolutionary development involves:",
    options: [
      "Single delivery only",
      "Incremental development with user feedback",
      "Complete system at once",
      "No user involvement"
    ],
    correctAnswer: "B"
  },
  {
    id: 133,
    question: "Software product line engineering focuses on:",
    options: [
      "Single products only",
      "Family of related software products",
      "Hardware products only",
      "Documentation only"
    ],
    correctAnswer: "B"
  },
  {
    id: 134,
    question: "Component-based software engineering emphasizes:",
    options: [
      "Writing everything from scratch",
      "Reusing existing software components",
      "Single monolithic applications",
      "Hardware components only"
    ],
    correctAnswer: "B"
  },
  {
    id: 135,
    question: "Service-oriented architecture (SOA) organizes software as:",
    options: [
      "Single large application",
      "Collection of interacting services",
      "Client-server only",
      "Desktop applications only"
    ],
    correctAnswer: "B"
  },
  {
    id: 136,
    question: "Software as a Service (SaaS) delivers:",
    options: [
      "Software installation packages",
      "Software applications over the internet",
      "Hardware components",
      "Development tools only"
    ],
    correctAnswer: "B"
  },
  {
    id: 137,
    question: "Platform as a Service (PaaS) provides:",
    options: [
      "Only hardware",
      "Development and deployment platform",
      "Only software applications",
      "Only network infrastructure"
    ],
    correctAnswer: "B"
  },
  {
    id: 138,
    question: "Infrastructure as a Service (IaaS) offers:",
    options: [
      "Software applications only",
      "Virtualized computing resources",
      "Development tools only",
      "Database services only"
    ],
    correctAnswer: "B"
  },
  {
    id: 139,
    question: "Agile testing emphasizes:",
    options: [
      "Testing at the end only",
      "Continuous testing throughout development",
      "No documentation",
      "Manual testing only"
    ],
    correctAnswer: "B"
  },
  {
    id: 140,
    question: "Behavior-driven development (BDD) focuses on:",
    options: [
      "Code implementation only",
      "Software behavior from user perspective",
      "Database design only",
      "Network protocols only"
    ],
    correctAnswer: "B"
  },
  {
    id: 141,
    question: "Acceptance testing validates:",
    options: [
      "Code quality only",
      "System meets business requirements",
      "Performance only",
      "Security only"
    ],
    correctAnswer: "B"
  },
  {
    id: 142,
    question: "Usability testing evaluates:",
    options: [
      "Code efficiency only",
      "User experience and ease of use",
      "Database performance only",
      "Network speed only"
    ],
    correctAnswer: "B"
  },
  {
    id: 143,
    question: "A/B testing compares:",
    options: [
      "Different programming languages",
      "Different versions to determine which performs better",
      "Different databases only",
      "Different hardware only"
    ],
    correctAnswer: "B"
  },
  {
    id: 144,
    question: "Smoke testing is:",
    options: [
      "Testing under high temperature",
      "Basic testing to verify major functions work",
      "Performance testing only",
      "Security testing only"
    ],
    correctAnswer: "B"
  },
  {
    id: 145,
    question: "Sanity testing checks:",
    options: [
      "Complete system functionality",
      "Specific functionality after minor changes",
      "User interface only",
      "Database only"
    ],
    correctAnswer: "B"
  },
  {
    id: 146,
    question: "Monkey testing involves:",
    options: [
      "Structured test cases only",
      "Random inputs to test system stability",
      "User interface testing only",
      "Documentation testing only"
    ],
    correctAnswer: "B"
  },
  {
    id: 147,
    question: "Exploratory testing is characterized by:",
    options: [
      "Rigid test scripts only",
      "Simultaneous learning, test design, and execution",
      "Automated testing only",
      "No documentation"
    ],
    correctAnswer: "B"
  },
  {
    id: 148,
    question: "Risk-based testing prioritizes:",
    options: [
      "All features equally",
      "Testing based on risk assessment",
      "New features only",
      "User interface only"
    ],
    correctAnswer: "B"
  },
  {
    id: 149,
    question: "Mutation testing evaluates:",
    options: [
      "System performance",
      "Quality of test cases by introducing code changes",
      "User interface only",
      "Database performance only"
    ],
    correctAnswer: "B"
  },
  {
    id: 150,
    question: "Property-based testing uses:",
    options: [
      "Specific test cases only",
      "General properties that should hold for all inputs",
      "User interface testing only",
      "Performance metrics only"
    ],
    correctAnswer: "B"
  },
  {
    id: 151,
    question: "Fuzz testing involves:",
    options: [
      "Manual testing only",
      "Providing invalid or random inputs",
      "User interface testing only",
      "Documentation review only"
    ],
    correctAnswer: "B"
  },
  {
    id: 152,
    question: "Contract testing verifies:",
    options: [
      "Legal contracts only",
      "Interactions between service consumers and providers",
      "User interfaces only",
      "Database schemas only"
    ],
    correctAnswer: "B"
  },
  {
    id: 153,
    question: "Chaos engineering involves:",
    options: [
      "Creating chaos in teams",
      "Deliberately introducing failures to test system resilience",
      "Random development",
      "Unstructured testing only"
    ],
    correctAnswer: "B"
  },
  {
    id: 154,
    question: "Site reliability engineering (SRE) focuses on:",
    options: [
      "Development speed only",
      "System reliability and operational concerns",
      "User interface design only",
      "Marketing strategies only"
    ],
    correctAnswer: "B"
  },
  {
    id: 155,
    question: "Error budgets in SRE represent:",
    options: [
      "Financial budgets only",
      "Acceptable amount of unreliability",
      "Development time only",
      "Team size limits only"
    ],
    correctAnswer: "B"
  },
  {
    id: 156,
    question: "Observability in software systems includes:",
    options: [
      "Code comments only",
      "Logging, monitoring, and tracing",
      "User documentation only",
      "Version control only"
    ],
    correctAnswer: "B"
  },
  {
    id: 157,
    question: "Technical debt management involves:",
    options: [
      "Ignoring code quality issues",
      "Balancing short-term delivery with long-term maintainability",
      "Only adding new features",
      "Only fixing critical bugs"
    ],
    correctAnswer: "B"
  },
  {
    id: 158,
    question: "Code coverage metrics measure:",
    options: [
      "Code quality only",
      "Percentage of code executed by tests",
      "Development speed only",
      "Team productivity only"
    ],
    correctAnswer: "B"
  },
  {
    id: 159,
    question: "Static code analysis examines:",
    options: [
      "Running code only",
      "Source code without executing it",
      "User behavior only",
      "Network traffic only"
    ],
    correctAnswer: "B"
  },
  {
    id: 160,
    question: "Dynamic code analysis examines:",
    options: [
      "Source code only",
      "Code behavior during execution",
      "Documentation only",
      "Version history only"
    ],
    correctAnswer: "B"
  },
  {
    id: 161,
    question: "Code smells indicate:",
    options: [
      "Good design practices",
      "Potential design or implementation problems",
      "Fast execution",
      "Good documentation"
    ],
    correctAnswer: "B"
  },
  {
    id: 162,
    question: "Cyclomatic complexity measures:",
    options: [
      "Code length only",
      "Number of linearly independent paths through code",
      "Variable names only",
      "Comment density only"
    ],
    correctAnswer: "B"
  },
  {
    id: 163,
    question: "Software architectural patterns provide:",
    options: [
      "Specific implementations only",
      "Proven solutions for organizing system structure",
      "User interface designs only",
      "Database schemas only"
    ],
    correctAnswer: "B"
  },
  {
    id: 164,
    question: "Layered architecture organizes code into:",
    options: [
      "Random modules",
      "Hierarchical layers with specific responsibilities",
      "Single large file",
      "Database tables only"
    ],
    correctAnswer: "B"
  },
  {
    id: 165,
    question: "Event-driven architecture is based on:",
    options: [
      "Sequential processing only",
      "Producing and consuming events",
      "Batch processing only",
      "Static data only"
    ],
    correctAnswer: "B"
  },
  {
    id: 166,
    question: "Hexagonal architecture aims to:",
    options: [
      "Use six-sided shapes only",
      "Isolate core business logic from external concerns",
      "Create complex dependencies",
      "Reduce system performance"
    ],
    correctAnswer: "B"
  },
  {
    id: 167,
    question: "SOLID principles in OOP include:",
    options: [
      "Only Single Responsibility",
      "Five principles for better object-oriented design",
      "Only Open/Closed principle",
      "Only Dependency Inversion"
    ],
    correctAnswer: "B"
  },
  {
    id: 168,
    question: "Dependency injection helps with:",
    options: [
      "Creating tight coupling",
      "Managing object dependencies and improving testability",
      "Slowing down execution",
      "Increasing complexity only"
    ],
    correctAnswer: "B"
  },
  {
    id: 169,
    question: "Inversion of control means:",
    options: [
      "Traditional control flow",
      "Framework controls object creation and flow",
      "No control at all",
      "Manual control only"
    ],
    correctAnswer: "B"
  },
  {
    id: 170,
    question: "Domain-driven design focuses on:",
    options: [
      "Technical implementation only",
      "Business domain and expert knowledge",
      "User interface only",
      "Database design only"
    ],
    correctAnswer: "B"
  },
  {
    id: 171,
    question: "Bounded contexts in DDD define:",
    options: [
      "Technical boundaries only",
      "Logical boundaries where domain models apply",
      "Physical network boundaries",
      "Team organization only"
    ],
    correctAnswer: "B"
  },
  {
    id: 172,
    question: "Event sourcing stores:",
    options: [
      "Only current state",
      "Sequence of events that led to current state",
      "Only user interfaces",
      "Only configuration data"
    ],
    correctAnswer: "B"
  },
  {
    id: 173,
    question: "CQRS separates:",
    options: [
      "Frontend and backend",
      "Command and query responsibilities",
      "Development and testing",
      "Database and application"
    ],
    correctAnswer: "B"
  },
  {
    id: 174,
    question: "Reactive programming deals with:",
    options: [
      "Static data only",
      "Asynchronous data streams and events",
      "Sequential processing only",
      "File operations only"
    ],
    correctAnswer: "B"
  },
  {
    id: 175,
    question: "Functional programming emphasizes:",
    options: [
      "Mutable state and side effects",
      "Immutability and pure functions",
      "Object-oriented concepts only",
      "Database operations only"
    ],
    correctAnswer: "B"
  },
  {
    id: 176,
    question: "Immutability in programming means:",
    options: [
      "Objects can be changed freely",
      "Objects cannot be modified after creation",
      "Variables have no values",
      "Functions cannot be called"
    ],
    correctAnswer: "B"
  },
  {
    id: 177,
    question: "Pure functions are characterized by:",
    options: [
      "Having side effects",
      "No side effects and deterministic output",
      "Modifying global state",
      "Depending on external factors"
    ],
    correctAnswer: "B"
  },
  {
    id: 178,
    question: "Lambda expressions provide:",
    options: [
      "Object-oriented features only",
      "Concise way to represent anonymous functions",
      "Database queries only",
      "User interface components only"
    ],
    correctAnswer: "B"
  },
  {
    id: 179,
    question: "Higher-order functions can:",
    options: [
      "Only perform calculations",
      "Take functions as parameters or return functions",
      "Only access databases",
      "Only create objects"
    ],
    correctAnswer: "B"
  },
  {
    id: 180,
    question: "Currying transforms:",
    options: [
      "Objects into arrays",
      "Multi-parameter function into series of single-parameter functions",
      "Strings into numbers",
      "Files into databases"
    ],
    correctAnswer: "B"
  },
  {
    id: 181,
    question: "Monads in functional programming help with:",
    options: [
      "Object creation only",
      "Handling computations in context",
      "Database connections only",
      "User interface design only"
    ],
    correctAnswer: "B"
  },
  {
    id: 182,
    question: "Lazy evaluation means:",
    options: [
      "Slow execution always",
      "Expressions evaluated only when needed",
      "No evaluation at all",
      "Immediate evaluation always"
    ],
    correctAnswer: "B"
  },
  {
    id: 183,
    question: "Tail recursion optimization:",
    options: [
      "Makes recursion slower",
      "Converts recursion to iteration for efficiency",
      "Removes all functions",
      "Only works with loops"
    ],
    correctAnswer: "B"
  },
  {
    id: 184,
    question: "Pattern matching allows:",
    options: [
      "String operations only",
      "Checking values against patterns and extracting data",
      "Database queries only",
      "Network operations only"
    ],
    correctAnswer: "B"
  },
  {
    id: 185,
    question: "Algebraic data types combine:",
    options: [
      "Only primitive types",
      "Types using sum and product constructions",
      "Only object types",
      "Only array types"
    ],
    correctAnswer: "B"
  },
  {
    id: 186,
    question: "Type inference automatically:",
    options: [
      "Creates objects",
      "Determines types without explicit declarations",
      "Executes functions",
      "Manages memory"
    ],
    correctAnswer: "B"
  },
  {
    id: 187,
    question: "Parametric polymorphism allows:",
    options: [
      "Single type operations only",
      "Functions to work with different types generically",
      "Object creation only",
      "Database operations only"
    ],
    correctAnswer: "B"
  },
  {
    id: 188,
    question: "Ad hoc polymorphism is achieved through:",
    options: [
      "Generic types only",
      "Function overloading and type classes",
      "Object inheritance only",
      "Database procedures only"
    ],
    correctAnswer: "B"
  },
  {
    id: 189,
    question: "Type classes in functional programming provide:",
    options: [
      "Object-oriented classes",
      "Interface for types with specific operations",
      "Database schemas",
      "User interface components"
    ],
    correctAnswer: "B"
  },
  {
    id: 190,
    question: "Functors in category theory represent:",
    options: [
      "Database operations",
      "Mappings that preserve structure",
      "User interface elements",
      "Network protocols"
    ],
    correctAnswer: "B"
  },
  {
    id: 191,
    question: "Applicative functors extend:",
    options: [
      "Database connections",
      "Functors with function application in context",
      "Object inheritance",
      "Network protocols"
    ],
    correctAnswer: "B"
  },
  {
    id: 192,
    question: "Software composition involves:",
    options: [
      "Breaking down systems only",
      "Combining smaller components into larger systems",
      "Database design only",
      "User interface creation only"
    ],
    correctAnswer: "B"
  },
  {
    id: 193,
    question: "Pipeline pattern organizes:",
    options: [
      "Database queries",
      "Data processing through series of stages",
      "User interfaces",
      "Network connections"
    ],
    correctAnswer: "B"
  },
  {
    id: 194,
    question: "Producer-consumer pattern involves:",
    options: [
      "Single threaded processing",
      "Separate threads for producing and consuming data",
      "Database operations only",
      "User interface events only"
    ],
    correctAnswer: "B"
  },
  {
    id: 195,
    question: "Observer pattern notifies:",
    options: [
      "Only one object",
      "Multiple objects about state changes",
      "Databases only",
      "Networks only"
    ],
    correctAnswer: "B"
  },
  {
    id: 196,
    question: "Publish-subscribe pattern decouples:",
    options: [
      "Database and application",
      "Message producers and consumers",
      "Frontend and backend only",
      "Development and testing"
    ],
    correctAnswer: "B"
  },
  {
    id: 197,
    question: "Command pattern encapsulates:",
    options: [
      "Data only",
      "Requests as objects",
      "User interfaces only",
      "Database schemas only"
    ],
    correctAnswer: "B"
  },
  {
    id: 198,
    question: "Strategy pattern allows:",
    options: [
      "Single algorithm only",
      "Selecting algorithms at runtime",
      "Database access only",
      "User interface design only"
    ],
    correctAnswer: "B"
  },
  {
    id: 199,
    question: "Decorator pattern adds:",
    options: [
      "Database functionality",
      "New functionality to objects dynamically",
      "User interfaces only",
      "Network protocols only"
    ],
    correctAnswer: "B"
  },
  {
    id: 200,
    question: "Adapter pattern allows:",
    options: [
      "Creating new interfaces",
      "Incompatible interfaces to work together",
      "Database connections only",
      "Network optimization only"
    ],
    correctAnswer: "B"
  }
];