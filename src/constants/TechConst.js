import TechIconJavascript from "../assets/img/skills/javascript.png";
import TechIconHtml from "../assets/img/skills/html.png";
import TechIconCss from "../assets/img/skills/css.png";
import TechIconReact from "../assets/img/skills/react.png";
import TechIconNode from "../assets/img/skills/node.png";
import TechIconEthereum from "../assets/img/skills/ethereum.png";
import TechIconWeb3 from "../assets/img/skills/web3.png";
import TechIconGanache from "../assets/img/skills/ganache.png";
import TechIconTruffle from "../assets/img/skills/truffle.png";
import TechIconPostgres from "../assets/img/skills/postgres.png";
import TechIconSql from "../assets/img/skills/sql.png";
import TechIconSolidity from "../assets/img/skills/solidity.png";
import TechIconExpress from "../assets/img/skills/express.png";
import TechIconPython from "../assets/img/skills/python.png";
import TechIconDotnetCore from "../assets/img/skills/dotnetcore.png";
import TechIconTypescript from "../assets/img/skills/typescript.svg";
import TechIconCsharp from "../assets/img/skills/csharp.svg";
import TechIconNext from "../assets/img/skills/nextjs.svg";
import TechIconNest from "../assets/img/skills/nestjs.svg";
import TechIconMysql from "../assets/img/skills/mysql.svg";
import TechIconRedis from "../assets/img/skills/redis.svg";
import TechIconDocker from "../assets/img/skills/docker.svg";
import TechIconGithubActions from "../assets/img/skills/githubactions.svg";
import TechIconAws from "../assets/img/skills/aws.svg";
import TechIconCloudflare from "../assets/img/skills/cloudflare.svg";
import TechIconSqlStack from "../assets/img/skills/sql.svg";
import TechIconAutomation from "../assets/img/skills/automation.svg";
import TechIconPipeline from "../assets/img/skills/pipeline.svg";
import TechIconLlm from "../assets/img/skills/llm.svg";
import TechIconRag from "../assets/img/skills/rag.svg";
import TechIconAgents from "../assets/img/skills/agents.svg";
import TechIconMemory from "../assets/img/skills/memory.svg";
import TechIconCursor from "../assets/img/skills/cursor.svg";
import TechIconClaude from "../assets/img/skills/claude.svg";
import TechIconGrokBot from "../assets/img/skills/grokbot.png";

const TechArea = {
  LANGUAGE: 0,
  FRONTEND: 1,
  BACKEND: 2,
  DATABASE: 3,
  SMART_CONTRACT: 4,
  MOBILE_APP: 5,
  GENERAL: 6,
  PLATFORM: 7,
  AI: 8,
};

const TechConst = {
  JAVASCRIPT: {
    text: "JavaScript",
    iconUrl: TechIconJavascript,
    area: TechArea.LANGUAGE,
  },
  PYTHON: {
    text: "Python",
    iconUrl: TechIconPython,
    area: TechArea.LANGUAGE,
  },
  REACT_NATIVE: {
    text: "React Native",
    iconUrl: TechIconReact,
    area: TechArea.MOBILE_APP,
  },
  HTML: {
    text: "HTML",
    iconUrl: TechIconHtml,
    area: TechArea.FRONTEND,
  },
  CSS: {
    text: "CSS",
    iconUrl: TechIconCss,
    area: TechArea.FRONTEND,
  },
  NODEJS: {
    text: "Node.js",
    iconUrl: TechIconNode,
    area: TechArea.BACKEND,
  },
  SOLIDITY: {
    text: "Solidity",
    shortName: "solidity",
    iconUrl: TechIconSolidity,
    area: TechArea.SMART_CONTRACT,
  },
  ETHEREUM: {
    text: "Ethereum",
    iconUrl: TechIconEthereum,
    area: TechArea.SMART_CONTRACT,
  },
  WEB3JS: {
    text: "Web3.js",
    iconUrl: TechIconWeb3,
    area: TechArea.GENERAL,
  },
  GANACHE: {
    text: "Ganache",
    iconUrl: TechIconGanache,
    area: TechArea.SMART_CONTRACT,
  },
  REACTJS: {
    text: "React",
    iconUrl: TechIconReact,
    area: TechArea.FRONTEND,
  },
  EXPRESS: {
    text: "Express.js",
    iconUrl: TechIconExpress,
    area: TechArea.BACKEND,
  },
  SQL: {
    text: "SQL",
    iconUrl: TechIconSql,
    area: TechArea.DATABASE,
  },
  POSTGRES: {
    text: "PostgreSQL",
    iconUrl: TechIconPostgres,
    area: TechArea.DATABASE,
  },
  TRUFFLE: {
    text: "Truffle",
    iconUrl: TechIconTruffle,
    area: TechArea.SMART_CONTRACT,
  },
  DOTNETCORE: {
    text: "C# ASP.NET Core",
    iconUrl: TechIconDotnetCore,
    area: TechArea.BACKEND,
  },
  TYPESCRIPT: {
    text: "TypeScript",
    iconUrl: TechIconTypescript,
    area: TechArea.LANGUAGE,
  },
  CSHARP: {
    text: "C#",
    iconUrl: TechIconCsharp,
    area: TechArea.LANGUAGE,
  },
  NEXTJS: {
    text: "Next.js",
    iconUrl: TechIconNext,
    area: TechArea.FRONTEND,
  },
  NESTJS: {
    text: "NestJS",
    iconUrl: TechIconNest,
    area: TechArea.BACKEND,
  },
  MYSQL: {
    text: "MySQL",
    iconUrl: TechIconMysql,
    area: TechArea.DATABASE,
  },
  REDIS: {
    text: "Redis",
    iconUrl: TechIconRedis,
    area: TechArea.DATABASE,
  },
  DOCKER: {
    text: "Docker",
    iconUrl: TechIconDocker,
    area: TechArea.PLATFORM,
  },
  GITHUB_ACTIONS: {
    text: "GitHub Actions",
    iconUrl: TechIconGithubActions,
    area: TechArea.PLATFORM,
  },
  AWS: {
    text: "AWS (EC2, RDS, S3)",
    iconUrl: TechIconAws,
    area: TechArea.PLATFORM,
  },
  CLOUDFLARE: {
    text: "Cloudflare Pages",
    iconUrl: TechIconCloudflare,
    area: TechArea.PLATFORM,
  },
  LLM: {
    text: "LLM integration",
    iconUrl: TechIconLlm,
    area: TechArea.AI,
  },
  RAG: {
    text: "RAG",
    iconUrl: TechIconRag,
    area: TechArea.AI,
  },
  AGENTS: {
    text: "Agents",
    iconUrl: TechIconAgents,
    area: TechArea.AI,
  },
  AUTOMATION: {
    text: "Automation",
    iconUrl: TechIconAutomation,
    area: TechArea.AI,
  },
  DATA_PIPELINES: {
    text: "Data pipelines",
    lines: ["Data", "pipelines"],
    iconUrl: TechIconPipeline,
    area: TechArea.AI,
  },
  SQL_DATABASES: {
    text: "PostgreSQL MySQL",
    lines: ["PostgreSQL", "MySQL"],
    iconUrl: TechIconSqlStack,
    area: TechArea.DATABASE,
  },
  MEMORY: {
    text: "Long-term memory",
    iconUrl: TechIconMemory,
    area: TechArea.AI,
  },
  CURSOR: {
    text: "Cursor",
    iconUrl: TechIconCursor,
    area: TechArea.AI,
  },
  CLAUDE_CODE: {
    text: "Claude Code",
    iconUrl: TechIconClaude,
    area: TechArea.AI,
  },
  GROK_BOT: {
    text: "Grok Bot",
    iconUrl: TechIconGrokBot,
    area: TechArea.AI,
  },
}



export { TechArea, TechConst }