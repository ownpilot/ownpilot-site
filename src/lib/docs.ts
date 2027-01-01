import { dockerCommand, sourceCommand, windowsCommand, SOURCE, VERSION } from './site';
export type DocSection = {
  title: string;
  text: string[];
  bullets?: string[];
  code?: string;
  codeTitle?: string;
  note?: string;
};
export type Doc = {
  slug: string;
  title: string;
  summary: string;
  group: string;
  sections: DocSection[];
  sources: { label: string; href: string }[];
};
const readme = { label: 'Product README', href: `${SOURCE}/README.md` };
const setup = { label: 'Setup guide', href: `${SOURCE}/SETUP.md` };
const automation = { label: 'Automation guide', href: `${SOURCE}/docs/AUTOMATION.md` };
const extending = { label: 'Extension guide', href: `${SOURCE}/docs/EXTENSIONS.md` };
const toolList = { label: 'All tools', href: `${SOURCE}/docs/TOOLS.md` };
const providerGuide = { label: 'Provider guide', href: `${SOURCE}/docs/PROVIDERS.md` };
const database = { label: 'Database guide', href: `${SOURCE}/docs/DATABASE.md` };
const definitions: Doc[] = [
  {
    slug: 'getting-started',
    title: 'Your first flight',
    summary: 'Install OwnPilot, connect a model, and give your assistant its first task.',
    group: 'Start here',
    sources: [
      readme,
      setup,
      { label: 'Docker Compose configuration', href: `${SOURCE}/docker-compose.yml` },
      { label: 'Environment template', href: `${SOURCE}/.env.example` },
    ],
    sections: [
      {
        title: 'A home for your AI',
        text: [
          'OwnPilot runs on your own infrastructure. Its gateway brings together a web interface, AI providers, tools, persistent memory and autonomous agents. PostgreSQL stores application data; models can run locally or through a cloud provider.',
          'The Docker path below builds the product from its source. You need Git, Docker, Docker Compose, available disk space and a provider API key or a compatible local model. Building the image can take a few minutes.',
        ],
      },
      {
        title: '01 · Start with Docker',
        text: [
          'Clone the product repository and copy its environment template. Before the last command, open .env and set POSTGRES_PASSWORD to a long random text. It is the one setting that is needed.',
          'Set TZ to your time zone as well, for example TZ=Europe/Istanbul. Docker runs in UTC, and reminders and schedules go by this clock.',
        ],
        code: dockerCommand,
        codeTitle: 'Docker · macOS / Linux',
        note: 'POSTGRES_PASSWORD counts only at the first start of the database. A later change in .env does not change the password of a database that exists.',
      },
      {
        title: 'Using Windows PowerShell?',
        text: [
          'Use Copy-Item instead of cp. Docker Desktop must be running with Linux containers enabled. Set the database password in .env before starting Compose.',
        ],
        code: windowsCommand,
        codeTitle: 'PowerShell',
      },
      {
        title: '02 · Meet your assistant',
        text: [
          'Open http://localhost:8080. The first visit asks for a new password and for a setup code, which is in the log of the server.',
          'Then enter the API key of your provider in Settings, or connect a local model, and choose a model that supports tools. Never paste a key into the chat.',
        ],
        code: 'docker logs ownpilot 2>&1 | grep "setup code"',
        codeTitle: 'Find the setup code',
      },
      {
        title: '03 · Start small',
        text: [
          'Try a simple request: “Create a note called Project ideas and add three ideas for a weekend project.” Look at the tool call, and find the note in your personal data.',
          'Then ask for a reminder or a short briefing every weekday. Before an action with consequences, such as sending an email, the assistant shows what would run and waits for your yes. The examples on this website are illustrations; they are not connected to a running OwnPilot.',
        ],
      },
      {
        title: 'Before you share your instance',
        text: [
          'The defaults are meant for your own computer. Before you make the server reachable from the internet, read the security policy, put it behind HTTPS and keep the password. Back up the database together with its encryption key.',
        ],
      },
    ],
  },
  {
    slug: 'installation',
    title: 'Installation',
    summary: 'Docker, source development, prerequisites and first-run checks.',
    group: 'Start here',
    sources: [
      setup,
      { label: 'Docker Compose configuration', href: `${SOURCE}/docker-compose.yml` },
      database,
    ],
    sections: [
      {
        title: 'Choose your setup',
        text: [
          'Docker is the shortest way: one container has the web interface and the gateway, another one the database. Running from source is for changing OwnPilot.',
          'From source you need Node.js 22.22.2 or newer, pnpm 12.31 or newer, Git, and Docker for the PostgreSQL 18 database. With a database of your own, set DATABASE_URL; it needs the pgvector extension.',
        ],
      },
      {
        title: 'Docker installation',
        text: [
          'Copy .env.example, set POSTGRES_PASSWORD and TZ, and start the postgres profile. Then visit http://localhost:8080.',
          'A finished image for amd64 and arm64 is at ghcr.io/ownpilot/ownpilot. The setup guide shows how to run it with a database of your own.',
        ],
        code: dockerCommand,
        codeTitle: 'Docker Compose',
      },
      {
        title: 'Develop from source',
        text: [
          'The defaults of .env.example fit the database that pnpm db:up starts. Build once before the first start, and again after a change in packages/core. The scripts setup.sh and setup.ps1 do all of this for you.',
        ],
        code: sourceCommand,
        codeTitle: 'Source development',
      },
      {
        title: 'Check your services',
        text: [
          'From source, the web interface is at http://localhost:8199 and the gateway at http://localhost:8080. With Docker, both are at http://localhost:8080. The database listens on 127.0.0.1:25432, on this computer only.',
        ],
        code: 'docker compose --profile postgres ps\ndocker compose --profile postgres logs --tail=100 gateway',
        codeTitle: 'Inspect the Docker services',
      },
      {
        title: 'Troubleshooting',
        text: [
          'If the database speaks of “18+” and does not start, its data is from PostgreSQL 16 and has to be moved once; the database guide shows how. If a port is in use, set another PORT, UI_PORT or POSTGRES_PORT in .env.',
          'If a model on your own network is refused, set OWNPILOT_ALLOW_LOCAL_LLM_URL=true. If stored API keys cannot be read, the encryption key is another one than before. Keep credentials out of public issues.',
        ],
      },
    ],
  },
  {
    slug: 'architecture',
    title: 'A system you can understand',
    summary:
      'Follow a request from your interface through the gateway to models, tools and storage.',
    group: 'Understand',
    sources: [readme, { label: 'Architecture', href: `${SOURCE}/docs/architecture.md` }],
    sections: [
      {
        title: 'One gateway, several ways in',
        text: [
          'The gateway serves the HTTP API and the web interface, runs the agents and talks to your messengers. The web interface uses HTTP, Server-Sent Events and WebSockets. MCP clients and other programs use the same gateway.',
          'The container has all of this at port 8080. From source, the web interface runs on port 8199 and passes its requests on to the gateway.',
        ],
      },
      {
        title: 'The request pipeline',
        text: [
          'Every chat takes the same way, from the web and from a messenger: audit, persistence, post-processing, finding the tools and skills that fit, adding memories, and running the agent.',
          'The system prompt of a conversation stays the same and old messages are not rewritten, because providers charge much less for a beginning that they have seen before. When the context gets full, the conversation is summed up.',
        ],
      },
      {
        title: 'Tools without an enormous prompt',
        text: [
          'The model gets four small tools: search_tools, get_tool_help, use_tool and batch_use_tool. It finds all others with them, so the number of tools does not make a request larger.',
          'The prefix of a name says where a tool comes from: core., custom., plugin., skill. or mcp.',
        ],
      },
      {
        title: 'Persistence and events',
        text: [
          'PostgreSQL stores conversations, personal data, settings, goals, memories and the state of agents. Memories are found by meaning and added to the messages where they fit.',
          'What happens is published on an event bus. The web interface gets the events over a WebSocket and loads the changed data again; triggers react to them.',
        ],
      },
      {
        title: 'Hosting boundaries',
        text: [
          'OwnPilot is the application you self-host. AI inference may happen at a separate cloud API or a local model endpoint. Connected apps and tools contact their configured services. Self-hosting the gateway does not automatically make those external calls local.',
        ],
      },
    ],
  },
  {
    slug: 'agents',
    title: 'Meet your agents',
    summary: 'Chat agents, claws that work on their own, identities and coding agents.',
    group: 'Build with OwnPilot',
    sources: [automation],
    sections: [
      {
        title: 'Start with a focused agent',
        text: [
          'An agent has a system prompt, a model, tools and limits. Give it a narrow role and say when its work is done. For most things the assistant in the chat is enough.',
        ],
      },
      {
        title: 'Claw agents: a workspace for the job',
        text: [
          'A claw works on a mission in cycles, with files, tools, a browser and coding agents. It runs once, continuously, from time to time, after an event, or at the times that you set under Schedules.',
          'It keeps its instructions, tasks, memory and log in the folder .claw/ of its workspace. You see its files, history and output, and can talk to it. For a part of its work it can start other claws.',
        ],
      },
      {
        title: 'Identities: a role that keeps coming back',
        text: [
          'An identity gives a claw a name, a role, a personality and a mission, and says what it may do. You make one under Agents → Profiles, and you can chat with it too.',
          'With a schedule, OwnPilot also makes the claw that does the mission at these times. Under Agents → Runners you pause it, change its times and read what it did.',
        ],
      },
      {
        title: 'Put boundaries around autonomy',
        text: [
          'A claw has limits for turns, tool calls, time and money. There is no limit for money until you set one. It may not delete, push to git, run destructive commands or change itself, unless you allow it for this claw.',
          'A claw can also have a budget for a day and a month. With an identity it keeps to the allowed and blocked actions of that identity, and so do the claws that it starts. When it needs something from you, it asks and waits.',
        ],
      },
      {
        title: 'Coding agents',
        text: [
          'OwnPilot starts Claude Code, Codex, Gemini CLI, Antigravity or WrongStack on the computer of the gateway, shows the output and keeps the result. Install the one you want and sign in to it there first; Claude Code, Codex and Gemini CLI also take an API key from the Config Center. It starts in the workspace only, unless you allow more folders.',
          'You can add your own agent that speaks the Agent Client Protocol (ACP), under Settings → Coding Agents. “Test ACP” shows whether it answers. In a session that you start with such an agent, the page shows its requests for permission, and you can send further messages. Between two messages you can change the model and the reasoning level, when the agent offers that.',
        ],
      },
    ],
  },
  {
    slug: 'tools',
    title: 'Give your AI useful hands',
    summary: 'Built-in tools, MCP servers, extensions, skills and your own CLI tools.',
    group: 'Build with OwnPilot',
    sources: [toolList, extending],
    sections: [
      {
        title: 'A discoverable tool catalog',
        text: [
          'The assistant works with your data, files, the web, email, images, speech, git, a browser, code and artifacts. The list of all tools shows which ones ask first. Code execution is off until you allow it, for each language on its own.',
        ],
      },
      {
        title: 'Connect through MCP',
        text: [
          'Add an MCP server in Settings, and the assistant can use its tools. A server on your computer gets only the keys that you enter for it, never those of OwnPilot.',
          'OwnPilot is an MCP server too: Claude Desktop, Claude Code or Cursor can use its tools with an API key.',
        ],
      },
      {
        title: 'Skills and extensions',
        text: [
          'A skill is a SKILL.md in the open format of AgentSkills.io, which tells the assistant how to do something. Example skills come with OwnPilot, switched off.',
          'An extension brings tools in JavaScript, with instructions, triggers and settings. Its code runs in a sandbox and reaches your data only with the permissions that you give. Install only what you trust.',
        ],
      },
      {
        title: 'Bring a CLI',
        text: [
          'OwnPilot finds supported command line tools that are installed, and you can add your own. Each one is allowed, asks first, or is blocked.',
          'The assistant can also write a small JavaScript tool for you. When such a tool asks for something dangerous, it waits for your approval.',
        ],
      },
    ],
  },
  {
    slug: 'providers',
    title: 'Your choice of intelligence',
    summary: 'Cloud providers, aggregators, local models and routing strategies.',
    group: 'Connect',
    sources: [providerGuide],
    sections: [
      {
        title: 'Native providers',
        text: [
          'OpenAI, Anthropic and Google have clients of their own. The list of providers and models, with prices and limits, comes from models.dev, and you can update it in the web interface.',
          'Enter the key in Settings → API Keys and choose the model in Settings → AI Models.',
          'You can also sign in with ChatGPT under API Keys → OAuth Sign-in. OwnPilot then lists the models of your account. This needs a current Codex CLI on the computer of the gateway, which the Docker image does not have. Speech, images and embeddings still need an API key.',
        ],
      },
      {
        title: 'Aggregators and compatible endpoints',
        text: [
          'OpenRouter, Groq, Together AI, Fireworks, DeepInfra, Perplexity, Cerebras and many others work through the API of OpenAI. You can add any other address that speaks it.',
          'The same API does not mean the same behavior. Check that your model supports tools, and how much context it takes.',
        ],
      },
      {
        title: 'Local models',
        text: [
          'Ollama, LM Studio, LocalAI and vLLM can be added as a local provider; OwnPilot asks them for their models. Addresses on your computer or network are refused at first: set OWNPILOT_ALLOW_LOCAL_LLM_URL=true.',
          'In a container, localhost is the container itself. With Docker Desktop your computer is host.docker.internal.',
        ],
      },
      {
        title: 'Routing, fallbacks and costs',
        text: [
          'You set a provider, a model and a fallback for each kind of work: the web chat, messengers, messages with pictures or files, and work without you. What is not set uses the default model.',
          'The Costs page shows what was spent, with images and speech. A budget there warns you or stops further calls. Coding CLIs run on their own account.',
        ],
      },
    ],
  },
  {
    slug: 'workflows',
    title: 'From a request to a routine',
    summary: 'Reminders, triggers, visual workflows and proactive autonomy.',
    group: 'Build with OwnPilot',
    sources: [automation],
    sections: [
      {
        title: 'Visual workflows',
        text: [
          'The editor joins tools, models, conditions, loops, parallel branches, code, requests, approvals and claws. Describe what you need, and the copilot in the editor builds it; the assistant in the chat can write simple ones.',
          'A workflow that waits for an approval, or was cut off by a restart, goes on where it was. Test it by hand before you put it on a schedule.',
        ],
      },
      {
        title: 'Triggers',
        text: [
          'A trigger runs a prompt, a tool or a workflow on a schedule, once at a certain time, after an event, under a condition, or when another program calls its webhook. The answer can come to you as a message.',
          'Say it in the chat: “every weekday at nine, look at my calendar and write me a short briefing”.',
        ],
      },
      {
        title: 'Reminders',
        text: [
          'Tasks, events and habits can remind you: “remind me at six to call mom”. A reminder comes in the web interface and over the first messenger that is connected.',
          'Times are those of the computer where the gateway runs. With Docker, set TZ.',
        ],
      },
      {
        title: 'Pulse, and what needs a yes',
        text: [
          'Pulse looks at your goals, memories and other data now and then, and acts when it finds a reason. It is off until you turn it on.',
          'Nobody is there to ask while Pulse or a scheduled prompt runs, so an action with consequences is refused. A tool that you put into a trigger or a workflow yourself runs as you wrote it; add an approval step where you want one.',
        ],
      },
    ],
  },
  {
    slug: 'channels',
    title: 'Talk where you already are',
    summary: 'Web chat, Telegram, WhatsApp, Discord, Slack, Matrix, email, SMS and voice.',
    group: 'Connect',
    sources: [readme, automation, { label: 'Security policy', href: `${SOURCE}/SECURITY.md` }],
    sections: [
      {
        title: 'Your browser is the command center',
        text: [
          'The web interface brings chat, agents, personal data, workflows, configuration and activity together. Streaming responses show tool execution progress; WebSocket updates reflect data changes.',
        ],
      },
      {
        title: 'Telegram',
        text: [
          'Create a bot with BotFather and enter its token in OwnPilot. Then link it to you with the pairing key. Telegram also asks you with two buttons before an action with consequences.',
        ],
      },
      {
        title: 'WhatsApp',
        text: [
          'WhatsApp is linked with a QR code, through the open source library Baileys and not the Business API of Meta. Review the terms of WhatsApp before you connect an account. This is not a partnership with WhatsApp.',
        ],
      },
      {
        title: 'Discord, Slack, Matrix, email and SMS',
        text: [
          'These work the same way: enter the credentials of the service, then link the channel to you. On these channels the assistant cannot ask for a yes, so an action with consequences is refused there.',
        ],
      },
      {
        title: 'Voice and files',
        text: [
          'Send a voice message or a file such as a PDF, in the web chat or in a messenger that supports it. Speech runs with OpenAI or ElevenLabs, or with Whisper and Piper on your own computer.',
        ],
      },
      {
        title: 'Only you get an answer',
        text: [
          'Each channel is linked to you with a pairing key. Nobody else gets an answer, and there is no guest access.',
        ],
      },
    ],
  },
  {
    slug: 'personal-data',
    title: 'A memory for your working life',
    summary: 'Notes, tasks, goals, contacts, custom tables and persistent memory.',
    group: 'Build with OwnPilot',
    sources: [readme, toolList, database],
    sections: [
      {
        title: 'Keep the useful context',
        text: [
          'OwnPilot keeps tasks, notes, calendar, contacts, bookmarks, expenses, habits and goals. You use them on their pages, and the assistant reads and changes them. The calendar can also show your Google calendar, or any other calendar with an iCal address: choose Connect Google on the Calendar page, enter the secret address, and OwnPilot reads it again every 15 minutes. It only reads those events; change them where they come from.',
          'For a thought that has no place yet, choose Capture on the Dashboard. The Captures page keeps it until you make a task, a note or, when it has a link, a bookmark of it. The assistant can sort your captures too.',
        ],
      },
      {
        title: 'Memory beyond a conversation',
        text: [
          'The assistant remembers facts, preferences and events that matter about you, and finds them again when they fit. You can read, change and delete each memory. Memories are plain text in your database.',
        ],
      },
      {
        title: 'Your own structured data',
        text: [
          'Tables of your own hold what has no page, such as books, plants or a training log. Ask the assistant to make one. Goals join a longer wish with its steps.',
        ],
      },
      {
        title: 'Artifacts and versions',
        text: [
          'An artifact is something the assistant made to look at: a page, a drawing, Markdown, a form or a chart. Changes keep the earlier versions, and an artifact can stay on your dashboard.',
        ],
      },
      {
        title: 'Keep backups',
        text: [
          'System → Database writes a backup. Keep the file credentials/data-encryption.key of the data directory with it, or your OWNPILOT_ENCRYPTION_KEY. Without the key, API keys and logins have to be entered again. Try to restore a backup before you rely on it.',
        ],
      },
    ],
  },
  {
    slug: 'security',
    title: 'Ownership, with clear boundaries',
    summary:
      'Data flow, authentication, tool approvals, isolation and deployment responsibilities.',
    group: 'Operate',
    sources: [
      { label: 'Security policy', href: `${SOURCE}/SECURITY.md` },
      readme,
      { label: 'Environment template', href: `${SOURCE}/.env.example` },
    ],
    sections: [
      {
        title: 'Understand where your data goes',
        text: [
          'Your gateway and PostgreSQL database run on infrastructure you choose. Cloud models, voice APIs, connected apps, MCP servers and web tools may receive data when used. Local inference is available, but enabled tools can still make network requests.',
          'This website is a static product site. It does not connect to your OwnPilot instance or collect provider API keys. The theme preference is stored in your browser; no analytics or advertising scripts are included.',
        ],
      },
      {
        title: 'Password, API key or JWT',
        text: [
          'The web interface asks for a password, and programs need an API key or a JWT. The first password needs the setup code from the log of the server.',
          'Only a server that listens on localhost alone, as from source, works without a password until you set one. Set it before you put a tunnel or a proxy in front of it, and use HTTPS.',
        ],
      },
      {
        title: 'What is encrypted, and what is not',
        text: [
          'API keys and logins of providers, service settings, webhook secrets, and the environment and headers of MCP servers are stored with AES-256-GCM encryption. The key is in the data directory, or in OWNPILOT_ENCRYPTION_KEY.',
          'Everything else is plain text in your database, also conversations, memories, and secrets that you write into a workflow. Encrypt the disk if you need more. This is not end-to-end encryption for requests to outside providers.',
        ],
      },
      {
        title: 'Tools, approvals and isolation',
        text: [
          'Before the assistant sends an email, deletes a file, changes a setting, installs a package or writes to GitHub, it shows what would run and waits for your yes, in the web chat and on Telegram. No answer within two minutes is a no. Where it cannot ask, it does not do it.',
          'Code execution is off until you allow it. It runs in a Docker container without network, or on the computer itself if you choose that. No sandbox makes code from strangers safe: install only what you trust.',
        ],
      },
      {
        title: 'Audit and network controls',
        text: [
          'Requests are limited, addresses in your private network are refused unless you allow them, and actions are written to an audit log. Its entries are linked, so a changed one can be found, but nothing checks this for you.',
          'The security policy lists every switch that takes a protection away. OwnPilot has no third-party security certification.',
        ],
      },
      {
        title: 'Report a vulnerability',
        text: [
          'Follow SECURITY.md in the product repository for the reporting procedure and scope. Do not include credentials, personal data or an exploit against someone else’s deployment in a public issue.',
        ],
      },
    ],
  },
  {
    slug: 'configuration',
    title: 'Make it your own',
    summary: 'Environment variables, Config Center, model settings and safe defaults.',
    group: 'Operate',
    sources: [readme, { label: 'Environment template', href: `${SOURCE}/.env.example` }],
    sections: [
      {
        title: 'Two places, different purposes',
        text: [
          'Ports, database, authentication and limits are environment variables in .env. Keys of AI providers, channels and services are entered in the web interface, or on the command line. What is set in the web interface wins over the environment.',
        ],
      },
      {
        title: 'Database connection',
        text: [
          'These defaults fit the database of pnpm db:up. In Docker, the compose file sets the host and the port itself; you only give the password. For a database of your own, set DATABASE_URL.',
        ],
        code: 'POSTGRES_HOST=127.0.0.1\nPOSTGRES_PORT=25432\nPOSTGRES_USER=ownpilot\nPOSTGRES_DB=ownpilot\n# Set POSTGRES_PASSWORD to a strong, unique value.',
        codeTitle: '.env · host development',
      },
      {
        title: 'Provider credentials',
        text: [
          'Enter them in Settings, or with ownpilot config set and the name of the key, such as openai-api-key. It asks for the value, so the key does not land in the history of your shell.',
        ],
      },
      {
        title: 'Keys and backup continuity',
        text: [
          'Keep OWNPILOT_ENCRYPTION_KEY consistent across restarts if you supply it. If you use the generated key, back up the data directory that contains it. Changing or losing encryption key material can make stored credentials unreadable.',
        ],
      },
      {
        title: 'Review the complete template',
        text: [
          'The file .env.example explains each setting: ports, CORS origins, time zone, limits, logging and security switches. Read the one of the version that you run.',
        ],
      },
    ],
  },
  {
    slug: 'deployment',
    title: 'Give OwnPilot a reliable home',
    summary: 'Volumes, HTTPS, authentication, backups and upgrading a self-hosted instance.',
    group: 'Operate',
    sources: [
      setup,
      database,
      { label: 'Security policy', href: `${SOURCE}/SECURITY.md` },
      { label: 'Docker Compose configuration', href: `${SOURCE}/docker-compose.yml` },
    ],
    sections: [
      {
        title: 'Start from a tested local setup',
        text: [
          'Get the Docker setup working on your own computer first. The gateway serves the web interface and the API on port 8080, and both the data directory and the database have a volume.',
        ],
      },
      {
        title: 'A public endpoint needs more configuration',
        text: [
          'Put a reverse proxy with HTTPS in front of the gateway. Set TRUSTED_PROXY=true with TRUSTED_PROXY_IPS, and UI_SESSION_COOKIE_SECURE=true. Keep the password, and use an API key or a JWT for programs.',
          'The compose file opens the database on this computer only. Leave it like that.',
        ],
      },
      {
        title: 'Persistence and backups',
        text: [
          'The volumes gateway-data and postgres-data hold everything. Back up both: the first has your files and the key for the secrets in the second.',
        ],
      },
      {
        title: 'Updates deserve a checkpoint',
        text: [
          'Read the changelog first; “Before you update” says what you have to do. Make a backup, then pull the source and start again.',
          'From 0.9 or earlier, the database has to be moved to PostgreSQL 18 once. The database guide shows how; the old data is kept.',
        ],
        code: 'git pull\ndocker compose --profile postgres up -d --build',
        codeTitle: 'Update with Docker',
        note: `The commands on this website use the main branch, which can be newer than the latest release v${VERSION}. For a release, check out its tag.`,
      },
      {
        title: 'Keep this website separate',
        text: [
          'This product site exports static HTML through Next.js and is deployed to GitHub Pages. It never hosts the OwnPilot API, agents or database. Deploy the assistant separately on a machine capable of running its gateway and PostgreSQL.',
        ],
      },
    ],
  },
  {
    slug: 'api',
    title: 'Build around the gateway',
    summary: 'HTTP APIs, streamed responses, WebSocket events and MCP.',
    group: 'Connect',
    sources: [{ label: 'Every endpoint', href: `${SOURCE}/docs/API_ROUTES.md` }, extending],
    sections: [
      {
        title: 'A programmatic assistant',
        text: [
          'The gateway has REST endpoints for conversations, agents, personal data, tools, settings and more. The list of every endpoint is written from the code, so it is complete.',
        ],
      },
      {
        title: 'Streaming and events',
        text: [
          'Server-Sent Events stream model responses and tool execution progress. WebSockets support data updates, event subscriptions and session handling. The EventBus bridge translates internal event naming into the WebSocket conventions.',
        ],
      },
      {
        title: 'Start with a health check',
        text: [
          'For a local default deployment, query the gateway health endpoint. This checks service availability; it does not prove that a provider or an agent is configured.',
        ],
        code: 'curl http://localhost:8080/health',
        codeTitle: 'Gateway health',
      },
      {
        title: 'Authenticate your client',
        text: [
          'Send your API key or JWT with each request, and keep it on a machine that you trust. For a program that only needs the tools, the MCP server is the simpler way.',
        ],
      },
    ],
  },
];
export const docs: Record<string, Doc> = Object.fromEntries(
  definitions.map((doc) => [doc.slug, doc]),
);
export const docGroups = ['Start here', 'Understand', 'Build with OwnPilot', 'Connect', 'Operate'];
export const integrations = [
  { name: 'OpenAI', detail: 'Native provider', category: 'Models', mark: '◎' },
  { name: 'Anthropic', detail: 'Native provider', category: 'Models', mark: 'AⅠ' },
  { name: 'Google Gemini', detail: 'Native provider', category: 'Models', mark: '✦' },
  { name: 'Zhipu', detail: 'Compatible provider', category: 'Models', mark: 'Z' },
  { name: 'Ollama', detail: 'Local model runtime', category: 'Local AI', mark: '◉' },
  { name: 'LM Studio', detail: 'Local model runtime', category: 'Local AI', mark: 'LM' },
  { name: 'LocalAI', detail: 'Local model runtime', category: 'Local AI', mark: 'L' },
  { name: 'vLLM', detail: 'Compatible local endpoint', category: 'Local AI', mark: 'V' },
  { name: 'OpenRouter', detail: 'Model aggregator', category: 'Models', mark: '↗' },
  { name: 'Groq', detail: 'Model aggregator', category: 'Models', mark: 'g' },
  { name: 'Together AI', detail: 'Model aggregator', category: 'Models', mark: 't.' },
  { name: 'Fireworks', detail: 'Model aggregator', category: 'Models', mark: '✳' },
  { name: 'DeepInfra', detail: 'Model aggregator', category: 'Models', mark: 'D' },
  { name: 'Perplexity', detail: 'Model aggregator', category: 'Models', mark: '⌘' },
  { name: 'Cerebras', detail: 'Model aggregator', category: 'Models', mark: 'C' },
  { name: 'fal.ai', detail: 'Model aggregator', category: 'Models', mark: 'fal' },
  { name: 'Telegram', detail: 'Bot channel', category: 'Channels', mark: '➤' },
  { name: 'WhatsApp', detail: 'Baileys · QR pairing', category: 'Channels', mark: '◷' },
  { name: 'Discord', detail: 'Bot channel', category: 'Channels', mark: 'D' },
  { name: 'Slack', detail: 'App channel', category: 'Channels', mark: '#' },
  { name: 'Matrix', detail: 'Open network', category: 'Channels', mark: '[m]' },
  { name: 'Email', detail: 'IMAP & SMTP', category: 'Channels', mark: '@' },
  { name: 'SMS', detail: 'Text messages', category: 'Channels', mark: '✉' },
  { name: 'MCP', detail: 'Client & server', category: 'Tools & apps', mark: '⌁' },
  { name: 'Composio', detail: 'OAuth app connections', category: 'Tools & apps', mark: 'C' },
  { name: 'Claude Code', detail: 'Installed coding CLI', category: 'Tools & apps', mark: '✳' },
  { name: 'Codex', detail: 'Installed coding CLI', category: 'Tools & apps', mark: '>_' },
  { name: 'Gemini CLI', detail: 'Installed coding CLI', category: 'Tools & apps', mark: '✧' },
  { name: 'Antigravity', detail: 'Coding agent over ACP', category: 'Tools & apps', mark: 'A' },
  { name: 'WrongStack', detail: 'Coding agent over ACP', category: 'Tools & apps', mark: 'W' },
];
