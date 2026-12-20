/**
 * Client-side ATS & Job Description analysis engine for SmartScaleTech.
 * Supports Role Benchmark mode (79 classic, evergreen, and modern roles)
 * and Resume vs. Job Description (JD) match mode.
 */

export type RoleEra = 'Classic' | 'Modern' | 'Evergreen';

export interface RoleBenchmark {
  role: string;
  category: string;
  era: RoleEra;
  keywords: string[];
  summary: string;
}

export interface ATSAnalysisResult {
  mode: 'role' | 'jd';
  score: number;
  grade:
    | 'A+ (Interview Ready)'
    | 'B (Good, Needs Optimization)'
    | 'C (High Risk of Rejection)'
    | 'D (Critical ATS Issues)';
  matchedKeywords: string[];
  missingKeywords: string[];
  metricsCount: number;
  actionVerbsFound: string[];
  sectionsFound: string[];
  missingSections: string[];
  hasContactSignals: boolean;
  wordCount: number;
  risks: string[];
  strengths: string[];
}

export type MissingSignalCategory =
  | 'Keyword Gap'
  | 'Structure & Sections'
  | 'Impact & Metrics'
  | 'Action Verbs'
  | 'Header & Contact'
  | 'Length & Density'
  | 'Formatting & Readability'
  | 'Role Readiness';

export type MissingSignalImpact = 'Critical' | 'High' | 'Medium';

export interface DetailedMissingSignal {
  id: string;
  label: string;
  category: MissingSignalCategory;
  impact: MissingSignalImpact;
  whyLowScore: string;
  howToFix: string;
}

export interface LockedMissingSignalPlaceholder {
  id: string;
  rank: number;
  category: MissingSignalCategory;
  impact: MissingSignalImpact;
}

export interface GatedATSAnalysisResult {
  mode: 'role' | 'jd';
  score: number;
  grade: ATSAnalysisResult['grade'];
  matchedKeywords: string[];
  metricsCount: number;
  actionVerbsFound: string[];
  sectionsFound: string[];
  hasContactSignals: boolean;
  wordCount: number;
  strengths: string[];
  visibleRisks: string[];
  totalMissingCount: number;
  visibleMissingSignals: DetailedMissingSignal[];
  lockedMissingCount: number;
  lockedPlaceholders: LockedMissingSignalPlaceholder[];
}

export const ROLE_CATEGORIES: string[] = [
  'Software Engineering & Web',
  'Mobile & Game Development',
  'AI, ML & Data',
  'Cloud, DevOps, IT & Cybersecurity',
  'QA, Testing & Automation',
  'Design, Product & Creative',
  'Marketing, Growth & Sales',
  'Finance, Accounting, HR & Operations',
  'Core Engineering, Science, Healthcare & Education',
];

export const ROLE_BENCHMARK_CATALOG: RoleBenchmark[] = [
  // 1. Software Engineering & Web (19 roles)
  {
    role: 'Full-Stack Developer (MERN / MEAN)',
    category: 'Software Engineering & Web',
    era: 'Evergreen',
    summary: 'End-to-end JavaScript/TypeScript web application engineering across frontend, APIs, and databases.',
    keywords: [
      'React',
      'Node.js',
      'TypeScript',
      'JavaScript',
      'REST API',
      'Express',
      'MongoDB',
      'PostgreSQL',
      'Redux',
      'Git',
      'Docker',
      'AWS',
      'Tailwind',
      'Microservices',
      'GraphQL',
    ],
  },
  {
    role: 'Java / Spring Boot Developer',
    category: 'Software Engineering & Web',
    era: 'Evergreen',
    summary: 'Enterprise backend services, microservices, and transactional APIs built on the JVM ecosystem.',
    keywords: [
      'Java',
      'Spring Boot',
      'Microservices',
      'RESTful APIs',
      'Hibernate',
      'JPA',
      'SQL',
      'PostgreSQL',
      'Docker',
      'Kubernetes',
      'Kafka',
      'JUnit',
      'CI/CD',
      'Git',
      'Maven',
    ],
  },
  {
    role: 'Frontend Developer (React / Next.js)',
    category: 'Software Engineering & Web',
    era: 'Evergreen',
    summary: 'Responsive, high-performance user interfaces, SSR web apps, and component architectures.',
    keywords: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Redux',
      'REST APIs',
      'Webpack',
      'Vite',
      'Performance Optimization',
      'Responsive Design',
      'Git',
    ],
  },
  {
    role: 'Python / Backend Developer',
    category: 'Software Engineering & Web',
    era: 'Evergreen',
    summary: 'Scalable APIs, async workers, and data-backed services built with Python web frameworks.',
    keywords: [
      'Python',
      'Django',
      'FastAPI',
      'Flask',
      'PostgreSQL',
      'Redis',
      'Docker',
      'Celery',
      'REST APIs',
      'SQLAlchemy',
      'AWS',
      'Git',
      'Microservices',
      'Linux',
    ],
  },
  {
    role: 'Fresher / Junior Software Engineer',
    category: 'Software Engineering & Web',
    era: 'Evergreen',
    summary: 'Entry-level software development fundamentals, DSA, OOP, SQL, and project delivery.',
    keywords: [
      'Data Structures',
      'Algorithms',
      'Java',
      'Python',
      'C++',
      'SQL',
      'Git',
      'OOP',
      'Database Management',
      'Object Oriented Programming',
      'Web Development',
      'Problem Solving',
    ],
  },
  {
    role: 'Software Engineer (.NET / C# / ASP.NET Core)',
    category: 'Software Engineering & Web',
    era: 'Classic',
    summary: 'Enterprise web applications, Web APIs, and cloud services on Microsoft .NET and Azure.',
    keywords: [
      'C#',
      '.NET',
      'ASP.NET Core',
      'Entity Framework',
      'SQL Server',
      'LINQ',
      'REST API',
      'Web API',
      'Azure',
      'Microservices',
      'Unit Testing',
      'xUnit',
      'Docker',
      'Git',
    ],
  },
  {
    role: 'PHP / Laravel / WordPress Developer',
    category: 'Software Engineering & Web',
    era: 'Classic',
    summary: 'Server-rendered web applications, custom CMS solutions, e-commerce sites, and APIs in PHP.',
    keywords: [
      'PHP',
      'Laravel',
      'WordPress',
      'MySQL',
      'WooCommerce',
      'Composer',
      'REST API',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Blade',
      'MVC',
      'Git',
      'cPanel',
    ],
  },
  {
    role: 'Ruby on Rails Developer',
    category: 'Software Engineering & Web',
    era: 'Classic',
    summary: 'Rapid full-stack product engineering and background job orchestration with Ruby on Rails.',
    keywords: [
      'Ruby',
      'Ruby on Rails',
      'PostgreSQL',
      'ActiveRecord',
      'RSpec',
      'Sidekiq',
      'Redis',
      'REST API',
      'GraphQL',
      'MVC',
      'JavaScript',
      'Docker',
      'CI/CD',
      'Git',
    ],
  },
  {
    role: 'C / C++ Systems & Embedded Engineer',
    category: 'Software Engineering & Web',
    era: 'Classic',
    summary: 'Low-level systems software, firmware, memory-critical applications, and RTOS engineering.',
    keywords: [
      'C',
      'C++',
      'Embedded Systems',
      'RTOS',
      'Linux',
      'Multithreading',
      'Memory Management',
      'STL',
      'Microcontrollers',
      'Firmware',
      'SPI',
      'I2C',
      'UART',
      'Debugging',
      'Git',
    ],
  },
  {
    role: 'Go (Golang) / Rust Backend Developer',
    category: 'Software Engineering & Web',
    era: 'Modern',
    summary: 'High-concurrency, low-latency distributed systems and cloud-native microservices.',
    keywords: [
      'Go',
      'Golang',
      'Rust',
      'gRPC',
      'Protocol Buffers',
      'Microservices',
      'Concurrency',
      'PostgreSQL',
      'Redis',
      'Kafka',
      'Docker',
      'Kubernetes',
      'REST API',
      'Observability',
    ],
  },
  {
    role: 'Angular / Vue.js Frontend Developer',
    category: 'Software Engineering & Web',
    era: 'Evergreen',
    summary: 'Single-page enterprise dashboards and reactive web interfaces using Angular or Vue.js.',
    keywords: [
      'Angular',
      'Vue',
      'TypeScript',
      'JavaScript',
      'RxJS',
      'NgRx',
      'Pinia',
      'Vuex',
      'HTML5',
      'CSS3',
      'SCSS',
      'REST API',
      'Responsive Design',
      'Git',
    ],
  },
  {
    role: 'Mainframe / COBOL / Legacy Systems Developer',
    category: 'Software Engineering & Web',
    era: 'Classic',
    summary: 'Core banking, insurance, and enterprise batch processing on IBM z/OS mainframes.',
    keywords: [
      'COBOL',
      'JCL',
      'DB2',
      'CICS',
      'VSAM',
      'IMS',
      'z/OS',
      'Mainframe',
      'TSO',
      'ISPF',
      'REXX',
      'Batch Processing',
      'SQL',
      'Control-M',
    ],
  },
  {
    role: 'SAP / ABAP / ERP Developer',
    category: 'Software Engineering & Web',
    era: 'Classic',
    summary: 'Enterprise resource planning customization, reports, interfaces, and S/4HANA migrations.',
    keywords: [
      'SAP',
      'ABAP',
      'S/4HANA',
      'SAP Fiori',
      'OData',
      'CDS Views',
      'BAPI',
      'BADI',
      'IDoc',
      'ALV',
      'SmartForms',
      'MM',
      'SD',
      'FI/CO',
      'ERP',
    ],
  },
  {
    role: 'Salesforce Developer / Administrator',
    category: 'Software Engineering & Web',
    era: 'Evergreen',
    summary: 'CRM automation, Lightning components, Apex logic, and enterprise Salesforce integrations.',
    keywords: [
      'Salesforce',
      'Apex',
      'LWC',
      'Lightning Web Components',
      'SOQL',
      'SOSL',
      'Salesforce Flow',
      'Visualforce',
      'Sales Cloud',
      'Service Cloud',
      'REST API',
      'Triggers',
      'Sandbox',
      'CRM',
    ],
  },
  {
    role: 'ServiceNow Developer / Administrator',
    category: 'Software Engineering & Web',
    era: 'Evergreen',
    summary: 'ITSM, ITOM, and enterprise workflow automation on the ServiceNow platform.',
    keywords: [
      'ServiceNow',
      'ITSM',
      'ITOM',
      'JavaScript',
      'GlideRecord',
      'Business Rules',
      'Client Scripts',
      'Flow Designer',
      'Service Portal',
      'CMDB',
      'REST API',
      'ACL',
      'Update Sets',
      'ITIL',
    ],
  },
  {
    role: 'Oracle PL/SQL / Database Developer',
    category: 'Software Engineering & Web',
    era: 'Classic',
    summary: 'Stored procedures, query optimization, schema modeling, and enterprise Oracle workloads.',
    keywords: [
      'Oracle',
      'PL/SQL',
      'SQL',
      'Stored Procedures',
      'Triggers',
      'Packages',
      'Cursors',
      'Query Optimization',
      'Performance Tuning',
      'Execution Plan',
      'Indexing',
      'ETL',
      'Data Modeling',
      'Unix',
    ],
  },
  {
    role: 'Database Administrator (DBA — SQL Server / Oracle / PostgreSQL)',
    category: 'Software Engineering & Web',
    era: 'Classic',
    summary: 'Database reliability, backup/recovery, replication, security hardening, and tuning.',
    keywords: [
      'PostgreSQL',
      'Oracle',
      'SQL Server',
      'MySQL',
      'Backup and Recovery',
      'Replication',
      'High Availability',
      'Performance Tuning',
      'Indexing',
      'Partitioning',
      'Disaster Recovery',
      'Database Security',
      'Monitoring',
      'Linux',
    ],
  },
  {
    role: 'Technical Architect / Solution Architect',
    category: 'Software Engineering & Web',
    era: 'Evergreen',
    summary: 'System design, distributed architecture governance, scalability, and technical roadmaps.',
    keywords: [
      'System Design',
      'Solution Architecture',
      'Microservices',
      'Distributed Systems',
      'AWS',
      'Azure',
      'Scalability',
      'Security',
      'API Design',
      'Event-Driven Architecture',
      'Kafka',
      'CI/CD',
      'High Availability',
      'Stakeholder Management',
    ],
  },
  {
    role: 'Engineering Manager / Tech Lead',
    category: 'Software Engineering & Web',
    era: 'Evergreen',
    summary: 'Leading software teams, delivery velocity, mentorship, hiring, and architecture reviews.',
    keywords: [
      'Team Leadership',
      'Agile',
      'Scrum',
      'System Design',
      'Code Review',
      'Mentoring',
      'Hiring',
      'Roadmap Planning',
      'Stakeholder Management',
      'CI/CD',
      'KPIs',
      'Architecture',
      'Delivery Management',
      'Cross-Functional Collaboration',
    ],
  },

  // 2. Mobile & Game Development (4 roles)
  {
    role: 'Android Developer (Kotlin / Java)',
    category: 'Mobile & Game Development',
    era: 'Evergreen',
    summary: 'Native Android apps built with Kotlin, Jetpack Compose, offline caching, and Play Store delivery.',
    keywords: [
      'Kotlin',
      'Java',
      'Android SDK',
      'Jetpack Compose',
      'MVVM',
      'Coroutines',
      'Retrofit',
      'Room Database',
      'Dagger',
      'Hilt',
      'Firebase',
      'REST API',
      'Unit Testing',
      'Play Store',
    ],
  },
  {
    role: 'iOS Developer (Swift / SwiftUI)',
    category: 'Mobile & Game Development',
    era: 'Evergreen',
    summary: 'Native iOS/iPadOS applications crafted with Swift, SwiftUI, UIKit, and App Store tooling.',
    keywords: [
      'Swift',
      'SwiftUI',
      'UIKit',
      'Xcode',
      'MVVM',
      'Core Data',
      'Combine',
      'Async/Await',
      'REST API',
      'Push Notifications',
      'XCTest',
      'CocoaPods',
      'App Store',
      'Git',
    ],
  },
  {
    role: 'React Native / Flutter Cross-Platform Developer',
    category: 'Mobile & Game Development',
    era: 'Modern',
    summary: 'Unified Android and iOS mobile products using React Native or Flutter.',
    keywords: [
      'React Native',
      'Flutter',
      'Dart',
      'TypeScript',
      'JavaScript',
      'Redux',
      'Riverpod',
      'BLoC',
      'REST API',
      'Firebase',
      'Push Notifications',
      'App Store',
      'Play Store',
      'Mobile Performance',
    ],
  },
  {
    role: 'Game Developer (Unity / Unreal Engine)',
    category: 'Mobile & Game Development',
    era: 'Evergreen',
    summary: 'Interactive 2D/3D games, gameplay physics, shaders, and rendering optimization.',
    keywords: [
      'Unity',
      'Unreal Engine',
      'C#',
      'C++',
      'Blueprints',
      '3D Modeling',
      'Shaders',
      'HLSL',
      'Physics Engine',
      'Animation',
      'Multiplayer Networking',
      'Profiling',
      'Mobile Optimization',
      'Git',
    ],
  },

  // 3. AI, ML & Data (10 roles)
  {
    role: 'Data Analyst / Business Intelligence',
    category: 'AI, ML & Data',
    era: 'Evergreen',
    summary: 'SQL analytics, executive BI dashboards, reporting automation, and insight storytelling.',
    keywords: [
      'SQL',
      'Python',
      'Power BI',
      'Tableau',
      'Excel',
      'Pandas',
      'NumPy',
      'Data Visualization',
      'Data Cleaning',
      'Statistics',
      'ETL',
      'Dashboard',
      'Reporting',
    ],
  },
  {
    role: 'AI / Generative AI / LLM Engineer',
    category: 'AI, ML & Data',
    era: 'Modern',
    summary: 'Production LLM apps, RAG pipelines, agentic workflows, evaluations, and model APIs.',
    keywords: [
      'LLM',
      'Generative AI',
      'RAG',
      'Python',
      'LangChain',
      'LlamaIndex',
      'OpenAI',
      'Gemini',
      'Vector Database',
      'Embeddings',
      'Fine-Tuning',
      'Prompt Engineering',
      'FastAPI',
      'Evaluations',
      'Agents',
    ],
  },
  {
    role: 'Prompt Engineer / AI Solutions Specialist',
    category: 'AI, ML & Data',
    era: 'Modern',
    summary: 'Designing reliable prompts, AI evaluation rubrics, and workflow automations for teams.',
    keywords: [
      'Prompt Engineering',
      'Generative AI',
      'LLM',
      'RAG',
      'Evaluation',
      'Few-Shot Prompting',
      'Structured Output',
      'OpenAI',
      'Gemini',
      'Workflow Automation',
      'Python',
      'AI Ethics',
      'API Integration',
      'Documentation',
    ],
  },
  {
    role: 'Machine Learning / Deep Learning Engineer',
    category: 'AI, ML & Data',
    era: 'Modern',
    summary: 'Model training, feature engineering, evaluation, and scalable ML inference pipelines.',
    keywords: [
      'Machine Learning',
      'Deep Learning',
      'Python',
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'Feature Engineering',
      'Model Evaluation',
      'Neural Networks',
      'NumPy',
      'Pandas',
      'SQL',
      'Docker',
      'MLOps',
    ],
  },
  {
    role: 'Data Scientist',
    category: 'AI, ML & Data',
    era: 'Evergreen',
    summary: 'Statistical modeling, experimentation, predictive analytics, and business decision science.',
    keywords: [
      'Python',
      'R',
      'SQL',
      'Statistics',
      'Machine Learning',
      'Hypothesis Testing',
      'A/B Testing',
      'Regression',
      'Classification',
      'Pandas',
      'Scikit-learn',
      'Data Visualization',
      'Feature Engineering',
      'Storytelling',
    ],
  },
  {
    role: 'Data Engineer (Spark / Snowflake / dbt / Airflow)',
    category: 'AI, ML & Data',
    era: 'Modern',
    summary: 'Distributed data pipelines, lakehouses, orchestration, and analytics-ready warehouses.',
    keywords: [
      'Python',
      'SQL',
      'Apache Spark',
      'PySpark',
      'Snowflake',
      'dbt',
      'Apache Airflow',
      'Kafka',
      'Databricks',
      'ETL',
      'Data Warehouse',
      'AWS',
      'Data Modeling',
      'Parquet',
    ],
  },
  {
    role: 'MLOps Engineer',
    category: 'AI, ML & Data',
    era: 'Modern',
    summary: 'CI/CD for ML, model registries, serving infrastructure, drift monitoring, and GPU scaling.',
    keywords: [
      'MLOps',
      'Docker',
      'Kubernetes',
      'MLflow',
      'Kubeflow',
      'Python',
      'Terraform',
      'AWS SageMaker',
      'Vertex AI',
      'Model Monitoring',
      'Data Drift',
      'CI/CD',
      'Feature Store',
      'Prometheus',
    ],
  },
  {
    role: 'Computer Vision / NLP Engineer',
    category: 'AI, ML & Data',
    era: 'Modern',
    summary: 'Image/video perception models, OCR, transformers, embeddings, and language understanding.',
    keywords: [
      'Computer Vision',
      'NLP',
      'OpenCV',
      'PyTorch',
      'TensorFlow',
      'Transformers',
      'Hugging Face',
      'YOLO',
      'Object Detection',
      'OCR',
      'Image Segmentation',
      'NER',
      'LLM',
      'Python',
    ],
  },
  {
    role: 'ETL / Informatica / Data Warehouse Engineer',
    category: 'AI, ML & Data',
    era: 'Classic',
    summary: 'Enterprise batch ETL mappings, dimensional modeling, and legacy warehouse maintenance.',
    keywords: [
      'ETL',
      'Informatica',
      'Data Warehouse',
      'SQL',
      'Oracle',
      'SSIS',
      'Talend',
      'Teradata',
      'Star Schema',
      'Snowflake Schema',
      'Data Quality',
      'Unix Shell Scripting',
      'Scheduling',
      'Autosys',
    ],
  },
  {
    role: 'Business Analyst (IT / Functional)',
    category: 'AI, ML & Data',
    era: 'Evergreen',
    summary: 'Translating business objectives into BRDs, user stories, process flows, and UAT sign-off.',
    keywords: [
      'Requirements Gathering',
      'BRD',
      'FRD',
      'User Stories',
      'SQL',
      'Excel',
      'JIRA',
      'Confluence',
      'Process Mapping',
      'UAT',
      'Stakeholder Management',
      'Gap Analysis',
      'Agile',
      'Power BI',
    ],
  },

  // 4. Cloud, DevOps, IT & Cybersecurity (9 roles)
  {
    role: 'DevOps & Cloud Engineer',
    category: 'Cloud, DevOps, IT & Cybersecurity',
    era: 'Evergreen',
    summary: 'CI/CD automation, container orchestration, infrastructure-as-code, and cloud reliability.',
    keywords: [
      'AWS',
      'Docker',
      'Kubernetes',
      'CI/CD',
      'Terraform',
      'Linux',
      'Jenkins',
      'Ansible',
      'Git',
      'Prometheus',
      'Grafana',
      'Bash',
      'CloudFormation',
      'Python',
    ],
  },
  {
    role: 'Site Reliability Engineer (SRE)',
    category: 'Cloud, DevOps, IT & Cybersecurity',
    era: 'Modern',
    summary: 'SLOs, error budgets, observability, incident response, and automated reliability engineering.',
    keywords: [
      'SRE',
      'SLI',
      'SLO',
      'Error Budgets',
      'Kubernetes',
      'Terraform',
      'Prometheus',
      'Grafana',
      'OpenTelemetry',
      'Incident Management',
      'On-Call',
      'Linux',
      'Python',
      'Go',
      'Chaos Engineering',
    ],
  },
  {
    role: 'Platform Engineer (Kubernetes / Internal Developer Platforms)',
    category: 'Cloud, DevOps, IT & Cybersecurity',
    era: 'Modern',
    summary: 'Self-service golden paths, internal developer portals, GitOps, and container platforms.',
    keywords: [
      'Platform Engineering',
      'Kubernetes',
      'Helm',
      'ArgoCD',
      'GitOps',
      'Terraform',
      'Backstage',
      'Docker',
      'CI/CD',
      'GitHub Actions',
      'AWS',
      'Service Mesh',
      'Istio',
      'Developer Experience',
    ],
  },
  {
    role: 'Cloud Architect (AWS / Azure / GCP)',
    category: 'Cloud, DevOps, IT & Cybersecurity',
    era: 'Evergreen',
    summary: 'Multi-region cloud blueprints, FinOps, IAM governance, networking, and migrations.',
    keywords: [
      'AWS',
      'Azure',
      'GCP',
      'Cloud Architecture',
      'IAM',
      'VPC',
      'Terraform',
      'Kubernetes',
      'Serverless',
      'Disaster Recovery',
      'FinOps',
      'Zero Trust',
      'High Availability',
      'Cloud Migration',
    ],
  },
  {
    role: 'Cybersecurity / SOC Analyst',
    category: 'Cloud, DevOps, IT & Cybersecurity',
    era: 'Evergreen',
    summary: 'Threat monitoring, SIEM triage, incident response, and vulnerability remediation.',
    keywords: [
      'SIEM',
      'Splunk',
      'SOC',
      'Incident Response',
      'Threat Hunting',
      'IDS/IPS',
      'Firewall',
      'NIST',
      'ISO 27001',
      'EDR',
      'Vulnerability Assessment',
      'MITRE ATT&CK',
      'Log Analysis',
      'Network Security',
    ],
  },
  {
    role: 'Penetration Tester / Ethical Hacker',
    category: 'Cloud, DevOps, IT & Cybersecurity',
    era: 'Evergreen',
    summary: 'Authorized offensive security testing across web apps, APIs, cloud, and networks.',
    keywords: [
      'Penetration Testing',
      'OWASP Top 10',
      'Burp Suite',
      'Metasploit',
      'Nmap',
      'Wireshark',
      'Web Application Security',
      'API Security',
      'VAPT',
      'Kali Linux',
      'Privilege Escalation',
      'Vulnerability Reporting',
      'CEH',
      'OSCP',
    ],
  },
  {
    role: 'Network Engineer (Cisco / Routing & Switching)',
    category: 'Cloud, DevOps, IT & Cybersecurity',
    era: 'Classic',
    summary: 'Enterprise LAN/WAN design, routing protocols, firewalls, VPNs, and uptime management.',
    keywords: [
      'Cisco',
      'CCNA',
      'BGP',
      'OSPF',
      'VLAN',
      'TCP/IP',
      'DNS',
      'DHCP',
      'Firewall',
      'VPN',
      'Load Balancing',
      'LAN/WAN',
      'MPLS',
      'Network Troubleshooting',
    ],
  },
  {
    role: 'System Administrator (Linux / Windows Server)',
    category: 'Cloud, DevOps, IT & Cybersecurity',
    era: 'Classic',
    summary: 'Server provisioning, Active Directory, patching, backups, scripting, and uptime support.',
    keywords: [
      'Linux',
      'Windows Server',
      'Active Directory',
      'Group Policy',
      'VMware',
      'Bash',
      'PowerShell',
      'Patch Management',
      'Backup',
      'DNS',
      'DHCP',
      'Virtualization',
      'Monitoring',
      'Troubleshooting',
    ],
  },
  {
    role: 'IT Support / Help Desk / Technical Support Engineer',
    category: 'Cloud, DevOps, IT & Cybersecurity',
    era: 'Classic',
    summary: 'L1/L2 ticket resolution, hardware/OS troubleshooting, SLA tracking, and end-user support.',
    keywords: [
      'Technical Support',
      'Troubleshooting',
      'ITIL',
      'ServiceNow',
      'Active Directory',
      'Windows',
      'macOS',
      'Office 365',
      'SLA Management',
      'Ticketing System',
      'Remote Support',
      'Hardware',
      'Networking',
      'Communication',
    ],
  },

  // 5. QA, Testing & Automation (4 roles)
  {
    role: 'Manual QA / Software Tester',
    category: 'QA, Testing & Automation',
    era: 'Classic',
    summary: 'Test planning, functional and regression cycles, defect tracking, and release sign-off.',
    keywords: [
      'Manual Testing',
      'Test Cases',
      'Test Plan',
      'Regression Testing',
      'Smoke Testing',
      'Sanity Testing',
      'STLC',
      'SDLC',
      'JIRA',
      'Bug Reporting',
      'UAT',
      'API Testing',
      'Postman',
      'SQL',
    ],
  },
  {
    role: 'Automation Test Engineer (Selenium / Playwright / Cypress)',
    category: 'QA, Testing & Automation',
    era: 'Evergreen',
    summary: 'Automated UI/API test suites, Page Object frameworks, and CI regression pipelines.',
    keywords: [
      'Selenium',
      'Playwright',
      'Cypress',
      'Java',
      'TypeScript',
      'Python',
      'TestNG',
      'JUnit',
      'Page Object Model',
      'API Testing',
      'Postman',
      'CI/CD',
      'Jenkins',
      'Git',
    ],
  },
  {
    role: 'Performance Test Engineer (JMeter / LoadRunner)',
    category: 'QA, Testing & Automation',
    era: 'Classic',
    summary: 'Load, stress, endurance testing, bottleneck analysis, and SLA throughput validation.',
    keywords: [
      'JMeter',
      'LoadRunner',
      'k6',
      'Performance Testing',
      'Load Testing',
      'Stress Testing',
      'Throughput',
      'Latency',
      'APM',
      'Dynatrace',
      'Grafana',
      'SQL',
      'Bottleneck Analysis',
      'Reporting',
    ],
  },
  {
    role: 'SDET (Software Development Engineer in Test)',
    category: 'QA, Testing & Automation',
    era: 'Modern',
    summary: 'Engineering test harnesses, contract tests, mocks, and quality gates inside CI/CD.',
    keywords: [
      'SDET',
      'Java',
      'TypeScript',
      'Python',
      'Playwright',
      'Selenium',
      'Rest Assured',
      'Contract Testing',
      'CI/CD',
      'Docker',
      'GitHub Actions',
      'Unit Testing',
      'Mocking',
      'System Design',
    ],
  },

  // 6. Design, Product & Creative (8 roles)
  {
    role: 'UI/UX & Product Designer',
    category: 'Design, Product & Creative',
    era: 'Evergreen',
    summary: 'Human-centered UX research, interactive prototypes, accessibility, and design systems.',
    keywords: [
      'Figma',
      'User Research',
      'Wireframing',
      'Prototyping',
      'Design Systems',
      'Usability Testing',
      'Information Architecture',
      'Accessibility',
      'Responsive Design',
      'User Flows',
      'Interaction Design',
      'Adobe XD',
    ],
  },
  {
    role: 'Product Manager / Associate Product Manager',
    category: 'Design, Product & Creative',
    era: 'Evergreen',
    summary: 'Discovery, PRDs, roadmap prioritization, metrics tracking, and cross-functional launches.',
    keywords: [
      'Product Management',
      'Product Roadmap',
      'PRD',
      'User Research',
      'OKRs',
      'KPIs',
      'A/B Testing',
      'SQL',
      'Agile',
      'Go-to-Market',
      'Prioritization',
      'Analytics',
      'Stakeholder Management',
      'Mixpanel',
    ],
  },
  {
    role: 'Scrum Master / Agile Coach',
    category: 'Design, Product & Creative',
    era: 'Evergreen',
    summary: 'Facilitating Scrum ceremonies, removing impediments, and elevating agile team maturity.',
    keywords: [
      'Scrum Master',
      'Agile',
      'Scrum',
      'Kanban',
      'Sprint Planning',
      'Retrospectives',
      'Backlog Refinement',
      'JIRA',
      'Confluence',
      'CSM',
      'SAFe',
      'Velocity',
      'Impediment Removal',
      'Coaching',
    ],
  },
  {
    role: 'Project Manager / PMO (PMP / PRINCE2)',
    category: 'Design, Product & Creative',
    era: 'Classic',
    summary: 'End-to-end scope, budget, schedule, risk governance, and executive status reporting.',
    keywords: [
      'Project Management',
      'PMP',
      'PRINCE2',
      'PMO',
      'Risk Management',
      'Budgeting',
      'Resource Planning',
      'MS Project',
      'Stakeholder Management',
      'RAID Log',
      'Change Management',
      'KPIs',
      'Executive Reporting',
      'Governance',
    ],
  },
  {
    role: 'Graphic Designer / Brand Designer',
    category: 'Design, Product & Creative',
    era: 'Classic',
    summary: 'Visual identity systems, print/digital collaterals, typography, and brand guidelines.',
    keywords: [
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Adobe InDesign',
      'Figma',
      'Typography',
      'Brand Identity',
      'Logo Design',
      'Color Theory',
      'Print Design',
      'Social Media Creatives',
      'Layout Design',
      'Packaging',
      'Canva',
      'Visual Storytelling',
    ],
  },
  {
    role: 'Video Editor / Motion Graphics Designer',
    category: 'Design, Product & Creative',
    era: 'Evergreen',
    summary: 'Long/short-form video editing, motion typography, sound mixing, and color grading.',
    keywords: [
      'Premiere Pro',
      'After Effects',
      'DaVinci Resolve',
      'Motion Graphics',
      'Color Grading',
      'Sound Design',
      'Storyboarding',
      '2D Animation',
      'Keyframing',
      'Short-Form Video',
      'YouTube',
      'Reels',
      'Audio Sync',
      'Visual Effects',
    ],
  },
  {
    role: 'Technical Writer / Documentation Specialist',
    category: 'Design, Product & Creative',
    era: 'Evergreen',
    summary: 'Developer docs, API references, user manuals, release notes, and docs-as-code workflows.',
    keywords: [
      'Technical Writing',
      'API Documentation',
      'OpenAPI',
      'Swagger',
      'Markdown',
      'Docs-as-Code',
      'Git',
      'Confluence',
      'Information Architecture',
      'User Guides',
      'Release Notes',
      'DITA',
      'Content Editing',
      'Postman',
    ],
  },
  {
    role: 'Content Writer / Copywriter',
    category: 'Design, Product & Creative',
    era: 'Evergreen',
    summary: 'Conversion copywriting, SEO articles, landing pages, brand voice, and editorial calendars.',
    keywords: [
      'Copywriting',
      'Content Writing',
      'SEO Writing',
      'Brand Voice',
      'Storytelling',
      'Landing Pages',
      'Blogging',
      'Editorial Calendar',
      'Research',
      'Proofreading',
      'Email Copy',
      'Social Media Copy',
      'CMS',
      'WordPress',
    ],
  },

  // 7. Marketing, Growth & Sales (7 roles)
  {
    role: 'Digital Marketing & SEO Specialist',
    category: 'Marketing, Growth & Sales',
    era: 'Evergreen',
    summary: 'Organic search growth, technical SEO audits, analytics, and multi-channel campaigns.',
    keywords: [
      'SEO',
      'Google Analytics',
      'Google Ads',
      'Meta Ads',
      'Keyword Research',
      'On-Page SEO',
      'Technical SEO',
      'Schema Markup',
      'Content Strategy',
      'Conversion Rate Optimization',
      'A/B Testing',
      'Search Console',
    ],
  },
  {
    role: 'Performance Marketing / Paid Media Specialist (Google & Meta Ads)',
    category: 'Marketing, Growth & Sales',
    era: 'Modern',
    summary: 'Profitable paid acquisition across Search, Meta, LinkedIn, ROAS tracking, and CRO.',
    keywords: [
      'Google Ads',
      'Meta Ads',
      'Performance Marketing',
      'PPC',
      'ROAS',
      'CAC',
      'CPA',
      'LinkedIn Ads',
      'Retargeting',
      'Google Tag Manager',
      'GA4',
      'A/B Testing',
      'Funnel Optimization',
      'Attribution',
    ],
  },
  {
    role: 'Social Media Manager / Content Strategist',
    category: 'Marketing, Growth & Sales',
    era: 'Evergreen',
    summary: 'Organic audience growth, content calendars, community management, and campaign reporting.',
    keywords: [
      'Social Media Marketing',
      'Content Strategy',
      'Instagram',
      'LinkedIn',
      'YouTube',
      'Content Calendar',
      'Community Management',
      'Engagement Rate',
      'Influencer Marketing',
      'Canva',
      'Copywriting',
      'Analytics',
      'Trend Research',
      'Brand Awareness',
    ],
  },
  {
    role: 'Business Development Executive / Sales Manager',
    category: 'Marketing, Growth & Sales',
    era: 'Classic',
    summary: 'Pipeline generation, client pitching, territory growth, negotiation, and revenue targets.',
    keywords: [
      'Business Development',
      'Lead Generation',
      'Sales Pipeline',
      'Cold Calling',
      'Negotiation',
      'Client Acquisition',
      'Revenue Growth',
      'Quota Attainment',
      'CRM',
      'Proposal Writing',
      'Relationship Management',
      'Market Research',
      'Forecasting',
      'Closing',
    ],
  },
  {
    role: 'Inside Sales / Account Executive (SaaS / B2B)',
    category: 'Marketing, Growth & Sales',
    era: 'Modern',
    summary: 'Full-cycle B2B SaaS selling, discovery calls, product demos, and ARR expansion.',
    keywords: [
      'B2B Sales',
      'SaaS',
      'ARR',
      'MRR',
      'Outbound Prospecting',
      'Discovery Calls',
      'Product Demo',
      'Salesforce',
      'HubSpot',
      'MEDDIC',
      'Pipeline Management',
      'Quota Attainment',
      'Contract Negotiation',
      'Closing',
    ],
  },
  {
    role: 'Customer Success Manager / Account Manager',
    category: 'Marketing, Growth & Sales',
    era: 'Evergreen',
    summary: 'Onboarding, adoption, renewals, upsells, churn prevention, and executive QBRs.',
    keywords: [
      'Customer Success',
      'Account Management',
      'Onboarding',
      'Retention',
      'Churn Reduction',
      'Renewals',
      'Upselling',
      'QBR',
      'NPS',
      'CSAT',
      'CRM',
      'Gainsight',
      'Relationship Building',
      'Escalation Management',
    ],
  },
  {
    role: 'CRM / HubSpot / Marketing Automation Specialist',
    category: 'Marketing, Growth & Sales',
    era: 'Modern',
    summary: 'Lifecycle email flows, lead scoring, attribution pipelines, and CRM data hygiene.',
    keywords: [
      'HubSpot',
      'Salesforce',
      'Marketing Automation',
      'Lead Scoring',
      'Email Marketing',
      'Lifecycle Campaigns',
      'Marketo',
      'Segmentation',
      'Workflows',
      'Attribution',
      'GA4',
      'Data Hygiene',
      'A/B Testing',
      'CRM',
    ],
  },

  // 8. Finance, Accounting, HR & Operations (10 roles)
  {
    role: 'Accountant / Chartered Accountant (Tally / GST / Audit)',
    category: 'Finance, Accounting, HR & Operations',
    era: 'Classic',
    summary: 'Bookkeeping, statutory audits, GST/TDS filings, reconciliation, and financial statements.',
    keywords: [
      'Tally',
      'GST',
      'TDS',
      'Income Tax',
      'Accounting',
      'Financial Statements',
      'Balance Sheet',
      'Reconciliation',
      'Audit',
      'Accounts Payable',
      'Accounts Receivable',
      'Excel',
      'QuickBooks',
      'SAP FICO',
    ],
  },
  {
    role: 'Financial Analyst / FP&A',
    category: 'Finance, Accounting, HR & Operations',
    era: 'Evergreen',
    summary: 'Budgeting, rolling forecasts, variance analysis, unit economics, and financial modeling.',
    keywords: [
      'Financial Modeling',
      'FP&A',
      'Budgeting',
      'Forecasting',
      'Variance Analysis',
      'Excel',
      'DCF',
      'P&L',
      'Cash Flow',
      'SQL',
      'Power BI',
      'Unit Economics',
      'Reporting',
      'Valuation',
    ],
  },
  {
    role: 'Investment Banking / Equity Research Analyst',
    category: 'Finance, Accounting, HR & Operations',
    era: 'Evergreen',
    summary: 'Valuation modeling, M&A pitch books, comparable analysis, and institutional research.',
    keywords: [
      'Valuation',
      'DCF',
      'Comparable Analysis',
      'LBO',
      'M&A',
      'Financial Modeling',
      'Equity Research',
      'Pitch Books',
      'Bloomberg',
      'Excel',
      'Capital Markets',
      'Due Diligence',
      'Industry Research',
      'PowerPoint',
    ],
  },
  {
    role: 'HR Executive / Talent Acquisition / Recruiter',
    category: 'Finance, Accounting, HR & Operations',
    era: 'Evergreen',
    summary: 'End-to-end sourcing, screening, interview scheduling, offer closure, and onboarding.',
    keywords: [
      'Talent Acquisition',
      'Recruitment',
      'Boolean Search',
      'LinkedIn Recruiter',
      'Naukri',
      'ATS',
      'Candidate Screening',
      'Interview Coordination',
      'Onboarding',
      'Employee Engagement',
      'HR Policies',
      'Offer Negotiation',
      'Employer Branding',
      'HRIS',
    ],
  },
  {
    role: 'Payroll & HR Operations Specialist',
    category: 'Finance, Accounting, HR & Operations',
    era: 'Classic',
    summary: 'Payroll processing, statutory compliance (PF/ESI/PT), attendance, and HRIS administration.',
    keywords: [
      'Payroll',
      'HR Operations',
      'PF',
      'ESI',
      'TDS',
      'Statutory Compliance',
      'Attendance Management',
      'Leave Management',
      'HRIS',
      'Full and Final Settlement',
      'Excel',
      'Employee Records',
      'Labor Laws',
      'Audit',
    ],
  },
  {
    role: 'Operations Manager / Supply Chain Analyst',
    category: 'Finance, Accounting, HR & Operations',
    era: 'Evergreen',
    summary: 'Process excellence, SLA optimization, demand planning, inventory turnover, and cost control.',
    keywords: [
      'Operations Management',
      'Supply Chain',
      'Process Optimization',
      'Six Sigma',
      'Lean',
      'KPIs',
      'SLA',
      'Vendor Management',
      'Demand Planning',
      'Inventory Control',
      'ERP',
      'Excel',
      'Cost Reduction',
      'Forecasting',
    ],
  },
  {
    role: 'Logistics / Procurement / Inventory Executive',
    category: 'Finance, Accounting, HR & Operations',
    era: 'Classic',
    summary: 'Purchase orders, vendor negotiation, warehouse dispatch, freight tracking, and stock accuracy.',
    keywords: [
      'Procurement',
      'Logistics',
      'Inventory Management',
      'Purchase Orders',
      'Vendor Negotiation',
      'Warehouse Operations',
      'Dispatch',
      'Freight Management',
      'Stock Reconciliation',
      'SAP MM',
      'ERP',
      'Excel',
      'Cost Control',
      'Documentation',
    ],
  },
  {
    role: 'Administrative Assistant / Executive Assistant',
    category: 'Finance, Accounting, HR & Operations',
    era: 'Classic',
    summary: 'Calendar/travel coordination, executive correspondence, records, and office operations.',
    keywords: [
      'Calendar Management',
      'Travel Coordination',
      'MS Office',
      'Excel',
      'PowerPoint',
      'Scheduling',
      'Meeting Minutes',
      'Office Administration',
      'Correspondence',
      'Vendor Coordination',
      'Record Keeping',
      'Confidentiality',
      'Time Management',
      'Communication',
    ],
  },
  {
    role: 'Customer Support / BPO / Voice & Non-Voice Executive',
    category: 'Finance, Accounting, HR & Operations',
    era: 'Classic',
    summary: 'Inbound/outbound resolution, CSAT, FCR, SLA adherence, and CRM ticket documentation.',
    keywords: [
      'Customer Support',
      'BPO',
      'Voice Process',
      'Chat Support',
      'Email Support',
      'CSAT',
      'First Call Resolution',
      'AHT',
      'SLA',
      'Escalation Handling',
      'CRM',
      'Zendesk',
      'Typing Speed',
      'Communication',
    ],
  },
  {
    role: 'Legal Counsel / Compliance / Contract Manager',
    category: 'Finance, Accounting, HR & Operations',
    era: 'Evergreen',
    summary: 'Contract drafting, redlining, regulatory compliance, risk mitigation, and corporate governance.',
    keywords: [
      'Contract Management',
      'Drafting',
      'Redlining',
      'MSA',
      'NDA',
      'SLA',
      'Regulatory Compliance',
      'Corporate Governance',
      'Risk Assessment',
      'Due Diligence',
      'Intellectual Property',
      'GDPR',
      'Negotiation',
      'Legal Research',
    ],
  },

  // 9. Core Engineering, Science, Healthcare & Education (8 roles)
  {
    role: 'Mechanical Engineer (CAD / SolidWorks / AutoCAD)',
    category: 'Core Engineering, Science, Healthcare & Education',
    era: 'Classic',
    summary: '3D product modeling, GD&T drawings, FEA simulation, prototyping, and manufacturing handoff.',
    keywords: [
      'AutoCAD',
      'SolidWorks',
      'CATIA',
      'CAD',
      'GD&T',
      'ANSYS',
      'FEA',
      '3D Modeling',
      'BOM',
      'DFM',
      'Sheet Metal',
      'Prototyping',
      'Manufacturing',
      'Quality Control',
    ],
  },
  {
    role: 'Civil / Structural Engineer (AutoCAD / Revit / Estimation)',
    category: 'Core Engineering, Science, Healthcare & Education',
    era: 'Classic',
    summary: 'Structural analysis, BIM drafting, BOQ estimation, site supervision, and code compliance.',
    keywords: [
      'AutoCAD',
      'Revit',
      'STAAD Pro',
      'ETABS',
      'BIM',
      'BOQ',
      'Estimation',
      'Structural Analysis',
      'Site Supervision',
      'Concrete Design',
      'IS Codes',
      'Quantity Surveying',
      'MS Project',
      'Quality Assurance',
    ],
  },
  {
    role: 'Electrical / Electronics Engineer (PLC / SCADA / PCB)',
    category: 'Core Engineering, Science, Healthcare & Education',
    era: 'Classic',
    summary: 'Industrial automation, circuit/PCB layout, power distribution, testing, and safety standards.',
    keywords: [
      'PLC',
      'SCADA',
      'PCB Design',
      'AutoCAD Electrical',
      'MATLAB',
      'Simulink',
      'Circuit Design',
      'Power Systems',
      'Control Systems',
      'HVAC',
      'Commissioning',
      'Troubleshooting',
      'Embedded C',
      'Safety Standards',
    ],
  },
  {
    role: 'Healthcare / Clinical / Registered Nurse',
    category: 'Core Engineering, Science, Healthcare & Education',
    era: 'Classic',
    summary: 'Patient care, triage, medication administration, EHR documentation, and clinical safety.',
    keywords: [
      'Patient Care',
      'Clinical Assessment',
      'Medication Administration',
      'EHR',
      'EMR',
      'BLS',
      'ACLS',
      'Vital Signs',
      'Triage',
      'Infection Control',
      'IV Therapy',
      'Care Planning',
      'HIPAA',
      'ICU',
    ],
  },
  {
    role: 'Pharmacist / Life Sciences / Clinical Research',
    category: 'Core Engineering, Science, Healthcare & Education',
    era: 'Classic',
    summary: 'GCP compliance, pharmacovigilance, clinical trials, regulatory filings, and QA documentation.',
    keywords: [
      'Clinical Research',
      'Pharmacovigilance',
      'GCP',
      'GMP',
      'SOP',
      'Clinical Trials',
      'Regulatory Affairs',
      'Drug Safety',
      'Quality Assurance',
      'Dispensing',
      'Medication Therapy',
      'EDC',
      'Documentation',
      'Compliance',
    ],
  },
  {
    role: 'Teacher / Lecturer / Academic Faculty',
    category: 'Core Engineering, Science, Healthcare & Education',
    era: 'Classic',
    summary: 'Curriculum design, classroom delivery, student assessment, mentoring, and academic research.',
    keywords: [
      'Curriculum Development',
      'Lesson Planning',
      'Classroom Management',
      'Student Assessment',
      'Pedagogy',
      'Mentoring',
      'LMS',
      'EdTech',
      'Differentiated Instruction',
      'Academic Research',
      'Public Speaking',
      'Parent Communication',
      'Exam Preparation',
      'Grading',
    ],
  },
  {
    role: 'Real Estate / Property Consultant',
    category: 'Core Engineering, Science, Healthcare & Education',
    era: 'Evergreen',
    summary: 'Client advisory, property valuations, site visits, deal negotiation, and RERA compliance.',
    keywords: [
      'Real Estate',
      'Property Sales',
      'Lead Generation',
      'Site Visits',
      'Negotiation',
      'Client Advisory',
      'Market Valuation',
      'RERA',
      'CRM',
      'Residential Sales',
      'Commercial Leasing',
      'Closing',
      'Brokerage',
      'Relationship Management',
    ],
  },
  {
    role: 'Fresh Graduate / Intern (Non-Tech / General)',
    category: 'Core Engineering, Science, Healthcare & Education',
    era: 'Evergreen',
    summary: 'Campus-ready general resume covering internships, coursework, communication, and leadership.',
    keywords: [
      'Communication',
      'Microsoft Excel',
      'PowerPoint',
      'Research',
      'Teamwork',
      'Problem Solving',
      'Time Management',
      'Data Analysis',
      'Internship',
      'Projects',
      'Leadership',
      'Presentation',
      'Adaptability',
      'Documentation',
    ],
  },
];

export const ROLE_KEYWORD_DATABASE: Record<string, string[]> = Object.fromEntries(
  ROLE_BENCHMARK_CATALOG.map((item) => [item.role, item.keywords])
);

export function getRoleBenchmark(roleName: string): RoleBenchmark | undefined {
  return ROLE_BENCHMARK_CATALOG.find((item) => item.role === roleName);
}

// Broad dictionary used to extract high-signal skills from arbitrary pasted Job Descriptions
const GLOBAL_TECH_AND_CAREER_SKILLS: string[] = [
  'Python',
  'Java',
  'JavaScript',
  'TypeScript',
  'C++',
  'C#',
  '.NET',
  'ASP.NET Core',
  'Go',
  'Golang',
  'Rust',
  'PHP',
  'Laravel',
  'Ruby',
  'Ruby on Rails',
  'Kotlin',
  'Swift',
  'SwiftUI',
  'Dart',
  'COBOL',
  'ABAP',
  'Apex',
  'React',
  'React Native',
  'Flutter',
  'Next.js',
  'Angular',
  'Vue',
  'Node.js',
  'Express',
  'FastAPI',
  'Django',
  'Flask',
  'Spring Boot',
  'Hibernate',
  'GraphQL',
  'gRPC',
  'REST API',
  'RESTful APIs',
  'Microservices',
  'HTML5',
  'CSS3',
  'Tailwind CSS',
  'Redux',
  'WordPress',
  'SQL',
  'PL/SQL',
  'PostgreSQL',
  'MySQL',
  'SQL Server',
  'MongoDB',
  'Redis',
  'Elasticsearch',
  'Oracle',
  'DB2',
  'SQLAlchemy',
  'Prisma',
  'Snowflake',
  'Databricks',
  'Apache Spark',
  'PySpark',
  'dbt',
  'Airflow',
  'AWS',
  'Azure',
  'GCP',
  'EC2',
  'S3',
  'Lambda',
  'RDS',
  'Docker',
  'Kubernetes',
  'Helm',
  'ArgoCD',
  'GitOps',
  'Terraform',
  'Jenkins',
  'GitHub Actions',
  'CI/CD',
  'Linux',
  'Windows Server',
  'Active Directory',
  'VMware',
  'Git',
  'GitHub',
  'RabbitMQ',
  'Kafka',
  'JIRA',
  'Confluence',
  'Agile',
  'Scrum',
  'Kanban',
  'Unit Testing',
  'JUnit',
  'Jest',
  'PyTest',
  'Selenium',
  'Playwright',
  'Cypress',
  'JMeter',
  'LoadRunner',
  'SDET',
  'Postman',
  'Swagger',
  'OpenAPI',
  'SAP',
  'S/4HANA',
  'Salesforce',
  'LWC',
  'ServiceNow',
  'ITSM',
  'ITIL',
  'SIEM',
  'Splunk',
  'OWASP Top 10',
  'Burp Suite',
  'CCNA',
  'BGP',
  'OSPF',
  'Firewall',
  'VPN',
  'SRE',
  'Prometheus',
  'Grafana',
  'OpenTelemetry',
  'Machine Learning',
  'Deep Learning',
  'MLOps',
  'MLflow',
  'NLP',
  'Computer Vision',
  'OpenCV',
  'LLM',
  'Generative AI',
  'RAG',
  'LangChain',
  'Prompt Engineering',
  'TensorFlow',
  'PyTorch',
  'Scikit-learn',
  'Pandas',
  'NumPy',
  'Power BI',
  'Tableau',
  'Excel',
  'ETL',
  'Informatica',
  'Data Warehouse',
  'Data Structures',
  'Algorithms',
  'System Design',
  'OAuth',
  'JWT',
  'Unity',
  'Unreal Engine',
  'Figma',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'Premiere Pro',
  'After Effects',
  'Wireframing',
  'Prototyping',
  'Design Systems',
  'User Research',
  'Product Management',
  'OKRs',
  'KPIs',
  'PMP',
  'Six Sigma',
  'SEO',
  'Google Analytics',
  'GA4',
  'Google Ads',
  'Meta Ads',
  'HubSpot',
  'Search Console',
  'Content Strategy',
  'Copywriting',
  'Conversion Optimization',
  'Technical Writing',
  'Tally',
  'GST',
  'TDS',
  'Financial Modeling',
  'FP&A',
  'Valuation',
  'Talent Acquisition',
  'Payroll',
  'HRIS',
  'Supply Chain',
  'Procurement',
  'Inventory Management',
  'AutoCAD',
  'SolidWorks',
  'Revit',
  'BIM',
  'PLC',
  'SCADA',
  'PCB Design',
  'Patient Care',
  'Clinical Research',
  'Pharmacovigilance',
  'GCP',
  'Curriculum Development',
  'B2B Sales',
  'SaaS',
  'Customer Success',
  'Contract Management',
  'Communication',
  'Problem Solving',
];

const ACTION_VERBS = [
  'architected',
  'spearheaded',
  'optimized',
  'engineered',
  'scaled',
  'implemented',
  'developed',
  'designed',
  'reduced',
  'increased',
  'accelerated',
  'automated',
  'refactored',
  'delivered',
  'integrated',
  'streamlined',
  'mentored',
  'managed',
  'built',
  'launched',
  'coordinated',
  'negotiated',
  'analyzed',
  'audited',
  'trained',
  'resolved',
  'prepared',
  'forecasted',
  'supervised',
  'executed',
];

const STANDARD_SECTIONS: { label: string; patterns: string[] }[] = [
  { label: 'Summary', patterns: ['summary', 'profile', 'objective', 'about me'] },
  { label: 'Skills', patterns: ['skills', 'technical skills', 'technologies', 'tech stack', 'core competencies'] },
  { label: 'Experience', patterns: ['experience', 'work history', 'employment', 'internship'] },
  { label: 'Projects', patterns: ['projects', 'key projects', 'personal projects', 'academic projects', 'achievements'] },
  { label: 'Education', patterns: ['education', 'academic', 'university', 'degree', 'b.tech', 'mca', 'b.e', 'mba', 'b.com', 'b.sc'] },
];

export function extractJDKeywords(jobDescription: string): string[] {
  const safeJD = jobDescription.slice(0, 30000);
  const jdLower = safeJD.toLowerCase();
  const detected: string[] = [];
  const seenLower = new Set<string>();

  for (const skill of GLOBAL_TECH_AND_CAREER_SKILLS) {
    const lower = skill.toLowerCase();
    // Avoid partial false matches for short tokens like "go" or "c++"
    const escaped = lower.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
    if (regex.test(jdLower) && !seenLower.has(lower)) {
      detected.push(skill);
      seenLower.add(lower);
    }
  }

  // Fallback: extract capitalized technical terms or acronyms from JD if dictionary matches < 6
  if (detected.length < 6) {
    const extraMatches = safeJD.match(/\b[A-Z][A-Za-z0-9+#.-]{2,18}\b/g) || [];
    const ignoreList = new Set([
      'The',
      'And',
      'For',
      'With',
      'You',
      'Your',
      'Our',
      'Are',
      'Will',
      'Must',
      'Should',
      'Experience',
      'Skills',
      'Role',
      'Team',
      'Work',
      'Job',
      'Company',
      'Candidate',
      'Responsibilities',
      'Requirements',
      'Qualifications',
      'Benefits',
      'Hyderabad',
      'India',
      'Bangalore',
      'Bengaluru',
      'Required',
      'Preferred',
      'Strong',
      'Good',
    ]);
    for (const token of extraMatches) {
      const clean = token.replace(/[.,;:]+$/, '');
      if (clean.length >= 2 && !ignoreList.has(clean) && !seenLower.has(clean.toLowerCase())) {
        detected.push(clean);
        seenLower.add(clean.toLowerCase());
        if (detected.length >= 16) break;
      }
    }
  }

  return detected.slice(0, 18);
}

function analyzeCore(
  resumeTextInput: string,
  targetKeywords: string[],
  mode: 'role' | 'jd',
  contextLabel: string
): ATSAnalysisResult {
  const resumeText = resumeTextInput.slice(0, 30000);
  const textLower = resumeText.toLowerCase();
  const words = resumeText.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  // 1. Keyword matching
  const matchedKeywords: string[] = [];
  const missingKeywords: string[] = [];

  targetKeywords.forEach((kw) => {
    const escaped = kw.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i');
    if (regex.test(textLower) || (kw.length > 4 && textLower.includes(kw.toLowerCase()))) {
      matchedKeywords.push(kw);
    } else {
      missingKeywords.push(kw);
    }
  });

  const keywordMatchPercent =
    targetKeywords.length > 0 ? (matchedKeywords.length / targetKeywords.length) * 100 : 50;

  // 2. Quantified impact metrics (STAR format)
  const metricRegex = /\b(\d+[\.,]?\d*[%kKmMxX+]|\$\d+|\₹\d+|\d+\+\s*(?:years|yrs|projects|apis|users|issues|clients))\b/gi;
  const metricsMatches = resumeText.match(metricRegex) || [];
  const metricsCount = metricsMatches.length;

  // 3. Action verbs
  const actionVerbsFound = ACTION_VERBS.filter((verb) => textLower.includes(verb));

  // 4. Section completeness & contact signals
  const sectionsFound: string[] = [];
  const missingSections: string[] = [];

  STANDARD_SECTIONS.forEach((sec) => {
    if (sec.patterns.some((p) => textLower.includes(p))) {
      sectionsFound.push(sec.label);
    } else {
      missingSections.push(sec.label);
    }
  });

  const hasEmail = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(resumeText);
  const hasLinkedInOrGitHub = /linkedin\.com|github\.com/i.test(resumeText);
  const hasContactSignals = hasEmail && hasLinkedInOrGitHub;

  // 5. Strengths & risks
  const strengths: string[] = [];
  const risks: string[] = [];

  if (wordCount < 150) {
    risks.push(
      `Resume is too brief (${wordCount} words). Target 380–750 words for strong single-page ATS keyword context.`
    );
  } else if (wordCount > 1100) {
    risks.push(
      `Resume is long (${wordCount} words). Tighten bullets so recruiters can scan top impact within 7 seconds.`
    );
  } else {
    strengths.push(`Optimal word length (${wordCount} words) for fast recruiter & ATS parsing.`);
  }

  if (targetKeywords.length > 0) {
    if (matchedKeywords.length >= targetKeywords.length * 0.65) {
      strengths.push(
        `Strong ${mode === 'jd' ? 'Job Description' : contextLabel} keyword alignment (${matchedKeywords.length}/${targetKeywords.length} matched).`
      );
    } else {
      risks.push(
        `Low ${mode === 'jd' ? 'Job Description' : 'role'} keyword match (${matchedKeywords.length}/${targetKeywords.length}). Missing core terms reduce ATS ranking.`
      );
    }
  } else {
    risks.push('Could not extract specific technical skills from the pasted Job Description. Include the Skills/Requirements section of the JD.');
  }

  if (metricsCount >= 4) {
    strengths.push(
      `Strong quantified impact (${metricsCount} metrics detected) proving measurable engineering/business results.`
    );
  } else {
    risks.push(
      'Too few quantified metrics (add %, latency reductions, user counts, or scale figures to bullets).'
    );
  }

  if (actionVerbsFound.length >= 4) {
    strengths.push(
      `Active ownership verbs detected (${actionVerbsFound.slice(0, 4).join(', ')}).`
    );
  } else {
    risks.push(
      'Weak action verbs. Start bullets with "Architected", "Engineered", "Automated", or "Optimized".'
    );
  }

  if (missingSections.length === 0) {
    strengths.push('All 5 standard ATS sections detected (Summary, Skills, Experience, Projects, Education).');
  } else {
    risks.push(`Missing or unlabeled standard ATS sections: ${missingSections.join(', ')}.`);
  }

  if (!hasContactSignals) {
    risks.push(
      'Ensure clickable email plus LinkedIn/GitHub URLs appear cleanly in the plain-text header (not inside header graphics).'
    );
  }

  // 6. Score Calculation (100-point weighted rubric)
  let score = Math.round(
    keywordMatchPercent * 0.45 +
      Math.min(metricsCount * 5, 20) +
      Math.min(actionVerbsFound.length * 3, 15) +
      (sectionsFound.length / STANDARD_SECTIONS.length) * 10 +
      (wordCount >= 220 && wordCount <= 950 ? 6 : 0) +
      (hasContactSignals ? 4 : 0)
  );

  score = Math.max(25, Math.min(score, 98));

  let grade: ATSAnalysisResult['grade'] = 'D (Critical ATS Issues)';
  if (score >= 85) grade = 'A+ (Interview Ready)';
  else if (score >= 70) grade = 'B (Good, Needs Optimization)';
  else if (score >= 50) grade = 'C (High Risk of Rejection)';

  return {
    mode,
    score,
    grade,
    matchedKeywords,
    missingKeywords,
    metricsCount,
    actionVerbsFound,
    sectionsFound,
    missingSections,
    hasContactSignals,
    wordCount,
    risks,
    strengths,
  };
}

export function scanResumeText(resumeText: string, targetRole: string): ATSAnalysisResult {
  const targetKeywords =
    ROLE_KEYWORD_DATABASE[targetRole] ||
    ROLE_KEYWORD_DATABASE['Fresher / Junior Software Engineer'];
  return analyzeCore(resumeText, targetKeywords, 'role', targetRole);
}

export function scanResumeVsJD(
  resumeText: string,
  jobDescription: string,
  fallbackRole = 'Full-Stack Developer (MERN / MEAN)'
): ATSAnalysisResult {
  const jdKeywords = extractJDKeywords(jobDescription);
  const keywordsToCheck =
    jdKeywords.length > 0
      ? jdKeywords
      : ROLE_KEYWORD_DATABASE[fallbackRole] || [];
  return analyzeCore(resumeText, keywordsToCheck, 'jd', 'Job Description');
}

const FREE_VISIBLE_SIGNAL_LIMIT = 3;
const MAX_LOCKED_PLACEHOLDERS = 15;

/**
 * Converts a full ATSAnalysisResult into a server-gated payload.
 * Only the top 3 missing signals include real details; items 4+ are redacted
 * to anonymous placeholders so hidden keywords/issues never appear in network
 * responses or browser DOM inspection.
 */
export function buildGatedATSResponse(
  result: ATSAnalysisResult,
  targetLabel: string,
  resumeText = ''
): GatedATSAnalysisResult {
  const allSignals: DetailedMissingSignal[] = [];
  const addedIds = new Set<string>();
  const addSignal = (signal: DetailedMissingSignal) => {
    if (addedIds.has(signal.id)) return;
    addedIds.add(signal.id);
    allSignals.push(signal);
  };

  const textLower = resumeText.toLowerCase();

  if (result.wordCount < 150) {
    addSignal({
      id: 'length-short',
      label: `Resume is too brief (${result.wordCount} words)`,
      category: 'Length & Density',
      impact: 'Critical',
      whyLowScore:
        'Short resumes lack enough keyword and context density for ATS ranking algorithms to validate your skills.',
      howToFix:
        'Expand experience and project bullets to 380–750 words using clear role-aligned outcomes.',
    });
  } else if (result.wordCount > 1100) {
    addSignal({
      id: 'length-long',
      label: `Resume is overly long (${result.wordCount} words)`,
      category: 'Length & Density',
      impact: 'High',
      whyLowScore:
        'Excessive text dilutes keyword prominence and causes recruiters to skim past core impact.',
      howToFix:
        'Tighten older or repetitive bullets so your strongest achievements fit crisply inside 1–2 pages.',
    });
  }

  if (result.metricsCount < 4) {
    addSignal({
      id: 'metrics-low',
      label: `Too few quantified metrics (${result.metricsCount} found)`,
      category: 'Impact & Metrics',
      impact: 'Critical',
      whyLowScore:
        'Quantified impact drives up to 20 points of this rubric. Duty-only bullets fail to prove measurable results.',
      howToFix:
        'Add concrete figures such as %, latency cut, revenue/savings, user scale, or tickets resolved to at least 4 bullets.',
    });
  }

  if (result.actionVerbsFound.length < 4) {
    addSignal({
      id: 'action-verbs-weak',
      label: `Low ownership action verbs (${result.actionVerbsFound.length} detected)`,
      category: 'Action Verbs',
      impact: 'High',
      whyLowScore:
        'Action verbs contribute up to 15 points and signal hands-on ownership during both ATS and recruiter screening.',
      howToFix:
        'Start bullets with decisive verbs like "Engineered", "Optimized", "Automated", "Delivered", or "Analyzed".',
    });
  }

  if (!result.hasContactSignals) {
    addSignal({
      id: 'contact-missing',
      label: 'Incomplete plain-text header signals',
      category: 'Header & Contact',
      impact: 'High',
      whyLowScore:
        'Missing a plain-text email or LinkedIn/GitHub link costs contact points and hurts recruiter verification.',
      howToFix:
        'Place your email, phone, and clickable LinkedIn/GitHub URL in the main text header—not inside icons or graphics.',
    });
  }

  result.missingSections.forEach((section, index) => {
    addSignal({
      id: `section-${index}`,
      label: `Missing ATS section: ${section}`,
      category: 'Structure & Sections',
      impact: section === 'Experience' || section === 'Skills' ? 'Critical' : 'High',
      whyLowScore: `Applicant tracking parsers look for a standard "${section}" heading to categorize your profile reliably.`,
      howToFix: `Add a plain, single-column heading labeled "${section}" with structured bullet entries underneath.`,
    });
  });

  const targetCount = result.matchedKeywords.length + result.missingKeywords.length;
  const keywordWeightPerTerm =
    targetCount > 0 ? Math.max(1, Math.round(45 / targetCount)) : 3;

  result.missingKeywords.forEach((kw, index) => {
    addSignal({
      id: `kw-${index}`,
      label: `Missing keyword: ${kw}`,
      category: 'Keyword Gap',
      impact: index < 3 ? 'Critical' : index < 8 ? 'High' : 'Medium',
      whyLowScore:
        result.mode === 'jd'
          ? `"${kw}" appears in the target Job Description and accounts for ~${keywordWeightPerTerm} ATS alignment points.`
          : `"${kw}" is a high-signal benchmark term for ${targetLabel} and accounts for ~${keywordWeightPerTerm} ATS alignment points.`,
      howToFix: `Add "${kw}" naturally in your Skills section and reference where you applied it inside a quantified bullet.`,
    });
  });

  // Deeper real ATS, formatting, impact, and role-readiness checks when full resume text is available
  if (resumeText.trim().length > 0) {
    if (!/%/.test(resumeText)) {
      addSignal({
        id: 'impact-percent',
        label: 'No percentage-based impact outcomes (%)',
        category: 'Impact & Metrics',
        impact: 'High',
        whyLowScore:
          'Recruiters prioritize relative improvements (e.g., 35% faster, 20% cost reduction) over unmeasured task lists.',
        howToFix:
          'Convert 2–3 key bullets into percentage outcomes showing before-and-after impact.',
      });
    }

    if (
      !/\b(users|requests|daily|monthly|customers|clients|records|transactions|tickets|orders|qps|rpm|hits|visits)\b/i.test(
        resumeText
      )
    ) {
      addSignal({
        id: 'impact-scale',
        label: 'Missing scale or volume indicators',
        category: 'Impact & Metrics',
        impact: 'High',
        whyLowScore:
          'Without user counts, traffic, or workload volume, hiring managers cannot gauge the size of systems or accounts you handled.',
        howToFix:
          'Mention concrete volume (e.g., "serving 10k+ monthly users", "handling 50k daily API calls").',
      });
    }

    if (
      !/\b(latency|uptime|sla|faster|reduced time|saved|ms|minutes|mins|hours|turnaround|throughput|response time)\b/i.test(
        resumeText
      )
    ) {
      addSignal({
        id: 'impact-speed',
        label: 'No efficiency, speed, or uptime metrics',
        category: 'Impact & Metrics',
        impact: 'Medium',
        whyLowScore:
          'Efficiency metrics prove business value by showing how much faster or more reliable a workflow became.',
        howToFix:
          'Add one speed/reliability result (e.g., "cut build time from 30 mins to 8 mins" or "99.9% uptime").',
      });
    }

    if (!/linkedin\.com/i.test(resumeText)) {
      addSignal({
        id: 'header-linkedin',
        label: 'Missing clickable LinkedIn profile URL',
        category: 'Header & Contact',
        impact: 'High',
        whyLowScore:
          'Over 80% of recruiters cross-check your LinkedIn profile after parsing your resume.',
        howToFix:
          'Add your full LinkedIn URL in plain text inside the top contact header.',
      });
    }

    if (!/github\.com|gitlab\.com|portfolio|behance|dribbble/i.test(resumeText)) {
      addSignal({
        id: 'header-portfolio',
        label: 'Missing GitHub or portfolio proof link',
        category: 'Header & Contact',
        impact: 'High',
        whyLowScore:
          'Hiring panels want direct proof of real work, repositories, or case studies alongside your resume.',
        howToFix:
          'Include a live GitHub, portfolio, or project demo link directly under your name.',
      });
    }

    if (!/(\+?\d[\d\s\-()]{8,16}\d)/.test(resumeText)) {
      addSignal({
        id: 'header-phone',
        label: 'No plain-text phone number detected',
        category: 'Header & Contact',
        impact: 'Medium',
        whyLowScore:
          'Missing or image-embedded phone numbers slow down recruiter outreach and callback scheduling.',
        howToFix:
          'Add your reachable mobile number in standard text format (e.g., +91 9XXXXXXXXX).',
      });
    }

    if (
      !/\b(hyderabad|bangalore|bengaluru|chennai|pune|mumbai|delhi|noida|gurgaon|india|remote|hybrid|relocat|usa|uk)\b/i.test(
        resumeText
      )
    ) {
      addSignal({
        id: 'header-location',
        label: 'Missing location or remote preference signal',
        category: 'Header & Contact',
        impact: 'Medium',
        whyLowScore:
          'ATS location filters often down-rank candidates whose city or remote availability cannot be parsed.',
        howToFix:
          'Include "City, State" (or "Open to Relocation / Remote") in the header line.',
      });
    }

    const passivePhrases = [
      'responsible for',
      'worked on',
      'helped with',
      'assisted in',
      'duties included',
      'team player',
      'hardworking',
      'self-motivated',
    ].filter((phrase) => textLower.includes(phrase));

    if (passivePhrases.length > 0) {
      addSignal({
        id: 'passive-phrases',
        label: `Weak filler phrases found (${passivePhrases.slice(0, 2).join(', ')})`,
        category: 'Action Verbs',
        impact: 'High',
        whyLowScore:
          'Generic phrases weaken perceived ownership and waste valuable space above the fold.',
        howToFix:
          'Replace filler phrasing with a direct action verb followed by the tool used and measured result.',
      });
    }

    const bulletLines = resumeText
      .split(/\r?\n/)
      .filter((line) => /^\s*[•\-\*▪▸]/.test(line)).length;
    if (bulletLines < 4) {
      addSignal({
        id: 'format-bullets',
        label: 'Low scannable bullet-point structure',
        category: 'Formatting & Readability',
        impact: 'High',
        whyLowScore:
          'Dense paragraphs hurt both ATS field extraction and the 7-second recruiter skim test.',
        howToFix:
          'Break experience and project descriptions into concise 1–2 line bullet points (3–5 per role).',
      });
    }

    const yearMatches = resumeText.match(/\b20\d{2}\b/g) || [];
    if (yearMatches.length < 2) {
      addSignal({
        id: 'format-dates',
        label: 'Unclear timeline dates (YYYY)',
        category: 'Formatting & Readability',
        impact: 'Medium',
        whyLowScore:
          'ATS systems calculate total years of experience from consistent role and education date ranges.',
        howToFix:
          'Use consistent "MMM YYYY – MMM YYYY" date ranges across Experience and Education entries.',
      });
    }

    if (!/\b(certif|certified|certification|coursera|udemy|nptel|aws certified|pmp|scrum master)\b/i.test(resumeText)) {
      addSignal({
        id: 'structure-certifications',
        label: 'No Certifications / Credentials section',
        category: 'Structure & Sections',
        impact: 'Medium',
        whyLowScore:
          'Role-relevant certifications act as trust anchors and boost recruiter search filters.',
        howToFix:
          'Add a compact Certifications section highlighting verified courses, badges, or licenses.',
      });
    }

    if (
      !/\b(test|testing|unit test|integration test|pytest|junit|jest|cypress|playwright|selenium|qa|audit)\b/i.test(
        resumeText
      )
    ) {
      addSignal({
        id: 'readiness-testing',
        label: 'Missing testing, QA, or validation evidence',
        category: 'Role Readiness',
        impact: 'High',
        whyLowScore:
          'Employers look for candidates who verify output quality rather than shipping untested work.',
        howToFix:
          'Add one bullet mentioning automated tests, QA verification, or error-rate reductions.',
      });
    }

    if (
      !/\b(ci\/cd|github actions|jenkins|gitlab ci|pipeline|deploy|deployment|automation|workflow)\b/i.test(
        resumeText
      )
    ) {
      addSignal({
        id: 'readiness-delivery',
        label: 'No CI/CD, deployment, or workflow automation signal',
        category: 'Role Readiness',
        impact: 'High',
        whyLowScore:
          'Modern teams screen for end-to-end delivery maturity and repeatable deployment habits.',
        howToFix:
          'Highlight how you deployed, automated, or streamlined releases (e.g., CI/CD, Docker, scripts).',
      });
    }

    if (
      !/\b(monitor|monitoring|logging|observability|prometheus|grafana|sentry|datadog|analytics|dashboard|kpi|reporting)\b/i.test(
        resumeText
      )
    ) {
      addSignal({
        id: 'readiness-observability',
        label: 'No monitoring, logging, or KPI tracking mentioned',
        category: 'Role Readiness',
        impact: 'Medium',
        whyLowScore:
          'Production-ready candidates mention how they track performance, errors, or business KPIs after launch.',
        howToFix:
          'Include a brief reference to logs, alerts, dashboards, or KPIs you tracked in production.',
      });
    }

    if (
      !/\b(security|oauth|jwt|auth|authentication|authorization|rbac|ssl|tls|encrypt|compliance|owasp|validation)\b/i.test(
        resumeText
      )
    ) {
      addSignal({
        id: 'readiness-security',
        label: 'Missing security, auth, or compliance context',
        category: 'Role Readiness',
        impact: 'Medium',
        whyLowScore:
          'Security, input validation, and access control are frequent recruiter screening keywords across roles.',
        howToFix:
          'Reference authentication, role-based access, validation, or compliance safeguards where applicable.',
      });
    }

    if (
      !/\b(agile|scrum|jira|sprint|cross-functional|stakeholder|code review|mentor|collaborat)\b/i.test(
        resumeText
      )
    ) {
      addSignal({
        id: 'readiness-collaboration',
        label: 'Missing agile or cross-functional collaboration cues',
        category: 'Role Readiness',
        impact: 'Medium',
        whyLowScore:
          'Recruiters look for evidence of working smoothly in structured teams, reviews, and sprint cycles.',
        howToFix:
          'Mention cross-functional teamwork, code reviews, Jira/sprint delivery, or stakeholder alignment.',
      });
    }

    if (
      !/\b(documentation|openapi|swagger|readme|architecture|system design|design doc|spec)\b/i.test(
        resumeText
      )
    ) {
      addSignal({
        id: 'readiness-docs',
        label: 'No architecture or documentation ownership highlighted',
        category: 'Role Readiness',
        impact: 'Medium',
        whyLowScore:
          'Documenting systems and specs separates mid-level builders from task-only contributors.',
        howToFix:
          'Call out API docs (Swagger/OpenAPI), SOPs, architecture diagrams, or system design contributions.',
      });
    }
  }

  const cappedSignals = allSignals.slice(0, FREE_VISIBLE_SIGNAL_LIMIT + MAX_LOCKED_PLACEHOLDERS);
  const visibleMissingSignals = cappedSignals.slice(0, FREE_VISIBLE_SIGNAL_LIMIT);
  const lockedSlice = cappedSignals.slice(FREE_VISIBLE_SIGNAL_LIMIT);

  const lockedPlaceholders: LockedMissingSignalPlaceholder[] = lockedSlice.map((item, idx) => ({
    id: `locked-${idx + FREE_VISIBLE_SIGNAL_LIMIT + 1}`,
    rank: idx + FREE_VISIBLE_SIGNAL_LIMIT + 1,
    category: item.category,
    impact: item.impact,
  }));

  const visibleRisks: string[] = [];
  if (result.score < 70) {
    visibleRisks.push(
      `Your resume scored ${result.score}/100 with ${cappedSignals.length} gap${
        cappedSignals.length === 1 ? '' : 's'
      } lowering your ${result.mode === 'jd' ? 'Job Description' : 'role benchmark'} alignment.`
    );
  }
  visibleMissingSignals.forEach((sig) => {
    visibleRisks.push(`${sig.label} — ${sig.whyLowScore}`);
  });

  return {
    mode: result.mode,
    score: result.score,
    grade: result.grade,
    matchedKeywords: result.matchedKeywords,
    metricsCount: result.metricsCount,
    actionVerbsFound: result.actionVerbsFound,
    sectionsFound: result.sectionsFound,
    hasContactSignals: result.hasContactSignals,
    wordCount: result.wordCount,
    strengths: result.strengths,
    visibleRisks,
    totalMissingCount: cappedSignals.length,
    visibleMissingSignals,
    lockedMissingCount: lockedPlaceholders.length,
    lockedPlaceholders,
  };
}
