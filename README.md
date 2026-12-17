# bill-I-am

Billy's personal portfolio and creative site for writing, photography, drawings, games, and software projects.

Git is the authoring source. Go serves the writing API, Cloudflare R2 holds published content, and Workers Static Assets serves the React frontend. See the [platform architecture](docs/README.md), [release runbook](deploy/cloudflare/README.md), and [roadmap](docs/roadmap.md).

## Project structure

| Path | Purpose |
| --- | --- |
| app/client/ | React frontend |
| app/server/ | Go HTTP server |
| app/content/ | Writing, photo galleries, and drawings published through Git |
| deploy/ | Cloudflare, Docker Compose, and Kubernetes configuration |
| .github/workflows/ | GitHub Actions workflows |
| .agents/skills/ | Repository-specific agent skills |
| docs/ | Project documentation and architecture decisions |

## Local development

Start Go from the repository root, then run Vite in a second terminal.

```sh
(cd app/server && go run . serve -content-dir ../content)
```

```sh
npm ci
npm run dev
```

Vite proxies `/api` to Go on port 8080. Run `npm run build` to build the frontend. See the [Go API guide](app/server/README.md) for Docker, Compose, and Kubernetes.

## Linting

Install Go 1.25 or newer and [mise](https://mise.jdx.dev/installing-mise.html). From the repository root, install the pinned tools once and run the checks.

```sh
mise install
mise run lint
```

The [backend workflow](.github/workflows/go-backend.yml) runs the same checks on pull requests and pushes to `main`. Use `mise run --continue-on-error lint` to see all failing tasks in one pass. The command still exits nonzero if any check fails.

| Run one check | What it catches |
| --- | --- |
| `mise run lint:go` | [golangci-lint](app/server/.golangci.yml) checks Go code and tests for dropped errors, unsafe assertions, lost error wrapping, missing contexts, open HTTP response bodies, missing server timeouts and formatting drift. [`go mod tidy -diff`](https://go.dev/ref/mod#go-mod-tidy) reports stale module files without editing them. |
| `mise run lint:actions` | [actionlint](https://github.com/rhysd/actionlint) checks workflow syntax, expressions, job dependencies and inline shell commands. |
| `mise run lint:shell` | [ShellCheck](https://github.com/koalaman/shellcheck) checks the [image smoke test](app/server/smoke-image.sh) for quoting, pipeline and control flow errors. |
| `mise run lint:docker` | [Hadolint](https://github.com/hadolint/hadolint) checks the [server Dockerfile](app/server/Dockerfile) and its shell commands, including pipelines that hide failures. |

To update a tool, edit [mise.toml](mise.toml), run `mise lock` to refresh the Linux and Windows x64 checksums, then rerun lint. The Go rules follow the [golangci-lint settings](https://golangci-lint.run/docs/linters/configuration/).
