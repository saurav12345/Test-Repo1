# Test-Repo1 — Frontend microservice

A responsive React + TypeScript dashboard starter for the frontend layer of a multi-repository microservice setup.

## Run locally

Install dependencies (including React's TypeScript declarations), then start Vite:

```bash
npm install
npm install --save-dev @types/react @types/react-dom
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The dashboard currently uses sample data so it can be developed independently.

## Service boundary and future integration

The frontend has a centralized API boundary in `src/services/api.ts`. Configure `VITE_API_BASE_URL` to point at the future intermediate service (for example `http://localhost:8080/api` or a deployed gateway URL). UI code should call that intermediate service rather than coupling directly to the backend in Test-Repo3. This leaves the API contract and service-to-service dependency open for coordinated development later.

Example typed request:

```ts
import { apiRequest } from './services/api'

const products = await apiRequest<Product[]>('/products')
```

The current dashboard is intentionally using local sample data; configuring the API URL only prepares the integration boundary and does not create or imply an endpoint contract.

## Build

```bash
npm run build
npm run preview
```

## Docker Desktop Kubernetes deployment

Docker Desktop must be running with Kubernetes enabled, and `kubectl` must be configured for its `docker-desktop` context. From the repository root, build the image into Docker Desktop's local image store and deploy it:

```bash
kubectl config use-context docker-desktop
docker build -t test-repo1-frontend:local .
kubectl apply -f k8s/frontend.yaml
kubectl -n test-repo1 rollout restart deployment/frontend
kubectl -n test-repo1 rollout status deployment/frontend
```

Open **http://localhost:30080** in your laptop's browser. The service uses sample data; `/api` is only a future integration boundary. The explicit rollout restart is important when re-building with the same local image tag so Kubernetes replaces the old pod.

## GitHub Actions vs. local deployment

A standard GitHub-hosted Actions runner cannot access a Kubernetes cluster running inside Docker Desktop on your laptop: it is a separate machine/network. For this exact setup, the workflow in `.github/workflows/deploy-docker-desktop.yml` must run on a **self-hosted runner installed on your laptop**. Then the workflow builds the image using the laptop's Docker Desktop engine, applies the manifest to the local cluster, and you browse to `http://localhost:30080` as above. Your laptop, Docker Desktop, Kubernetes, and runner must remain running; configure the runner with the custom `docker-desktop` label and ensure it runs as the same user with Docker access and a `kubectl` context named `docker-desktop`.

The workflow runs on pushes to `main` and can also be started manually from the Actions tab (`workflow_dispatch`). It uses `npm install` rather than `npm ci` because this repository does not currently include a lockfile. Do not expose this self-hosted runner to untrusted pull-request workflows: a workflow job can execute code on the laptop where the runner is installed.

| Approach | Where build/deploy runs | Best for |
| --- | --- | --- |
| Local commands above | Your terminal and Docker Desktop | Simplest for testing and debugging |
| GitHub Actions with this self-hosted runner | Actions job executes on your laptop | Automating repeat deployments while the laptop is online |
| GitHub-hosted Actions runner | GitHub-managed machine | Not suitable for deploying directly to your private laptop cluster without additional secure networking or a deployment agent |

## Suggested next steps

- Agree on an API contract between this frontend and the intermediate service in Test-Repo2.
- Add typed response models and replace sample data with API requests.
- Keep backend-specific details in Test-Repo3 behind the intermediate service.
