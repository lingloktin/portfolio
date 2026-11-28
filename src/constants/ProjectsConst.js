import ProjImgTradingDesk from "../assets/img/projects/project_trading_desk.png";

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
];

export { ProjectTypes, ProjectsData };
