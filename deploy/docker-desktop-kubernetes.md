# Run the frontend on Docker Desktop Kubernetes

This setup builds the React/Vite app into a small nginx container, deploys it to the Kubernetes cluster bundled with Docker Desktop, and exposes it to your laptop browser at **http://localhost:30080**.

## Prerequisites

- Docker Desktop installed and running.
- Kubernetes enabled in Docker Desktop (Settings → Kubernetes, then apply/restart if prompted).
- `kubectl` installed. Docker Desktop normally configures the `docker-desktop` context.

## Build and deploy

Run these commands from the repository root:

```bash
# Confirm Docker Desktop's Kubernetes cluster is available.
kubectl config use-context docker-desktop
kubectl cluster-info

# Build into Docker Desktop's local image store. The Kubernetes manifest uses
# imagePullPolicy: Never, so it will use this local image rather than a registry.
docker build -t test-repo1-frontend:local .

# Create the namespace, deployment, and NodePort service.
kubectl apply -f k8s/frontend.yaml
kubectl -n test-repo1 rollout status deployment/frontend
kubectl -n test-repo1 get pods,services
```

Open **http://localhost:30080** in your laptop's browser. The dashboard is currently served with sample data; `/api` is only the future integration boundary and no API service is deployed yet.

## Useful commands

```bash
# Inspect deployment/pod status and logs
kubectl -n test-repo1 get all
kubectl -n test-repo1 logs deployment/frontend

# Restart after building a new image with the same local tag
kubectl -n test-repo1 rollout restart deployment/frontend
kubectl -n test-repo1 rollout status deployment/frontend

# Remove the deployment and namespace
kubectl delete namespace test-repo1
```

If `docker-desktop` is not listed as a context, enable Kubernetes in Docker Desktop and check `kubectl config get-contexts`. If port 30080 is already in use, update `nodePort` in `k8s/frontend.yaml` to an available port in the Kubernetes NodePort range and use that port in the browser URL.

## Future service integration

The frontend is intentionally exposed independently. When Test-Repo2 is available, define the API contract and decide how to route `/api` to that service (for example through an ingress or a reverse proxy). The frontend should depend on the intermediate service, not call Test-Repo3 directly.
