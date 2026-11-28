import ProjImgCRUD from "../assets/img/projects/project_crud.jpg";
import ProjImgFypReactApp from "../assets/img/projects/project_fyp_reactapp.jpeg";
import ProjImgTradingDesk from "../assets/img/projects/project_trading_desk.png";
import { TechConst } from "./TechConst";

const ProjectTypes = {
  SIDE_PROJECT: 1,
  ACADEMIC_PROJECT: 2,
  COMPANY_PROJECT: 3,
};

const tradingDeskDescription =
  "Designed and shipped a personal AI trading desk for US stocks and ETFs. A daily Python pipeline and Claude Code slash-command workflows turn market data into pre-market briefings and a trade journal. AI agent bots (Grok Bot) automate daily routine tasks such as recurring analysis and portfolio monitoring. The React 19 dashboard is deployed to Cloudflare Pages with GitHub Actions.";

const ProjectsData = [
  {
    title: "AI Trading Desk",
    description:
      "Designed and shipped a personal AI trading desk for US stocks and ETFs.",
    summary: tradingDeskDescription,
    imgUrl: ProjImgTradingDesk,
    tech: {
      Skills: [
        "Python",
        "React",
        "TypeScript",
        "GitHub Actions",
        "Cloudflare",
        "Grok Bot",
      ],
    },
    hasGitLink: false,
    githubUrl: "",
    hasExternalLink: true,
    externalUrl: "https://trading-desk-llt.pages.dev",
    type: ProjectTypes.SIDE_PROJECT,
  },
  {
    title: "FYP Server",
    description: "Design & Development",
    imgUrl: ProjImgCRUD,
    tech: {
      "Smart Contract Development": [TechConst.ETHEREUM.text, TechConst.SOLIDITY.text, TechConst.TRUFFLE.text, TechConst.GANACHE.text],
      "Backend Development": [TechConst.NODEJS.text, TechConst.EXPRESS.text, TechConst.WEB3JS.text],
      "Database": [TechConst.POSTGRES.text]
    },
    hasGitLink: true,
    githubUrl: "https://bitbucket.org/derek_szehoyin/fyp_server/src/main/",
    hasExternalLink: false,
    externalUrl: "",
    type: ProjectTypes.ACADEMIC_PROJECT,
  },
  {
    title: "FYP React App",
    description: "Design & Development",
    imgUrl: ProjImgFypReactApp,
    tech: {
      "Frontend Development": [TechConst.REACTJS.text, TechConst.HTML.text, TechConst.CSS.text, TechConst.JAVASCRIPT.text],
    },
    hasGitLink: true,
    githubUrl: "https://bitbucket.org/derek_szehoyin/reactapp/src/master/",
    hasExternalLink: false,
    externalUrl: "",
    type: ProjectTypes.ACADEMIC_PROJECT,
  },
];

export { ProjectTypes, ProjectsData };
