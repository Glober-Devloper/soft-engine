export interface Example {
  title: string;
  description: string;
  code?: string;
}

export interface Topic {
  title: string;
  content: string;
  examples?: Example[];
  keyPoints?: string[];
}

export interface Unit {
  id: number;
  title: string;
  duration: string;
  description: string;
  topics: Topic[];
}

export const unitsData: Unit[] = [
  {
    id: 1,
    title: "Unit I: Software Engineering Concepts",
    duration: "16 Hours",
    description: "Foundational concepts of software engineering including software characteristics, crisis, processes, and quality attributes along with various software development lifecycle models.",
    topics: [
      {
        title: "Introduction to Software Engineering",
        content: "Software Engineering is a systematic approach to designing, developing, and maintaining software systems. It combines engineering principles with software development to create reliable, efficient, and maintainable software products. Unlike traditional programming, software engineering focuses on the entire lifecycle of software development, from initial conception to final deployment and maintenance.",
        keyPoints: [
          "Systematic and disciplined approach to software development",
          "Applies engineering principles to software construction",
          "Focuses on large-scale software systems",
          "Emphasizes quality, reliability, and maintainability",
          "Involves team collaboration and project management"
        ],
        examples: [
          {
            title: "Traditional Programming vs Software Engineering",
            description: "Traditional programming focuses on writing code to solve specific problems, while software engineering encompasses the entire process of creating software systems including planning, analysis, design, implementation, testing, and maintenance."
          }
        ]
      },
      {
        title: "Software Components",
        content: "Software components are modular, reusable, and replaceable parts of a software system that encapsulate functionality and provide well-defined interfaces. Components can be as simple as individual functions or as complex as entire subsystems.",
        keyPoints: [
          "Modular units with specific functionality",
          "Well-defined interfaces for interaction",
          "Reusable across different applications",
          "Encapsulation of implementation details",
          "Support for component-based development"
        ],
        examples: [
          {
            title: "Database Component Example",
            description: "A database access component that provides methods for connecting to databases, executing queries, and handling results. This component can be reused across multiple applications.",
            code: `class DatabaseComponent {
  private connection: Connection;
  
  connect(connectionString: string): boolean {
    // Implementation for database connection
    return true;
  }
  
  executeQuery(query: string): ResultSet {
    // Implementation for executing queries
    return new ResultSet();
  }
  
  closeConnection(): void {
    // Implementation for closing connection
  }
}`
          }
        ]
      },
      {
        title: "Software Characteristics",
        content: "Software has unique characteristics that distinguish it from other engineering products. Understanding these characteristics is crucial for effective software development and management.",
        keyPoints: [
          "Intangible - cannot be physically touched or measured",
          "No physical wear and tear - doesn't degrade over time like hardware",
          "Custom built rather than assembled from components",
          "Expensive to develop but cheap to reproduce",
          "Complex and requires skilled professionals",
          "Logical rather than physical product"
        ],
        examples: [
          {
            title: "Software vs Hardware Characteristics",
            description: "Unlike hardware that can wear out over time, software doesn't deteriorate physically. However, it can become obsolete or require updates due to changing requirements or environmental conditions."
          }
        ]
      },
      {
        title: "Software Crisis",
        content: "The software crisis refers to the difficulties encountered in developing software systems in the 1960s and 1970s. It highlighted the challenges of creating large, complex software systems within time and budget constraints while maintaining quality.",
        keyPoints: [
          "Projects running over budget and schedule",
          "Software products with poor quality and reliability",
          "Difficulty in maintaining existing software",
          "Inadequate documentation and user manuals",
          "Software that doesn't meet user requirements",
          "Led to the development of software engineering discipline"
        ],
        examples: [
          {
            title: "Historical Examples",
            description: "The IBM System/360 operating system (OS/360) project in the 1960s exemplified the software crisis with massive cost overruns, delays, and quality issues, leading to Frederick Brooks' famous book 'The Mythical Man-Month'."
          }
        ]
      },
      {
        title: "Software Development Process Models",
        content: "Software development process models provide structured approaches to software development. Each model defines the phases, activities, and deliverables involved in creating software systems.",
        keyPoints: [
          "Provide systematic approach to software development",
          "Define phases, activities, and deliverables",
          "Help manage complexity and risks",
          "Enable better project planning and control",
          "Different models suit different project types"
        ]
      },
      {
        title: "Classical Waterfall Model",
        content: "The Waterfall model is a linear sequential design process where progress flows steadily downwards through phases like a waterfall. Each phase must be completed before the next phase begins.",
        keyPoints: [
          "Linear and sequential approach",
          "Each phase completed before next begins",
          "Extensive documentation at each phase",
          "Easy to understand and manage",
          "Suitable for projects with stable requirements"
        ],
        examples: [
          {
            title: "Waterfall Phases",
            description: "1. Requirements Analysis → 2. System Design → 3. Implementation → 4. Integration & Testing → 5. Deployment → 6. Maintenance"
          }
        ]
      },
      {
        title: "Iterative Waterfall Model",
        content: "An enhancement of the classical waterfall model that allows for feedback between phases. It provides flexibility to revisit and revise earlier phases based on learning from subsequent phases.",
        keyPoints: [
          "Allows feedback between phases",
          "More flexible than classical waterfall",
          "Enables correction of errors from previous phases",
          "Reduces risk through early feedback",
          "Better suited for projects with some uncertainty"
        ]
      },
      {
        title: "Prototype Model",
        content: "The prototype model involves building a working model of the system early in the development process. This prototype is used to understand requirements better and is typically discarded after serving its purpose.",
        keyPoints: [
          "Early working model of the system",
          "Helps clarify user requirements",
          "Reduces risk of requirement misunderstandings",
          "Provides early user feedback",
          "Prototype usually discarded after use"
        ],
        examples: [
          {
            title: "Types of Prototypes",
            description: "1. Throwaway Prototype - Built quickly and discarded, 2. Evolutionary Prototype - Continuously refined into final product, 3. Incremental Prototype - Built in stages"
          }
        ]
      },
      {
        title: "RAD Model (Rapid Application Development)",
        content: "RAD emphasizes rapid prototyping over lengthy design and testing cycles. It uses component-based construction, iterative development, and time-boxing to accelerate development.",
        keyPoints: [
          "Emphasizes rapid development and prototyping",
          "Component-based construction approach",
          "Time-boxed iterative development",
          "Heavy user involvement throughout development",
          "Suitable for time-critical applications"
        ]
      },
      {
        title: "Agile Development Models",
        content: "Agile methodologies emphasize iterative development, collaboration, and responding to change over following rigid plans. Popular agile methods include Scrum, XP, and Kanban.",
        keyPoints: [
          "Iterative and incremental development",
          "Close collaboration with customers",
          "Responding to change over following plans",
          "Working software over comprehensive documentation",
          "Regular delivery of working software"
        ],
        examples: [
          {
            title: "Agile Principles",
            description: "The Agile Manifesto emphasizes individuals and interactions, working software, customer collaboration, and responding to change."
          }
        ]
      },
      {
        title: "Spiral Model",
        content: "The Spiral model combines iterative development with systematic risk management. Each spiral cycle involves planning, risk analysis, engineering, and evaluation phases.",
        keyPoints: [
          "Combines iterative approach with risk management",
          "Each cycle includes planning, risk analysis, engineering, evaluation",
          "Suitable for large, complex, and risky projects",
          "Early identification and mitigation of risks",
          "Allows for multiple prototypes and iterations"
        ]
      },
      {
        title: "Software Quality Attributes",
        content: "Quality attributes define the non-functional requirements of software systems. These attributes determine how well the software performs its intended functions and meets user expectations.",
        keyPoints: [
          "Correctness - software performs as specified",
          "Reliability - consistent performance over time",
          "Efficiency - optimal use of system resources",
          "Usability - ease of use and learning",
          "Maintainability - ease of modification and repair",
          "Portability - ability to run on different platforms"
        ],
        examples: [
          {
            title: "Quality Metrics Example",
            description: "For a web application: Correctness (bugs per feature), Reliability (uptime percentage), Efficiency (response time), Usability (user satisfaction scores), Maintainability (time to fix bugs), Portability (supported browsers/devices)."
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Unit II: Requirements Analysis and Specification",
    duration: "14 Hours",
    description: "Comprehensive coverage of requirements engineering processes including elicitation, analysis, specification, and validation techniques along with modeling approaches.",
    topics: [
      {
        title: "Software Requirements Specification (SRS)",
        content: "Software Requirements Specification is a comprehensive document that describes the intended purpose, requirements, and nature of a software system. It serves as a contract between the client and the development team.",
        keyPoints: [
          "Comprehensive documentation of system requirements",
          "Serves as contract between client and developers",
          "Basis for system design and testing",
          "Includes functional and non-functional requirements",
          "Must be clear, complete, and unambiguous"
        ],
        examples: [
          {
            title: "SRS Structure Example",
            description: "1. Introduction, 2. Overall Description, 3. Specific Requirements, 4. System Features, 5. External Interface Requirements, 6. Non-functional Requirements, 7. Appendices"
          }
        ]
      },
      {
        title: "SRS Document Characteristics",
        content: "A good SRS document must possess several key characteristics to ensure it effectively communicates requirements and serves its purpose throughout the development lifecycle.",
        keyPoints: [
          "Correct - accurately reflects client needs",
          "Unambiguous - has only one interpretation",
          "Complete - covers all requirements",
          "Consistent - no contradictory requirements",
          "Ranked for importance - prioritized requirements",
          "Verifiable - requirements can be tested",
          "Modifiable - can be changed without major restructuring",
          "Traceable - requirements can be tracked through development"
        ]
      },
      {
        title: "Requirements Engineering Process",
        content: "Requirements engineering is a systematic process for defining, documenting, and maintaining requirements. It involves several interconnected activities that ensure the final system meets stakeholder needs.",
        keyPoints: [
          "Systematic approach to requirements management",
          "Involves multiple stakeholders",
          "Iterative and continuous process",
          "Critical for project success",
          "Includes elicitation, analysis, specification, validation"
        ]
      },
      {
        title: "Requirements Elicitation",
        content: "Requirements elicitation is the process of gathering requirements from stakeholders and other sources. It involves various techniques to discover what the system should do and how it should perform.",
        keyPoints: [
          "Process of discovering requirements from stakeholders",
          "Uses various elicitation techniques",
          "Involves multiple types of stakeholders",
          "Requires good communication skills",
          "Foundation for all subsequent requirements activities"
        ],
        examples: [
          {
            title: "Elicitation Techniques",
            description: "1. Interviews - Direct discussions with stakeholders, 2. Surveys - Questionnaires for large groups, 3. Observation - Watching users in their work environment, 4. Document Analysis - Reviewing existing documentation, 5. Brainstorming - Group idea generation sessions"
          }
        ]
      },
      {
        title: "Requirements Analysis",
        content: "Requirements analysis involves examining, modeling, and understanding the gathered requirements. This process helps identify conflicts, ambiguities, and gaps in the requirements.",
        keyPoints: [
          "Examination and modeling of gathered requirements",
          "Identification of conflicts and ambiguities",
          "Understanding requirement relationships",
          "Feasibility assessment",
          "Requirement prioritization"
        ],
        examples: [
          {
            title: "Analysis Techniques",
            description: "1. Requirement categorization (functional vs non-functional), 2. Conflict resolution between competing requirements, 3. Feasibility analysis (technical, economic, operational), 4. Priority assignment using techniques like MoSCoW method"
          }
        ]
      },
      {
        title: "Requirements Documentation",
        content: "Requirements documentation involves recording requirements in a clear, structured format. The primary output is the Software Requirements Specification (SRS) document.",
        keyPoints: [
          "Formal recording of analyzed requirements",
          "Creates SRS and related documents",
          "Ensures clear communication",
          "Provides baseline for development",
          "Enables requirement tracking"
        ]
      },
      {
        title: "Requirements Review and Validation",
        content: "Requirements review and validation ensure that the documented requirements are correct, complete, and acceptable to stakeholders. This process helps catch errors early in the development cycle.",
        keyPoints: [
          "Verification of requirement correctness and completeness",
          "Stakeholder acceptance confirmation",
          "Early error detection",
          "Cost-effective error prevention",
          "Quality assurance for requirements"
        ],
        examples: [
          {
            title: "Validation Techniques",
            description: "1. Requirements reviews with stakeholders, 2. Prototyping for requirement validation, 3. Test case generation from requirements, 4. Requirements traceability matrix, 5. Automated consistency checking"
          }
        ]
      },
      {
        title: "Feasibility Study",
        content: "A feasibility study assesses whether the proposed system is viable from technical, economic, and operational perspectives. It helps determine if the project should proceed.",
        keyPoints: [
          "Assessment of project viability",
          "Technical, economic, and operational analysis",
          "Risk identification and assessment",
          "Go/no-go decision support",
          "Resource requirement estimation"
        ],
        examples: [
          {
            title: "Types of Feasibility",
            description: "1. Technical Feasibility - Can we build it with current technology?, 2. Economic Feasibility - Is it cost-effective?, 3. Operational Feasibility - Will users accept and use it?, 4. Schedule Feasibility - Can we deliver on time?"
          }
        ]
      },
      {
        title: "Data Flow Diagrams (DFD)",
        content: "Data Flow Diagrams are graphical representations that show how data flows through a system. They help visualize system processes, data stores, and external entities.",
        keyPoints: [
          "Graphical representation of data flow",
          "Shows processes, data stores, and external entities",
          "Hierarchical decomposition (Level 0, 1, 2...)",
          "Tool for system analysis and design",
          "Communication aid for stakeholders"
        ],
        examples: [
          {
            title: "DFD Symbols",
            description: "1. Circle/Bubble - Process, 2. Rectangle - External Entity, 3. Open Rectangle - Data Store, 4. Arrow - Data Flow. Context diagram shows system boundary with external entities."
          }
        ]
      },
      {
        title: "Entity Relationship Diagrams (ERD)",
        content: "Entity Relationship Diagrams model the data requirements of a system by showing entities, their attributes, and relationships between entities. ERDs are crucial for database design.",
        keyPoints: [
          "Models data requirements of the system",
          "Shows entities, attributes, and relationships",
          "Foundation for database design",
          "Helps understand data structure",
          "Supports database normalization"
        ],
        examples: [
          {
            title: "ERD Components Example",
            description: "For a Library System: Entities (Book, Member, Author), Attributes (Book: ISBN, Title, Year; Member: ID, Name, Email), Relationships (Member borrows Book, Author writes Book)"
          }
        ]
      },
      {
        title: "Data Dictionaries",
        content: "Data dictionaries provide detailed definitions of all data elements used in the system. They serve as a centralized repository of information about data items, their types, and constraints.",
        keyPoints: [
          "Centralized repository of data definitions",
          "Defines data elements, types, and constraints",
          "Ensures consistent data usage",
          "Supports system documentation",
          "Aids in database design"
        ],
        examples: [
          {
            title: "Data Dictionary Entry",
            description: "Customer_ID: Data Type: Integer, Length: 10, Range: 1-9999999999, Description: Unique identifier for customer, Null Values: Not allowed, Primary Key: Yes"
          }
        ]
      },
      {
        title: "Decision Tables",
        content: "Decision tables are a tabular representation of complex business logic. They show all possible conditions and corresponding actions in a structured format, making complex decision logic easier to understand and implement.",
        keyPoints: [
          "Tabular representation of decision logic",
          "Shows conditions and corresponding actions",
          "Useful for complex business rules",
          "Ensures complete coverage of scenarios",
          "Aids in test case generation"
        ],
        examples: [
          {
            title: "Decision Table Example",
            description: "For loan approval: Conditions (Credit Score >700, Income >50K, Employment >2 years), Actions (Approve, Reject, Manual Review). Table shows all combinations and resulting actions."
          }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Unit III: Software Design",
    duration: "12 Hours",
    description: "Comprehensive coverage of software design principles, approaches, and methodologies including function-oriented and object-oriented design techniques.",
    topics: [
      {
        title: "Software Design Classification",
        content: "Software design can be classified based on different criteria such as abstraction level, design approach, and design methodology. Understanding these classifications helps choose appropriate design strategies.",
        keyPoints: [
          "Architectural design - high-level system structure",
          "Detailed design - component-level specifications",
          "Functional design - based on system functions",
          "Object-oriented design - based on objects and classes",
          "Structured design - hierarchical decomposition"
        ],
        examples: [
          {
            title: "Design Levels",
            description: "1. System Level - Overall architecture, 2. Architectural Level - Major components, 3. Component Level - Individual modules, 4. Code Level - Implementation details"
          }
        ]
      },
      {
        title: "Software Design Approaches",
        content: "Different approaches to software design provide various strategies for organizing and structuring software systems. Each approach has its strengths and is suitable for different types of projects.",
        keyPoints: [
          "Top-down design - starts with high-level view",
          "Bottom-up design - starts with detailed components",
          "Function-oriented design - focuses on functions",
          "Object-oriented design - focuses on objects",
          "Mixed approaches - combination of strategies"
        ],
        examples: [
          {
            title: "Top-down vs Bottom-up",
            description: "Top-down: Start with main system, decompose into subsystems. Bottom-up: Start with individual components, integrate into larger system."
          }
        ]
      },
      {
        title: "Cohesion",
        content: "Cohesion refers to how closely related the elements within a module are to each other. High cohesion is desirable as it indicates that a module has a single, well-defined purpose.",
        keyPoints: [
          "Measure of how closely elements relate within a module",
          "High cohesion is desirable",
          "Indicates single, well-defined purpose",
          "Improves maintainability and readability",
          "Seven types from lowest to highest cohesion"
        ],
        examples: [
          {
            title: "Types of Cohesion",
            description: "1. Coincidental (lowest) - elements together by chance, 2. Logical - elements perform similar functions, 3. Temporal - elements executed at same time, 4. Procedural - elements in sequence, 5. Communicational - same data, 6. Sequential - output of one is input to next, 7. Functional (highest) - single well-defined task"
          }
        ]
      },
      {
        title: "Coupling",
        content: "Coupling refers to the degree of interconnection between software modules. Low coupling is desirable as it makes modules more independent and easier to maintain and modify.",
        keyPoints: [
          "Measure of interconnection between modules",
          "Low coupling is desirable",
          "Promotes module independence",
          "Improves maintainability and reusability",
          "Six types from highest to lowest coupling"
        ],
        examples: [
          {
            title: "Types of Coupling",
            description: "1. Content (highest) - one module modifies another's data, 2. Common - modules share global data, 3. External - modules share external format, 4. Control - one controls another's logic, 5. Stamp - modules share data structure, 6. Data (lowest) - modules share simple data"
          }
        ]
      },
      {
        title: "Function Oriented Software Design",
        content: "Function-oriented design focuses on decomposing the system into functional modules. Each module represents a function or a set of related functions that transform inputs into outputs.",
        keyPoints: [
          "System decomposed into functional modules",
          "Each module represents specific functions",
          "Uses techniques like DFD and structure charts",
          "Emphasizes data flow and transformation",
          "Suitable for systems with clear functional requirements"
        ],
        examples: [
          {
            title: "Function-Oriented Design Process",
            description: "1. Create DFD to show data flow, 2. Develop structure chart from DFD, 3. Define module interfaces, 4. Specify module processing logic, 5. Design data structures"
          }
        ]
      },
      {
        title: "Introduction to Object Oriented Design",
        content: "Object-oriented design organizes software around objects that contain both data and the methods that operate on that data. This approach promotes encapsulation, inheritance, and polymorphism.",
        keyPoints: [
          "Organizes software around objects",
          "Combines data and methods in objects",
          "Promotes encapsulation, inheritance, polymorphism",
          "Better models real-world problems",
          "Supports code reuse and maintainability"
        ],
        examples: [
          {
            title: "OOD Concepts Example",
            description: "For a Banking System: Objects (Account, Customer, Transaction), Classes define object structure, Inheritance (SavingsAccount extends Account), Encapsulation (private balance with public methods), Polymorphism (different account types with same interface)"
          }
        ]
      },
      {
        title: "Need for UI Design",
        content: "User Interface design is crucial for software success as it directly impacts user experience, productivity, and system adoption. Good UI design makes software intuitive and efficient to use.",
        keyPoints: [
          "Directly impacts user experience",
          "Affects system adoption and success",
          "Influences user productivity",
          "Reduces training requirements",
          "Critical for competitive advantage"
        ],
        examples: [
          {
            title: "UI Design Impact",
            description: "Poor UI design can lead to: User frustration, High training costs, Low system adoption, Increased support calls, Competitive disadvantage"
          }
        ]
      },
      {
        title: "UI Design Issues",
        content: "UI design faces several challenges including diverse user needs, technology constraints, accessibility requirements, and maintaining consistency across different platforms and devices.",
        keyPoints: [
          "Diverse user needs and skill levels",
          "Technology and platform constraints",
          "Accessibility requirements",
          "Consistency across platforms",
          "Balancing functionality with simplicity"
        ],
        examples: [
          {
            title: "Common UI Design Challenges",
            description: "1. Screen size variations (mobile, tablet, desktop), 2. Different user skill levels, 3. Cultural and language differences, 4. Accessibility for disabled users, 5. Performance constraints"
          }
        ]
      },
      {
        title: "The UI Design Process",
        content: "The UI design process is a systematic approach to creating effective user interfaces. It involves understanding users, designing interfaces, prototyping, testing, and iterating based on feedback.",
        keyPoints: [
          "Systematic approach to UI creation",
          "User-centered design methodology",
          "Iterative process with feedback loops",
          "Involves prototyping and testing",
          "Focuses on usability and user experience"
        ],
        examples: [
          {
            title: "UI Design Process Steps",
            description: "1. User Research - understand user needs, 2. Information Architecture - organize content, 3. Wireframing - create basic layouts, 4. Visual Design - add aesthetics, 5. Prototyping - create interactive models, 6. Usability Testing - test with users, 7. Iteration - refine based on feedback"
          }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Unit IV: Coding and Testing of Software",
    duration: "12 Hours",
    description: "Comprehensive coverage of software coding practices, standards, documentation, and testing methodologies including various testing techniques and debugging approaches.",
    topics: [
      {
        title: "Coding Standards and Guidelines",
        content: "Coding standards are a set of rules and conventions for writing code that promote consistency, readability, and maintainability. They ensure that code written by different developers follows the same style and structure.",
        keyPoints: [
          "Promote consistency across development team",
          "Improve code readability and maintainability",
          "Reduce development and maintenance costs",
          "Enable better collaboration among developers",
          "Support automated code analysis tools"
        ],
        examples: [
          {
            title: "Common Coding Standards",
            description: "1. Naming conventions (camelCase, PascalCase, snake_case), 2. Indentation and formatting rules, 3. Comment standards and documentation, 4. File organization and structure, 5. Error handling conventions"
          },
          {
            title: "Java Naming Convention Example",
            code: `// Class names: PascalCase
public class StudentManager {
    // Constants: UPPER_CASE with underscores
    private static final int MAX_STUDENTS = 100;
    
    // Variables: camelCase
    private String studentName;
    private int studentAge;
    
    // Methods: camelCase starting with verb
    public void addStudent(String name) {
        // Implementation
    }
    
    public String getStudentName() {
        return this.studentName;
    }
}`
          }
        ]
      },
      {
        title: "Software Documentation",
        content: "Software documentation includes all written materials that describe the software system, its architecture, design, implementation, and usage. Good documentation is essential for maintenance, collaboration, and knowledge transfer.",
        keyPoints: [
          "Describes software system comprehensively",
          "Essential for maintenance and support",
          "Enables knowledge transfer between developers",
          "Supports user training and adoption",
          "Includes technical and user documentation"
        ],
        examples: [
          {
            title: "Types of Documentation",
            description: "1. Requirements Document - what system should do, 2. Design Document - how system is structured, 3. Technical Documentation - implementation details, 4. User Manual - how to use the system, 5. API Documentation - interface specifications, 6. Installation Guide - deployment instructions"
          }
        ]
      },
      {
        title: "Introduction to Software Testing",
        content: "Software testing is the process of evaluating and verifying that a software application or system meets specified requirements and functions correctly. It aims to identify defects, gaps, or missing requirements.",
        keyPoints: [
          "Process of evaluating software functionality",
          "Identifies defects and missing requirements",
          "Ensures software meets quality standards",
          "Reduces risk of software failures",
          "Critical for user satisfaction and safety"
        ],
        examples: [
          {
            title: "Testing Objectives",
            description: "1. Find defects before release, 2. Verify requirements are met, 3. Ensure software is reliable and stable, 4. Validate user expectations, 5. Reduce maintenance costs"
          }
        ]
      },
      {
        title: "Unit Testing",
        content: "Unit testing involves testing individual components or modules of software in isolation from the rest of the system. It is typically performed by developers and focuses on verifying that each unit works as designed.",
        keyPoints: [
          "Testing individual components in isolation",
          "Typically performed by developers",
          "Focuses on single functions or methods",
          "Uses test frameworks and automation",
          "Foundation for higher-level testing"
        ],
        examples: [
          {
            title: "Unit Test Example",
            description: "Testing a calculator's add function",
            code: `// Function to test
function add(a, b) {
    return a + b;
}

// Unit test
describe('Calculator', () => {
    test('should add two positive numbers', () => {
        expect(add(2, 3)).toBe(5);
    });
    
    test('should add negative numbers', () => {
        expect(add(-2, -3)).toBe(-5);
    });
    
    test('should add zero', () => {
        expect(add(5, 0)).toBe(5);
    });
});`
          }
        ]
      },
      {
        title: "Black Box Testing",
        content: "Black box testing examines the functionality of software without knowledge of its internal structure, implementation details, or code. Testers focus on inputs and expected outputs based on requirements.",
        keyPoints: [
          "Tests functionality without knowing internal structure",
          "Based on requirements and specifications",
          "Focuses on inputs and expected outputs",
          "Can be performed by non-technical testers",
          "Validates user requirements and expectations"
        ],
        examples: [
          {
            title: "Black Box Testing Techniques",
            description: "1. Equivalence Partitioning - divide inputs into valid/invalid groups, 2. Boundary Value Analysis - test at boundaries, 3. Decision Table Testing - test all combinations, 4. State Transition Testing - test state changes, 5. Use Case Testing - test user scenarios"
          },
          {
            title: "Equivalence Partitioning Example",
            description: "For age input (1-120): Valid partition (1-120), Invalid partitions (<1, >120, non-numeric). Test with one value from each partition: Valid: 25, Invalid: 0, 150, 'abc'"
          }
        ]
      },
      {
        title: "White Box Testing",
        content: "White box testing examines the internal structure, design, and coding of software. Testers must have knowledge of the code structure and use this knowledge to design test cases.",
        keyPoints: [
          "Tests internal structure and code paths",
          "Requires knowledge of code structure",
          "Focuses on code coverage and logic",
          "Typically performed by developers",
          "Ensures all code paths are tested"
        ],
        examples: [
          {
            title: "White Box Testing Techniques",
            description: "1. Statement Coverage - test all statements, 2. Branch Coverage - test all branches, 3. Condition Coverage - test all conditions, 4. Path Coverage - test all possible paths, 5. Loop Testing - test loop boundaries"
          },
          {
            title: "Branch Coverage Example",
            code: `function checkGrade(score) {
    if (score >= 90) {        // Branch 1
        return 'A';
    } else if (score >= 80) { // Branch 2
        return 'B';
    } else {                  // Branch 3
        return 'F';
    }
}

// Test cases for 100% branch coverage:
checkGrade(95); // Tests Branch 1
checkGrade(85); // Tests Branch 2  
checkGrade(70); // Tests Branch 3`
          }
        ]
      },
      {
        title: "Debugging",
        content: "Debugging is the process of finding, analyzing, and fixing bugs or defects in software. It involves systematic approaches to locate the source of problems and implement appropriate fixes.",
        keyPoints: [
          "Process of finding and fixing bugs",
          "Requires systematic problem-solving approach",
          "Uses debugging tools and techniques",
          "Involves code analysis and testing",
          "Critical skill for software developers"
        ],
        examples: [
          {
            title: "Debugging Techniques",
            description: "1. Print/Log Statements - output variable values, 2. Debugger Tools - step through code execution, 3. Code Review - examine code for issues, 4. Rubber Duck Debugging - explain code to find issues, 5. Binary Search - narrow down problem area"
          },
          {
            title: "Debugging Process",
            description: "1. Reproduce the bug consistently, 2. Gather information about the problem, 3. Form hypothesis about the cause, 4. Test hypothesis by examining code, 5. Implement and test the fix, 6. Verify the fix doesn't break other functionality"
          }
        ]
      },
      {
        title: "Program Analysis Tools",
        content: "Program analysis tools automatically examine code to find potential issues, improve quality, and ensure compliance with standards. These tools support static and dynamic analysis techniques.",
        keyPoints: [
          "Automatically analyze code for issues",
          "Support both static and dynamic analysis",
          "Improve code quality and reliability",
          "Enforce coding standards and best practices",
          "Integrate with development environments"
        ],
        examples: [
          {
            title: "Types of Analysis Tools",
            description: "1. Static Analysis - analyze without execution (ESLint, SonarQube), 2. Dynamic Analysis - analyze during execution (profilers, memory analyzers), 3. Code Coverage - measure test coverage (Jest, Istanbul), 4. Security Analysis - find vulnerabilities (OWASP tools), 5. Performance Analysis - identify bottlenecks (profilers)"
          }
        ]
      },
      {
        title: "System Testing",
        content: "System testing evaluates the complete integrated system to verify that it meets specified requirements. It tests the system as a whole in an environment that closely mirrors the production environment.",
        keyPoints: [
          "Tests complete integrated system",
          "Verifies system meets requirements",
          "Performed in production-like environment",
          "End-to-end functionality validation",
          "Includes various testing types"
        ],
        examples: [
          {
            title: "Types of System Testing",
            description: "1. Functional Testing - verify features work as specified, 2. Performance Testing - test speed, scalability, stability, 3. Security Testing - identify vulnerabilities, 4. Usability Testing - evaluate user experience, 5. Compatibility Testing - test across platforms/browsers, 6. Recovery Testing - test failure recovery"
          },
          {
            title: "System Testing Process",
            description: "1. Test Environment Setup - prepare production-like environment, 2. Test Data Preparation - create realistic test data, 3. Test Execution - run planned test cases, 4. Defect Reporting - document found issues, 5. Regression Testing - verify fixes don't break existing functionality"
          }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Unit V: Software Maintenance",
    duration: "8 Hours",
    description: "Comprehensive coverage of software maintenance concepts, types, processes, reverse engineering techniques, and cost estimation methods for maintaining software systems.",
    topics: [
      {
        title: "Software Maintenance Overview",
        content: "Software maintenance is the process of changing, modifying, and updating software to keep up with customer needs. It is performed after the software is delivered to correct faults, improve performance, or adapt to changing requirements.",
        keyPoints: [
          "Process of modifying delivered software",
          "Accounts for 60-80% of software lifecycle costs",
          "Essential for software longevity",
          "Involves multiple types of maintenance activities",
          "Requires systematic approach and planning"
        ],
        examples: [
          {
            title: "Why Software Needs Maintenance",
            description: "1. Bug fixes - correct discovered defects, 2. Feature enhancements - add new functionality, 3. Performance improvements - optimize system performance, 4. Platform updates - adapt to new environments, 5. Security updates - address vulnerabilities"
          }
        ]
      },
      {
        title: "Characteristics of Software Maintenance",
        content: "Software maintenance has unique characteristics that distinguish it from initial development. Understanding these characteristics is crucial for effective maintenance planning and execution.",
        keyPoints: [
          "More expensive than initial development",
          "Requires understanding of existing system",
          "Limited by existing architecture and design",
          "Risk of introducing new defects",
          "Documentation often incomplete or outdated",
          "Knowledge transfer challenges"
        ],
        examples: [
          {
            title: "Maintenance Challenges",
            description: "1. Code complexity increases over time, 2. Original developers may not be available, 3. Documentation becomes outdated, 4. Legacy technologies and dependencies, 5. Limited testing of changes impact"
          }
        ]
      },
      {
        title: "Types of Software Maintenance",
        content: "Software maintenance can be classified into four main types based on the nature and purpose of the changes being made to the software system.",
        keyPoints: [
          "Corrective maintenance - fix defects",
          "Adaptive maintenance - adapt to environment changes",
          "Perfective maintenance - improve functionality",
          "Preventive maintenance - prevent future problems"
        ],
        examples: [
          {
            title: "Maintenance Types with Examples",
            description: "1. Corrective: Fix login bug that crashes app, 2. Adaptive: Update code for new operating system, 3. Perfective: Add new search filters for better usability, 4. Preventive: Refactor code to improve maintainability"
          }
        ]
      },
      {
        title: "Corrective Maintenance",
        content: "Corrective maintenance involves fixing bugs and defects discovered after software delivery. This type of maintenance is reactive and focuses on restoring proper system functionality.",
        keyPoints: [
          "Reactive maintenance to fix defects",
          "Addresses functionality failures",
          "Often urgent and high priority",
          "Requires careful testing to avoid new bugs",
          "Most visible type of maintenance to users"
        ],
        examples: [
          {
            title: "Corrective Maintenance Examples",
            description: "1. Fix calculation errors in financial software, 2. Resolve crash when uploading large files, 3. Correct data validation that allows invalid entries, 4. Fix memory leaks causing performance degradation"
          }
        ]
      },
      {
        title: "Adaptive Maintenance",
        content: "Adaptive maintenance involves modifying software to keep it usable in a changed or changing environment. This includes changes due to operating system updates, hardware changes, or regulatory requirements.",
        keyPoints: [
          "Adapts software to environmental changes",
          "Includes OS, hardware, and regulatory changes",
          "Maintains system compatibility",
          "Often mandatory for continued operation",
          "May not change functionality for end users"
        ],
        examples: [
          {
            title: "Adaptive Maintenance Examples",
            description: "1. Update for new Windows version compatibility, 2. Modify for GDPR compliance requirements, 3. Adapt for new database version, 4. Change for new web browser compatibility, 5. Update for new security standards"
          }
        ]
      },
      {
        title: "Perfective Maintenance",
        content: "Perfective maintenance involves improving or enhancing existing functionality to meet changing user requirements or improve system performance. This is proactive maintenance that adds value to the software.",
        keyPoints: [
          "Improves existing functionality",
          "Adds new features based on user feedback",
          "Enhances performance and usability",
          "Proactive value addition",
          "Often driven by competitive factors"
        ],
        examples: [
          {
            title: "Perfective Maintenance Examples",
            description: "1. Add mobile app version of web application, 2. Implement advanced search capabilities, 3. Improve user interface design, 4. Add data analytics and reporting features, 5. Optimize database queries for better performance"
          }
        ]
      },
      {
        title: "Preventive Maintenance",
        content: "Preventive maintenance involves making changes to prevent future problems. This includes code refactoring, architecture improvements, and updating documentation to maintain software quality over time.",
        keyPoints: [
          "Prevents future problems",
          "Includes code refactoring and restructuring",
          "Maintains code quality over time",
          "Investment in long-term maintainability",
          "Often invisible to end users"
        ],
        examples: [
          {
            title: "Preventive Maintenance Examples",
            description: "1. Refactor complex code modules for better readability, 2. Update outdated libraries to prevent security issues, 3. Improve error handling to prevent system crashes, 4. Add automated testing to prevent regression bugs, 5. Update documentation for future developers"
          }
        ]
      },
      {
        title: "Software Reverse Engineering",
        content: "Software reverse engineering is the process of analyzing existing software to understand its design, architecture, and functionality. It's often used when source code is unavailable or documentation is incomplete.",
        keyPoints: [
          "Process of analyzing existing software",
          "Understands design without source code",
          "Helps with maintenance and enhancement",
          "Useful for legacy system understanding",
          "Can involve legal and ethical considerations"
        ],
        examples: [
          {
            title: "Reverse Engineering Applications",
            description: "1. Understanding legacy systems without documentation, 2. Creating interfaces for proprietary systems, 3. Migrating to new platforms, 4. Security analysis and vulnerability assessment, 5. Competitive analysis and benchmarking"
          }
        ]
      },
      {
        title: "Reverse Engineering Process",
        content: "The reverse engineering process involves systematic steps to extract design and architectural information from existing software systems. This process helps create higher-level representations of the system.",
        keyPoints: [
          "Systematic extraction of design information",
          "Creates higher-level system representations",
          "Involves various analysis techniques",
          "Produces documentation and models",
          "Supports maintenance and evolution decisions"
        ],
        examples: [
          {
            title: "Reverse Engineering Steps",
            description: "1. Code Analysis - examine source code structure, 2. Dynamic Analysis - observe runtime behavior, 3. Architecture Recovery - identify system components, 4. Documentation Generation - create system documentation, 5. Model Creation - develop design models"
          }
        ]
      },
      {
        title: "Software Maintenance Process Models",
        content: "Software maintenance process models provide structured approaches to managing maintenance activities. These models help organizations plan, execute, and control maintenance work effectively.",
        keyPoints: [
          "Structured approaches to maintenance",
          "Help plan and control maintenance activities",
          "Different models for different contexts",
          "Include both technical and management aspects",
          "Support quality and cost control"
        ],
        examples: [
          {
            title: "Common Maintenance Process Models",
            description: "1. Quick Fix Model - immediate fixes for critical issues, 2. Iterative Enhancement Model - planned improvements in iterations, 3. Full Reuse Model - leverage existing components, 4. Boehm's Model - systematic maintenance approach with feedback loops"
          }
        ]
      },
      {
        title: "Quick Fix Model",
        content: "The Quick Fix Model is the simplest maintenance approach that focuses on implementing immediate fixes for urgent problems. While fast, it can lead to decreased software quality over time.",
        keyPoints: [
          "Immediate fixes for urgent problems",
          "Minimal analysis and testing",
          "Fast but potentially risky approach",
          "Can degrade software quality over time",
          "Suitable only for critical emergency fixes"
        ],
        examples: [
          {
            title: "Quick Fix Process",
            description: "1. Identify urgent problem, 2. Implement immediate fix, 3. Apply minimal testing, 4. Deploy fix quickly. Risk: May introduce new bugs or create technical debt."
          }
        ]
      },
      {
        title: "Iterative Enhancement Model",
        content: "The Iterative Enhancement Model involves planned cycles of maintenance activities. Each iteration includes analysis, design, implementation, and testing phases, similar to development cycles.",
        keyPoints: [
          "Planned cycles of maintenance activities",
          "Includes full development phases",
          "Better quality control than quick fixes",
          "Suitable for significant enhancements",
          "Allows for comprehensive testing"
        ],
        examples: [
          {
            title: "Iterative Enhancement Process",
            description: "1. Plan iteration scope, 2. Analyze requirements and impact, 3. Design changes, 4. Implement modifications, 5. Test thoroughly, 6. Deploy and evaluate results"
          }
        ]
      },
      {
        title: "Estimation of Maintenance Cost",
        content: "Estimating maintenance costs is crucial for project planning and budgeting. Various factors influence maintenance costs, and different models and techniques can be used for estimation.",
        keyPoints: [
          "Critical for project planning and budgeting",
          "Multiple factors influence maintenance costs",
          "Various estimation models available",
          "Requires historical data and metrics",
          "Should be updated regularly"
        ],
        examples: [
          {
            title: "Factors Affecting Maintenance Cost",
            description: "1. System complexity and size, 2. Age and technology of the system, 3. Quality of original development, 4. Availability of documentation, 5. Skills of maintenance team, 6. Types of maintenance required"
          }
        ]
      },
      {
        title: "Maintenance Cost Models",
        content: "Several models exist for estimating software maintenance costs. These models use different factors and metrics to predict the effort and cost required for maintenance activities.",
        keyPoints: [
          "Provide systematic cost estimation approaches",
          "Use different factors and metrics",
          "Include both effort and cost components",
          "Require calibration with historical data",
          "Help with budget planning and resource allocation"
        ],
        examples: [
          {
            title: "Common Cost Estimation Models",
            description: "1. Boehm's COCOMO II - considers system attributes, 2. Function Point Analysis - based on functional complexity, 3. Expert Judgment - relies on experienced professionals, 4. Analogy-based Estimation - compares with similar projects, 5. Parametric Models - use mathematical relationships"
          },
          {
            title: "Simple Maintenance Cost Formula",
            description: "Annual Maintenance Cost = Initial Development Cost × Maintenance Ratio. Where Maintenance Ratio typically ranges from 15% to 25% of initial development cost per year."
          }
        ]
      }
    ]
  }
];