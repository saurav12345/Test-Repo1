# Test-Repo1 — Frontend microservice

A responsive React + TypeScript dashboard starter for the frontend layer of a multi-repository microservice setup.

## Run locally

```bash
npm install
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

## Suggested next steps

- Agree on an API contract between this frontend and the intermediate service in Test-Repo2.
- Add typed response models and replace sample data with API requests.
- Keep backend-specific details in Test-Repo3 behind the intermediate service.
