# Assignment 14: Portfolio Website

**Author:** Micaela Mera

A cozy, pixel-style portfolio built with Create React App, TypeScript and my component library. It runs as a production build in Docker at **http://localhost:5575**.

- **Container name:** `mera_micaela_coding_assignment14`
- **Working directory:** `/mera_micaela_final_site`
- **Port:** `5575`

## Requirements

- Git
- Docker Desktop (open, with **"Engine running"**)

## Run with Docker

1. Clone the repository:

   ```bash
   git clone https://github.com/mmera21/mera_micaela_coding_assignment14.git
   cd mera_micaela_coding_assignment14
   ```

2. Build the image:

   ```bash
   docker build -t mera_micaela_coding_assignment14 .
   ```

3. Run the container:

   ```bash
   docker run -d -p 5575:5575 --name mera_micaela_coding_assignment14 mera_micaela_coding_assignment14
   ```

4. Open **http://localhost:5575** (or http://127.0.0.1:5575).

To stop and remove the container:

```bash
docker rm -f mera_micaela_coding_assignment14
```

## How the Dockerfile works

It has two stages:

1. **Build:** installs the dependencies with `npm ci` and creates the production build with `npm run build`.
2. **Serve:** copies only the `build` folder into a clean image and serves it with `serve` on port 5575. The `-s` flag lets you refresh any page (like `/work`) without a 404.

## Portfolio sections

| Page | Content |
| --- | --- |
| Home | Basic information and contact links |
| Work | Projects with title, description, image, link and tech list |
| Skills | Description, languages/frameworks and tools |
| Resources | Learning resources with title, icon, summary and link |
| Setup | VS Code setup, terminal setup and editor font |

All the text is in `src/data/portfolio.ts`.

## Local development and Storybook

Requires Node.js 22.

```bash
npm install
npm start            # site at http://localhost:3000
npm run storybook    # components at http://localhost:6006
```

The site reuses my library components (`HeroImage`, `Card`, `Text`, `Img`, `Table`...) and adds new ones (`NavBar`, `PixelPanel`, `TagList`, `ProjectCard`, `ResourceCard`). Each one has stories and tests.

## Code quality and CI/CD

| Command | What it does |
| --- | --- |
| `npm run format:check` | Prettier check |
| `npm run lint` | ESLint check |
| `npm run test:ci` | Unit tests |

- **Husky** runs these three checks before every commit and blocks the commit if one fails.
- **GitHub Actions** (`.github/workflows/ci.yml`) runs the same checks plus the production build on every push. Results are in the **Actions** tab.

## Troubleshooting

- **`failed to connect to the docker API`:** open Docker Desktop and wait for "Engine running".
- **`container name is already in use`:** run `docker rm -f mera_micaela_coding_assignment14` and try again.
