<h1 align="center">FoxalDB</h1>

<p align="center">
  <b>Collaborative database diagram editor</b><br />
  Fork of <a href="https://github.com/chartdb/chartdb">ChartDB</a> (AGPL-3.0)
</p>

<p align="center">
  FoxalDB is a SaaS database modeling tool. This repository contains the public frontend fork.
  Schema import is fully deterministic and runs in the browser — no AI and no direct database connection required.
</p>

<p align="center">
  <b>Current product:</b> FoxalDB, ungated beta, not deployed.<br />
  FoxalDB has no production AI feature. The OpenAI instructions further down belong to the upstream ChartDB README.<br />
  Framework export requires a signed-in user. It is not a paid feature, because billing does not exist yet.
</p>

---

## FoxalDB schema workflow (v1)

### Import → new diagram

Use the **New Diagram** wizard (not the editor menu):

1. Choose a target database type (PostgreSQL, MySQL, MariaDB, SQLite, SQL Server, Oracle, CockroachDB, or ClickHouse).
2. Choose an intent:
   - **Create an empty diagram**
   - **Import an existing schema** — paste or upload SQL, DBML, diagram JSON, or a project ZIP; format and SQL dialect are detected automatically
   - **Import from an existing database** (advanced) — copy a metadata extraction query, run it in your database client, paste the JSON result

Import always creates a **new** diagram.

### Merge → evolve open diagram (authenticated)

On a persisted backend diagram, use **Diagram → Merge** to compare an external source and apply selected schema changes. The diagram database type is immutable.

### Restore → new diagram from backup

Use **Backup → Restore diagram** (backup JSON) to create a **new** diagram from a portable export. This does not overwrite the diagram you have open.

### Supported import by database

| Database | SQL DDL | DBML | Metadata extraction |
|----------|---------|------|---------------------|
| PostgreSQL | ✓ | ✓ | ✓ (incl. Supabase, Timescale editions) |
| MySQL | ✓ | ✓ | ✓ (incl. 5.7 edition) |
| MariaDB | ✓ | ✓ | ✓ |
| SQLite | ✓ | ✓ | ✓ (incl. Cloudflare D1 edition) |
| SQL Server | ✓ | ✓ | ✓ (incl. 2016 edition) |
| Oracle | ✓ | ✓ | ✓ |
| CockroachDB | ✓ | ✓ | ✓ |
| ClickHouse | ✗ | ✓ | ✓ |

- No cross-dialect SQL conversion in v1.
- File uploads are limited to 5 MB.
- Full diagram JSON files use a separate import dialog.

Developer documentation: [`docs/architecture/import.md`](docs/architecture/import.md).

Container development startup and dependency fingerprinting: [`docs/architecture/dev-startup.md`](docs/architecture/dev-startup.md).

Localhost and LAN development hosts: [`docs/architecture/dev-network.md`](docs/architecture/dev-network.md).

---

<h1 align="center">
  <a href="https://chartdb.io#gh-light-mode-only">
    <img src="https://github.com/chartdb/chartdb/blob/main/src/assets/logo-light.png" width="400" height="70" alt="ChartDB">
  </a>
  <a href="https://chartdb.io##gh-dark-mode-only">
    <img src="https://github.com/chartdb/chartdb/blob/main/src/assets/logo-dark.png" width="400" height="70" alt="ChartDB">
  </a>
  <br>
</h1>

<p align="center">
  <b>Open-source database diagrams editor</b> <br />
  <b>No installations • No Database password required.</b> <br />
</p>

<p align="center">
  <i>Status: upstream ChartDB README, kept for AGPL attribution. It is not FoxalDB’s current product, pricing, AI behavior, or deployment. FoxalDB’s own workflow is the section above.</i>
</p>

<h3 align="center">
  <a href="https://discord.gg/QeFwyWSKwC">Community</a>  &bull;
  <a href="https://www.chartdb.io?ref=github_readme">Website</a>  &bull;
  <a href="https://chartdb.io/templates?ref=github_readme">Examples</a>  &bull;
  <a href="https://app.chartdb.io?ref=github_readme">Demo</a>
</h3>

<h4 align="center">
  <a href="https://github.com/chartdb/chartdb?tab=AGPL-3.0-1-ov-file#readme">
    <img src="https://img.shields.io/github/license/chartdb/chartdb?color=blue" alt="ChartDB is released under the AGPL license." />
  </a>
  <a href="https://github.com/chartdb/chartdb/blob/main/CONTRIBUTING.md">
    <img src="https://img.shields.io/badge/PRs-Welcome-brightgreen" alt="PRs welcome!" />
  </a>
  <a href="https://discord.gg/QeFwyWSKwC">
    <img src="https://img.shields.io/discord/1277047413705670678?color=5865F2&label=Discord&logo=discord&logoColor=white" alt="Discord community channel" />
  </a>
  <a href="https://x.com/intent/follow?screen_name=jonathanfishner">
    <img src="https://img.shields.io/twitter/follow/jonathanfishner?style=social"/>
  </a>

</h4>

---

<p align="center">
  <img width='700px' src="./public/chartdb.png">
</p>

### 🎉 ChartDB

ChartDB is a powerful, web-based database diagramming editor.
Instantly visualize your database schema with a single **"Smart Query."** Customize diagrams, export SQL scripts, and access all features—no account required. Experience seamless database design here.

**What it does**:

- **Instant Schema Import**
  Run a single query to instantly retrieve your database schema as JSON. This makes it incredibly fast to visualize your database schema, whether for documentation, team discussions, or simply understanding your data better.

- **AI-Powered Export for Easy Migration**
  Our AI-driven export feature allows you to generate the DDL script in the dialect of your choice. Whether you're migrating from MySQL to PostgreSQL or from SQLite to MariaDB, ChartDB simplifies the process by providing the necessary scripts tailored to your target database.
- **Interactive Editing**
  Fine-tune your database schema using our intuitive editor. Easily make adjustments or annotations to better visualize complex structures.

### Status

ChartDB is currently in Public Beta. Star and watch this repository to get notified of updates.

### Supported Databases

- ✅ PostgreSQL (<img src="./src/assets/postgresql_logo_2.png" width="15"/> + <img src="./src/assets/supabase.png" alt="Supabase" width="15"/> + <img src="./src/assets/timescale.png" alt="Timescale" width="15"/> )
- ✅ MySQL
- ✅ SQL Server
- ✅ MariaDB
- ✅ SQLite (<img src="./src/assets/sqlite_logo_2.png" width="15"/> + <img src="./src/assets/cloudflare_d1.png" alt="Cloudflare D1" width="15"/> Cloudflare D1)
- ✅ CockroachDB
- ✅ ClickHouse

## Getting Started

Use the [cloud version](https://app.chartdb.io?ref=github_readme_2) or deploy locally:

### How To Use

```bash
npm install
npm run dev
```

### Build

```bash
npm install
npm run build
```

Production builds run lint, TypeScript, and Vite bundling with a raised Node heap limit (`NODE_OPTIONS=--max-old-space-size=4096`) via `cross-env` — use `npm run build`; no manual env setup is required.

Or like this if you want to have AI capabilities:

```bash
npm install
VITE_OPENAI_API_KEY=<YOUR_OPEN_AI_KEY> npm run build
```

### Testing

Vitest runs in **happy-dom**. Global setup stubs `localStorage` and `sessionStorage` because Node 22+ can expose a broken global `localStorage`; see [`src/test/memory-storage.ts`](src/test/memory-storage.ts).

```bash
npm test                              # watch mode
npm run test:ci                       # single run (CI)
npm run test:ci:fast                  # stop on first failure (local only)
npm run test:coverage                 # coverage report
npx vitest run path/to/test.ts        # single file
```

### Run the Docker Container

```bash
docker run -e OPENAI_API_KEY=<YOUR_OPEN_AI_KEY> -p 8080:80 ghcr.io/chartdb/chartdb:latest
```

#### Build and Run locally

```bash
docker build -t chartdb .
docker run -e OPENAI_API_KEY=<YOUR_OPEN_AI_KEY> -p 8080:80 chartdb
```

#### Using Custom Inference Server

```bash
# Build
docker build \
  --build-arg VITE_OPENAI_API_ENDPOINT=<YOUR_ENDPOINT> \
  --build-arg VITE_LLM_MODEL_NAME=<YOUR_MODEL_NAME> \
  -t chartdb .

# Run
docker run \
  -e OPENAI_API_ENDPOINT=<YOUR_ENDPOINT> \
  -e LLM_MODEL_NAME=<YOUR_MODEL_NAME> \
  -p 8080:80 chartdb
```

> **Note:** You must configure either Option 1 (OpenAI API key) OR Option 2 (Custom endpoint and model name) for AI capabilities to work. Do not mix the two options.

Open your browser and navigate to `http://localhost:8080`.

Example configuration for a local vLLM server:

```bash
VITE_OPENAI_API_ENDPOINT=http://localhost:8000/v1
VITE_LLM_MODEL_NAME=Qwen/Qwen2.5-32B-Instruct-AWQ
```

## Try it on our website

1. Go to [ChartDB.io](https://chartdb.io?ref=github_readme_2)
2. Click "Go to app"
3. Choose the database that you are using.
4. Take the magic query and run it in your database.
5. Copy and paste the resulting JSON set into ChartDB.
6. Enjoy Viewing & Editing!

## 💚 Community & Support

- [Discord](https://discord.gg/QeFwyWSKwC) (For live discussion with the community and the ChartDB team)
- [GitHub Issues](https://github.com/chartdb/chartdb/issues) (For any bugs and errors you encounter using ChartDB)
- [Twitter](https://x.com/intent/follow?screen_name=jonathanfishner) (Get news fast)

## Contributing

We welcome community contributions, big or small, and are here to guide you along
the way. Message us in the [ChartDB Community Discord](https://discord.gg/QeFwyWSKwC).

For more information on how to contribute, please see our
[Contributing Guide](/CONTRIBUTING.md).

This project is released with a [Contributor Code of Conduct](/CODE_OF_CONDUCT.md).
By participating in this project, you agree to follow its terms.

Thank you for helping us make ChartDB better for everyone :heart:.

## License

ChartDB is licensed under the [GNU Affero General Public License v3.0](LICENSE)
