export const REPO = 'https://github.com/ownpilot/OwnPilot';
export const SITE_REPO = 'https://github.com/ownpilot/ownpilot-site';
export const VERSION = '0.10.0';
export const SOURCE_COMMIT = '40feb67561ce15f71d2ba8b488cf8346fb01a631';
export const SOURCE = `${REPO}/blob/${SOURCE_COMMIT}`;
export const dockerCommand = `git clone https://github.com/ownpilot/OwnPilot.git ownpilot
cd ownpilot
cp .env.example .env
# Set a strong POSTGRES_PASSWORD in .env before starting.
docker compose --profile postgres up -d --build`;
export const sourceCommand = `git clone https://github.com/ownpilot/OwnPilot.git ownpilot
cd ownpilot
pnpm install
cp .env.example .env
pnpm db:up
pnpm build
pnpm dev`;
export const windowsCommand = `git clone https://github.com/ownpilot/OwnPilot.git ownpilot
cd ownpilot
Copy-Item .env.example .env
# Set a strong POSTGRES_PASSWORD in .env before starting.
docker compose --profile postgres up -d --build`;
export const navLinks = [
  ['Why OwnPilot', '/#features'],
  ['How it works', '/#how-it-works'],
  ['Integrations', '/integrations/'],
  ['Docs', '/docs/getting-started/'],
] as const;
export const faqs = [
  [
    'What exactly is OwnPilot?',
    'OwnPilot is a self-hosted personal AI assistant platform. It connects your choice of AI models to tools, persistent memory, autonomous agents and workflows through a web interface and the messengers you already use.',
  ],
  [
    'Can I use it with local models?',
    'Yes. OwnPilot supports Ollama, LM Studio, LocalAI and vLLM, alongside cloud providers and other OpenAI-compatible endpoints. Addresses on your own network are refused until you set OWNPILOT_ALLOW_LOCAL_LLM_URL=true. Model capabilities and tool-calling support vary; choose a model suited to your tasks.',
  ],
  [
    'Does self-hosted mean my data never leaves my machine?',
    'Your application and database run on infrastructure you control. Requests to cloud AI providers, connected apps and external tools can send data to those services. Use a local model and review your enabled integrations when you need a local inference workflow.',
  ],
  [
    'What do I need to get started?',
    'For the Docker path, install Git and Docker with Compose. Clone the repository, copy .env.example to .env, set a strong database password and start the postgres profile. Open localhost:8080, choose a password with the setup code from the log, and enter the API key of your provider in Settings. Running from source needs Node.js 22.22.2 or newer, pnpm 12.31 or newer, and Docker for the PostgreSQL 18 database.',
  ],
  [
    'Can agents act without my approval?',
    'In a chat, the assistant asks before an action with consequences, such as sending an email, deleting a file or changing a setting. The web chat and Telegram show what would run; where nobody can be asked, it is refused. Tools that you put into a trigger or a workflow run as you set them up. Claws and souls work alone, within the limits and budgets that you set for each.',
  ],
  [
    'Is OwnPilot free to use?',
    'OwnPilot is open source under the MIT license, including for commercial use. Your hosting, paid model APIs and third-party services may have their own costs. OwnPilot does not include free access to those services.',
  ],
  [
    'Can I connect my own tools?',
    'Yes. Connect external MCP servers, install skills in the SKILL.md format, add extension bundles or register CLI tools. OwnPilot also exposes its own tools through an MCP server endpoint. Review permissions before installing third-party tools.',
  ],
  [
    'How can I contribute?',
    'Read CONTRIBUTING.md in the product repository, check the open issues and propose a focused change. Bug reports, documentation improvements, extensions and pull requests are welcome. Website contributions belong in ownpilot/ownpilot-site.',
  ],
];
