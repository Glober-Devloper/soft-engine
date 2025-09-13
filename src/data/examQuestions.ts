export interface ExamQuestion {
  id: number;
  unit: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export const examQuestions: ExamQuestion[] = [
  // Unit 1 Questions
  {
    id: 1,
    unit: 1,
    question: "What is the primary goal of Software Engineering?",
    options: [
      "To write code quickly",
      "To create reliable, efficient, and maintainable software systems",
      "To use the latest technologies",
      "To minimize development time"
    ],
    correctAnswer: "B",
    explanation: "Software Engineering aims to create reliable, efficient, and maintainable software systems using systematic and disciplined approaches, not just to write code quickly."
  },
  {
    id: 2,
    unit: 1,
    question: "Which characteristic distinguishes software from hardware?",
    options: [
      "Software can wear out over time",
      "Software is tangible and can be touched",
      "Software doesn't deteriorate physically but can become obsolete",
      "Software is always cheaper to develop"
    ],
    correctAnswer: "C",
    explanation: "Unlike hardware that can physically wear out, software doesn't deteriorate physically but can become obsolete due to changing requirements or environmental conditions."
  },
  {
    id: 3,
    unit: 1,
    question: "The Software Crisis of the 1960s-70s was characterized by:",
    options: [
      "Projects completed ahead of schedule",
      "Projects running over budget and schedule with poor quality",
      "Too many successful software products in the market",
      "Lack of demand for software systems"
    ],
    correctAnswer: "B",
    explanation: "The Software Crisis was characterized by projects running over budget and schedule, poor quality software, and difficulty in maintaining existing systems, leading to the development of software engineering as a discipline."
  },
  {
    id: 4,
    unit: 1,
    question: "In the Waterfall model, what happens after the Requirements phase?",
    options: [
      "Implementation begins immediately",
      "Testing phase starts",
      "System Design phase begins",
      "Deployment occurs"
    ],
    correctAnswer: "C",
    explanation: "In the Waterfall model, after Requirements Analysis comes System Design, then Implementation, Integration & Testing, Deployment, and finally Maintenance in that linear sequence."
  },
  {
    id: 5,
    unit: 1,
    question: "Which SDLC model is best suited for projects with unclear or changing requirements?",
    options: [
      "Waterfall Model",
      "Agile Model",
      "Classical Waterfall",
      "All models are equally suitable"
    ],
    correctAnswer: "B",
    explanation: "Agile Model is best for projects with unclear or changing requirements as it emphasizes iterative development, customer collaboration, and responding to change."
  },
  
  // Unit 2 Questions
  {
    id: 6,
    unit: 2,
    question: "What is the primary purpose of an SRS document?",
    options: [
      "To provide implementation details",
      "To serve as a contract between client and developers defining system requirements",
      "To describe testing procedures",
      "To document code structure"
    ],
    correctAnswer: "B",
    explanation: "The SRS (Software Requirements Specification) document serves as a contract between the client and development team, comprehensively defining what the system should do."
  },
  {
    id: 7,
    unit: 2,
    question: "Which is NOT a characteristic of a good SRS?",
    options: [
      "Unambiguous",
      "Complete",
      "Implementation-dependent",
      "Verifiable"
    ],
    correctAnswer: "C",
    explanation: "A good SRS should be implementation-independent, focusing on WHAT the system should do, not HOW it should be implemented. It should be unambiguous, complete, and verifiable."
  },
  {
    id: 8,
    unit: 2,
    question: "In a Data Flow Diagram, what does a circle or bubble represent?",
    options: [
      "Data Store",
      "External Entity",
      "Process",
      "Data Flow"
    ],
    correctAnswer: "C",
    explanation: "In DFD notation, a circle or bubble represents a Process - a transformation that converts input data flows into output data flows."
  },
  {
    id: 9,
    unit: 2,
    question: "Which requirements elicitation technique involves watching users in their work environment?",
    options: [
      "Interviews",
      "Surveys",
      "Observation",
      "Brainstorming"
    ],
    correctAnswer: "C",
    explanation: "Observation technique involves watching users perform their tasks in their actual work environment to understand their needs and work patterns."
  },
  {
    id: 10,
    unit: 2,
    question: "What type of feasibility study assesses whether users will accept the new system?",
    options: [
      "Technical Feasibility",
      "Economic Feasibility",
      "Operational Feasibility",
      "Schedule Feasibility"
    ],
    correctAnswer: "C",
    explanation: "Operational Feasibility assesses whether the proposed system will be acceptable to users and will be used effectively in the operational environment."
  },

  // Unit 3 Questions
  {
    id: 11,
    unit: 3,
    question: "High cohesion in a module means:",
    options: [
      "The module has many connections to other modules",
      "Elements within the module are closely related and focused on a single task",
      "The module is large and complex",
      "The module depends on many external modules"
    ],
    correctAnswer: "B",
    explanation: "High cohesion means elements within a module are closely related and focused on performing a single, well-defined task, which improves maintainability and readability."
  },
  {
    id: 12,
    unit: 3,
    question: "Which type of coupling is considered the WORST (highest coupling)?",
    options: [
      "Data coupling",
      "Stamp coupling",
      "Content coupling",
      "Control coupling"
    ],
    correctAnswer: "C",
    explanation: "Content coupling is the worst type where one module directly modifies or relies on the internal workings of another module, creating tight dependency."
  },
  {
    id: 13,
    unit: 3,
    question: "In Object-Oriented Design, what does encapsulation provide?",
    options: [
      "Code reuse through inheritance",
      "Multiple forms of the same interface",
      "Data hiding and protection of internal implementation",
      "Dynamic method binding"
    ],
    correctAnswer: "C",
    explanation: "Encapsulation provides data hiding and protection of internal implementation details by bundling data and methods together and controlling access through defined interfaces."
  },
  {
    id: 14,
    unit: 3,
    question: "Function-oriented design primarily focuses on:",
    options: [
      "Objects and classes",
      "Data structures and algorithms",
      "System functions and data transformations",
      "User interface design"
    ],
    correctAnswer: "C",
    explanation: "Function-oriented design focuses on decomposing the system into functional modules that perform specific transformations on data, emphasizing the flow and transformation of data."
  },
  {
    id: 15,
    unit: 3,
    question: "The UI design process typically starts with:",
    options: [
      "Visual design and aesthetics",
      "User research to understand user needs",
      "Coding the interface",
      "Testing the final interface"
    ],
    correctAnswer: "B",
    explanation: "The UI design process starts with user research to understand user needs, behaviors, and requirements, which forms the foundation for all subsequent design decisions."
  },

  // Unit 4 Questions
  {
    id: 16,
    unit: 4,
    question: "What is the primary benefit of following coding standards?",
    options: [
      "Faster code execution",
      "Reduced memory usage",
      "Improved code readability and maintainability",
      "Better security"
    ],
    correctAnswer: "C",
    explanation: "The primary benefit of coding standards is improved code readability and maintainability, which enables better collaboration and reduces development and maintenance costs."
  },
  {
    id: 17,
    unit: 4,
    question: "Unit testing is typically performed by:",
    options: [
      "End users",
      "System administrators",
      "Developers",
      "Project managers"
    ],
    correctAnswer: "C",
    explanation: "Unit testing is typically performed by developers who test individual components or modules in isolation to verify they work as designed."
  },
  {
    id: 18,
    unit: 4,
    question: "Black box testing focuses on:",
    options: [
      "Internal code structure",
      "Code coverage metrics",
      "Input-output behavior without knowing internal implementation",
      "Memory usage optimization"
    ],
    correctAnswer: "C",
    explanation: "Black box testing examines the functionality of software by focusing on inputs and expected outputs without knowledge of the internal structure or implementation."
  },
  {
    id: 19,
    unit: 4,
    question: "Which white box testing technique ensures all program statements are executed at least once?",
    options: [
      "Branch coverage",
      "Statement coverage",
      "Condition coverage",
      "Path coverage"
    ],
    correctAnswer: "B",
    explanation: "Statement coverage is a white box testing technique that ensures every statement in the program is executed at least once during testing."
  },
  {
    id: 20,
    unit: 4,
    question: "System testing is performed to:",
    options: [
      "Test individual modules",
      "Verify the complete integrated system meets requirements",
      "Test only the user interface",
      "Check coding standards"
    ],
    correctAnswer: "B",
    explanation: "System testing evaluates the complete integrated system to verify that it meets specified requirements and functions correctly as a whole."
  },

  // Unit 5 Questions
  {
    id: 21,
    unit: 5,
    question: "Which type of maintenance fixes bugs discovered after software delivery?",
    options: [
      "Adaptive maintenance",
      "Perfective maintenance",
      "Corrective maintenance",
      "Preventive maintenance"
    ],
    correctAnswer: "C",
    explanation: "Corrective maintenance involves fixing bugs and defects discovered after software delivery to restore proper system functionality."
  },
  {
    id: 22,
    unit: 5,
    question: "Updating software to comply with new government regulations is an example of:",
    options: [
      "Corrective maintenance",
      "Adaptive maintenance",
      "Perfective maintenance",
      "Preventive maintenance"
    ],
    correctAnswer: "B",
    explanation: "Adaptive maintenance involves modifying software to keep it usable in a changed environment, including compliance with new regulations or standards."
  },
  {
    id: 23,
    unit: 5,
    question: "Software maintenance typically accounts for what percentage of the total software lifecycle cost?",
    options: [
      "20-30%",
      "40-50%",
      "60-80%",
      "90-95%"
    ],
    correctAnswer: "C",
    explanation: "Software maintenance typically accounts for 60-80% of the total software lifecycle costs, making it a major component of software economics."
  },
  {
    id: 24,
    unit: 5,
    question: "Reverse engineering is primarily used to:",
    options: [
      "Create new software from scratch",
      "Understand existing software design and architecture",
      "Improve software performance",
      "Test software functionality"
    ],
    correctAnswer: "B",
    explanation: "Reverse engineering is used to analyze existing software to understand its design, architecture, and functionality, especially when source code or documentation is unavailable."
  },
  {
    id: 25,
    unit: 5,
    question: "Which maintenance process model provides the fastest fix but may compromise software quality?",
    options: [
      "Iterative Enhancement Model",
      "Quick Fix Model",
      "Full Reuse Model",
      "Boehm's Model"
    ],
    correctAnswer: "B",
    explanation: "The Quick Fix Model provides immediate fixes for urgent problems but involves minimal analysis and testing, which can degrade software quality over time."
  },

  // Additional Unit 1 Questions
  {
    id: 26,
    unit: 1,
    question: "Which quality attribute refers to how easy it is to modify software?",
    options: [
      "Reliability",
      "Efficiency",
      "Maintainability",
      "Usability"
    ],
    correctAnswer: "C",
    explanation: "Maintainability is the quality attribute that refers to how easily software can be modified, repaired, or enhanced."
  },
  {
    id: 27,
    unit: 1,
    question: "The Spiral model is particularly useful for:",
    options: [
      "Small, simple projects",
      "Projects with well-defined requirements",
      "Large, complex, and risky projects",
      "Projects with tight deadlines"
    ],
    correctAnswer: "C",
    explanation: "The Spiral model combines iterative development with systematic risk management, making it particularly suitable for large, complex, and risky projects."
  },
  {
    id: 28,
    unit: 1,
    question: "In Function Point analysis, what is being measured?",
    options: [
      "Lines of code",
      "System functionality from user perspective",
      "Number of classes",
      "Execution time"
    ],
    correctAnswer: "B",
    explanation: "Function Point analysis measures the functionality delivered by the system from the user's perspective, independent of the technology used."
  },

  // Additional Unit 2 Questions
  {
    id: 29,
    unit: 2,
    question: "In an Entity Relationship Diagram, relationships are typically represented by:",
    options: [
      "Rectangles",
      "Circles",
      "Diamonds",
      "Triangles"
    ],
    correctAnswer: "C",
    explanation: "In ERD notation, relationships between entities are represented by diamond shapes, which show how entities are connected."
  },
  {
    id: 30,
    unit: 2,
    question: "Which technique divides input data into valid and invalid partitions for testing?",
    options: [
      "Boundary value analysis",
      "Equivalence partitioning",
      "Decision table testing",
      "State transition testing"
    ],
    correctAnswer: "B",
    explanation: "Equivalence partitioning is a black box testing technique that divides input data into groups (partitions) of equivalent data from which test cases can be derived."
  },

  // Additional Unit 3 Questions
  {
    id: 31,
    unit: 3,
    question: "Sequential cohesion occurs when:",
    options: [
      "Elements perform similar functions",
      "Output of one element is input to the next",
      "Elements are executed at the same time",
      "Elements work on the same data structure"
    ],
    correctAnswer: "B",
    explanation: "Sequential cohesion occurs when the output of one element serves as input to the next element, forming a sequence of processing steps."
  },
  {
    id: 32,
    unit: 3,
    question: "Top-down design approach starts with:",
    options: [
      "Detailed implementation",
      "Individual components",
      "High-level system view",
      "Database design"
    ],
    correctAnswer: "C",
    explanation: "Top-down design starts with a high-level view of the entire system and then decomposes it into smaller, more detailed subsystems and components."
  },

  // Additional Unit 4 Questions
  {
    id: 33,
    unit: 4,
    question: "Which testing approach tests all possible execution paths?",
    options: [
      "Statement coverage",
      "Branch coverage",
      "Path coverage",
      "Condition coverage"
    ],
    correctAnswer: "C",
    explanation: "Path coverage is a white box testing technique that ensures all possible execution paths through the program are tested at least once."
  },
  {
    id: 34,
    unit: 4,
    question: "Debugging typically involves:",
    options: [
      "Writing new code",
      "Finding, analyzing, and fixing defects",
      "Designing system architecture",
      "Documenting requirements"
    ],
    correctAnswer: "B",
    explanation: "Debugging is the systematic process of finding, analyzing, and fixing bugs or defects in software."
  },

  // Additional Unit 5 Questions
  {
    id: 35,
    unit: 5,
    question: "Adding new features to improve user experience is an example of:",
    options: [
      "Corrective maintenance",
      "Adaptive maintenance",
      "Perfective maintenance",
      "Preventive maintenance"
    ],
    correctAnswer: "C",
    explanation: "Perfective maintenance involves improving or enhancing existing functionality, including adding new features to improve user experience."
  },
  {
    id: 36,
    unit: 5,
    question: "Code refactoring to improve maintainability is an example of:",
    options: [
      "Corrective maintenance",
      "Adaptive maintenance",
      "Perfective maintenance",
      "Preventive maintenance"
    ],
    correctAnswer: "D",
    explanation: "Preventive maintenance includes activities like code refactoring that are done to prevent future problems and maintain software quality over time."
  },

  // More comprehensive questions for better coverage
  {
    id: 37,
    unit: 1,
    question: "Which model allows for feedback between phases?",
    options: [
      "Classical Waterfall Model",
      "Iterative Waterfall Model",
      "Both allow feedback",
      "Neither allows feedback"
    ],
    correctAnswer: "B",
    explanation: "The Iterative Waterfall Model allows for feedback between phases, while the Classical Waterfall Model follows a strict linear sequence without feedback."
  },
  {
    id: 38,
    unit: 2,
    question: "What is the main purpose of requirements validation?",
    options: [
      "To write code",
      "To ensure requirements are correct and acceptable to stakeholders",
      "To design the system",
      "To test the system"
    ],
    correctAnswer: "B",
    explanation: "Requirements validation ensures that the documented requirements are correct, complete, and acceptable to stakeholders before proceeding with design and development."
  },
  {
    id: 39,
    unit: 3,
    question: "Data coupling is characterized by:",
    options: [
      "Modules sharing global variables",
      "Modules passing simple data parameters",
      "One module controlling another's logic",
      "Modules sharing complex data structures"
    ],
    correctAnswer: "B",
    explanation: "Data coupling, the loosest form of coupling, occurs when modules communicate by passing simple data parameters through their interfaces."
  },
  {
    id: 40,
    unit: 4,
    question: "Integration testing focuses on:",
    options: [
      "Individual modules",
      "Complete system",
      "Interfaces between modules",
      "User acceptance"
    ],
    correctAnswer: "C",
    explanation: "Integration testing focuses on testing the interfaces and interactions between integrated modules to ensure they work together correctly."
  }
];