export const profile = {
  name: "Prakash Singh",
  role: "SDET | AI Quality Engineer",
  positioning:
    "I build test automation, look after software quality, and evaluate how AI products respond.",
  location: "Bengaluru, India",
  employer: "Atoms AI (SaaS Labs)",
  title: "SDET 2",
  email: "prakashsinghsdet@gmail.com",
  phones: {
    india: "+91 8249530072",
    usca: "+1 587 813 4607",
  },
  links: {
    email: "mailto:prakashsinghsdet@gmail.com",
    phoneIndia: "tel:+918249530072",
    phoneUsCa: "tel:+15878134607",
    linkedin: "https://www.linkedin.com/in/prakash-singh-023034351/",
    github: "https://github.com/PrakashSingh0268",
    portfolio: "https://prakashsingh0268.github.io/OnlinePortfolio/",
    medium: "https://medium.com/@sparky0268",
    hackerrank: "https://www.hackerrank.com/profile/000000268sparky",
  },
} as const;

export const about = [
  "I am an SDET 2 at Atoms AI (SaaS Labs). My day-to-day work is test automation and the quality of what we ship. I also evaluate AI responses with DeepEval.",
  "I prefer frameworks that a teammate can pick up: shared setup, helpers that get reused, and checks that still make sense after the screen changes. The projects on this site are ones I have published on GitHub.",
];

export const skillGroups = [
  {
    title: "Automation engineering",
    items: ["Playwright", "TypeScript"],
    detail:
      "Playwright tests in TypeScript, with shared locators, helpers, an HTML report, screenshots when something fails, and a trace on the first retry.",
  },
  {
    title: "AI quality engineering",
    items: ["DeepEval", "LLM evaluation"],
    detail:
      "I keep a golden set of questions and score the replies for correctness and relevancy. A correct answer can be worded differently, but it should not miss a fact, invent one, or contradict the context.",
  },
  {
    title: "API testing",
    items: ["Rest Assured", "Cucumber", "Postman"],
    detail:
      "Rest Assured and Cucumber when the checks belong in the repository. Postman when I am exploring an API or sharing a request with someone.",
  },
  {
    title: "Engineering tools",
    items: ["Git", "Jenkins", "AWS"],
    detail: "Git for the work itself. Jenkins and AWS as part of how the team builds and ships.",
  },
] as const;

export type Project = {
  id: string;
  number: string;
  title: string;
  section: "automation" | "ai";
  overview: string;
  problem: string;
  architecture: string[];
  technologies: string[];
  details: string[];
  href: string;
};

export const projects: Project[] = [
  {
    id: "kanban-playwright",
    number: "01",
    title: "Kanban task suite",
    section: "automation",
    overview:
      "Playwright tests, in TypeScript, for a Kanban board whose cards keep changing. The tests read the columns and cards from the page instead of searching for a title I wrote in advance.",
    problem:
      "A test that depends on a fixed card name breaks the next time that card is gone.",
    architecture: [
      "playwright.config.ts runs Chromium, points at the board, writes an HTML report, takes a screenshot on failure, and keeps a trace on the first retry.",
      "The spec opens the board before each test. The scenarios run one after another.",
      "commonUtils finds columns, picks a task, completes a subtask, moves or deletes a card, and checks the result.",
      "selectors.ts and constants.ts hold the locators, the board URL, and the timeouts.",
    ],
    technologies: ["Playwright", "TypeScript"],
    details: [
      "Column names come from the headers. The task count in brackets is ignored.",
      "A task is chosen by reading text such as “2 of 3”.",
      "The test that runs completes one open subtask, moves the card into the first column, and checks that it landed there.",
      "A delete scenario is in the same file. I have left that test skipped for now.",
      "The selectors sit in one file, and the steps are shared helpers.",
      "npm scripts cover a normal run, headed mode, debug, and a repeat run.",
    ],
    href: "https://github.com/PrakashSingh0268/Playwright-test-for-the-Kanban-Task-Management",
  },
  {
    id: "api-testing-framework",
    number: "02",
    title: "API testing framework",
    section: "automation",
    overview:
      "A small Maven framework around Rest Assured and Cucumber. It registers a user, logs in, and downloads a file from a public demo API.",
    problem:
      "I wanted those checks in one place, with shared request setup, and a simple way to point them at dev or QA.",
    architecture: [
      "Cucumber features cover registration, login, and the file download. Each feature has a tag.",
      "The step definitions build the payload and check the response.",
      "An endpoint class makes the Rest Assured calls for register, login, create user, and download.",
      "Shared request and response specs set the JSON content type and turn on logging.",
      "Maven profiles for DEV and QA pass the base URL into the test run. DEV is the one that runs if you do not choose.",
    ],
    technologies: ["Java", "Rest Assured", "Cucumber", "JUnit", "Maven"],
    details: [
      "Registration makes up a name, email, and password, then checks the status code and the name that comes back.",
      "Login is a scenario outline. It checks that the email in the response matches the one that was sent.",
      "The file scenario sends a GET and saves the body to disk.",
      "The runner executes the feature folder and writes an HTML report to target/Reports.html.",
      "QA is selected with -Denv=QA.",
    ],
    href: "https://github.com/PrakashSingh0268/ApiTestingFramework",
  },
  {
    id: "chat-evaluation-suite",
    number: "01",
    title: "Chat evaluation suite",
    section: "ai",
    overview:
      "A DeepEval project for a product assistant. Each question in the dataset is asked on its own, and the reply is scored.",
    problem:
      "An answer can sound fine and still leave out a fact, invent a price, or forget something from the previous turn. Comparing the whole sentence does not catch that.",
    architecture: [
      "config/settings.py reads the model names, the score thresholds, and the API key from the environment.",
      "ChatService talks to Gemini. The assistant can call a small set of lookup tools, and the client limits how long a message can be, how much history is kept, and how many tool calls are allowed.",
      "data/goldens.json holds the question, the expected answer, the context, and any earlier turns the case needs.",
      "Pytest fixtures check the dataset, create a fresh judge for each test, and run one test per question.",
      "The test asks the assistant, builds an LLMTestCase, and hands it to DeepEval.",
    ],
    technologies: ["DeepEval 4.0.4", "Pytest", "Python", "Gemini"],
    details: [
      "There are ten cases: plan details, the startup program, a follow-up, remembering a number from earlier, add-on pricing, saying no to a feature the product does not have, and refusing to set up an enterprise deployment.",
      "Correctness is a G-Eval score. Different wording is fine. Missing facts, invented facts, invented enterprise prices, and answers that disagree with the context are not.",
      "Relevancy uses AnswerRelevancyMetric. Both scores need 0.7 by default, and that bar can be changed in the environment.",
      "If a question is empty, or two cases share an id, the run stops before it calls the model.",
      "I run the suite with deepeval test run tests.",
    ],
    href: "https://github.com/PrakashSingh0268/chat-evaluation-suite",
  },
];

export const automationProjects = projects.filter((project) => project.section === "automation");
export const aiProjects = projects.filter((project) => project.section === "ai");

export type Role = {
  role: string;
  company: string;
  dates: string;
  location: string;
  points: string[];
};

export const experience: Role[] = [
  {
    role: "SDET 2",
    company: "Atoms AI (SaaS Labs)",
    dates: "March 2024 — Present",
    location: "India",
    points: [
      "Quality for SaaS and AI products, from test automation through to how we judge AI replies.",
      "UI automation in Playwright and TypeScript, along with API testing.",
      "DeepEval when we need a repeatable way to score an AI response.",
      "Test strategy, mentoring junior engineers, and working with the team on releases.",
    ],
  },
  {
    role: "SDET 1",
    company: "Paytm",
    dates: "January 2023 — March 2024",
    location: "Bengaluru, India",
    points: [
      "Worked on PPBL and OCL.",
      "Reduced regression execution time by 3 hours.",
      "Built a UI automation framework for the team.",
    ],
  },
  {
    role: "SDET",
    company: "Mindfire Solutions",
    dates: "June 2021 — January 2023",
    location: "Bhubaneswar, India",
    points: [],
  },
  {
    role: "Application Development Associate",
    company: "Accenture",
    dates: "September 2020 — June 2021",
    location: "Bengaluru, India",
    points: [],
  },
];

export const education = [
  {
    school: "Odisha University of Technology and Research (OUTR), Bhubaneswar",
    credential: "Master of Computer Applications, Computer Applications",
    dates: "August 2017 — June 2020",
  },
  {
    school: "Gangadhar Meher University (GMU), Sambalpur",
    credential: "Bachelor of Science, Computer Science",
    dates: "June 2014 — June 2017",
  },
];

export const certifications = ["Google AI Essentials", "BlazeMeter — JMeter Tester"];
