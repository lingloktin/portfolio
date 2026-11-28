import ExpIconHku from "../assets/img/experience/hku.png";
import ExpIconSth from "../assets/img/experience/sth.png";
import ExpIconZense from "../assets/img/experience/zense.png";
import ExpIconGatech from "../assets/img/experience/gatech.png";

const ExperienceConst = [
    {
        year: "Nov 2025 – Present · Remote",
        shortName: "zense",
        iconUrl: ExpIconZense,
        title: "Zense AI",
        subtitle: "Senior Software Engineer",
        description: [
            "Gathered requirements, designed, and independently delivered a real-time online classroom system end-to-end, including backend, frontend, and automated grading",
            "Built a long-term memory system so the tutoring agent could retain context; authored tools in the platform's existing LLM function-calling system and refactored them onto a unified tool-type abstraction; added a Socratic learning mode that reshapes system prompts to guide rather than answer",
            "Extended the existing RAG pipeline to retrieve relevant knowledge from images as well as text — adding vision-AI descriptions, image-aware retrieval, and inline rendering — and hardened ingestion by re-hosting external images to S3 with URL filtering",
            "Set up the team's GitHub Actions CI/CD for automated builds, tests, and AWS deploys across dev and production; uses Cursor and Claude Code in day-to-day development; ran a structured security hardening programme on the multi-tenant NestJS platform for school compliance"
        ]
    },
    {
        year: "Aug 2023 – Nov 2025 · Hong Kong, On-site",
        shortName: "sth",
        iconUrl: ExpIconSth,
        title: "St. Teresa's Hospital",
        subtitle: "Programmer",
        description: [
            "Developed and supported internal web and mobile applications (React.js, React Native/Redux) and C# ASP.NET Core APIs, and managed SQL databases (data patching, schema updates, query optimisation) for operational systems at a private hospital",
            "Supported the Doctor Portal and the STH Website"
        ]
    }
];

const EducationConst = [
    {
        year: "2026 – 2027 (expected) · Online",
        shortName: "gatech",
        iconUrl: ExpIconGatech,
        title: "Georgia Institute of Technology",
        subtitle: "MSc Computer Science (AI / Interactive Intelligence), OMSCS",
        description: [
            "Specializing in Artificial Intelligence",
            "Completed coursework in Machine Learning for Trading, Computer Networks, and Introduction to Information Security",
            "Coursework covered Python financial time-series and trading models, computer networks and software-defined networking, and information security"
        ]
    },
    {
        year: "2018 – 2023 · Hong Kong",
        shortName: "hku",
        iconUrl: ExpIconHku,
        title: "The University of Hong Kong",
        subtitle: "BEng Computer Science",
        description: [
            "Final Year Project: Blockchain-Based Contract and Resume Verification Platform",
            "Designed smart contracts on the Polygon network to tokenize certifications and employment records, ensuring authenticity and tamper-proof verification",
            "Built a full-stack application with React.js for the frontend and Node.js/Express.js for the backend, integrating with a PostgreSQL database"
        ]
    }
];

export { ExperienceConst, EducationConst };
