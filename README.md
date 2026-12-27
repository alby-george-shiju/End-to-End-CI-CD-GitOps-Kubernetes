# End-to-End CI/CD and GitOps Pipeline on Kubernetes

A notes application with a web frontend, Node.js API and PostgreSQL database. Every change to the app code is automatically tested, built, scanned and deployed to a local Kubernetes cluster.

## Architecture

```mermaid
flowchart LR
  A[Developer] -->|git push| B[GitHub]
  B --> C[GitHub Actions]
  C -->|push images| D[GitHub Container Registry]
  C -->|update image tags| B
  B --> E[Argo CD]
  E --> F[Kubernetes]
  D --> F
```

## Tools Used

| Area | Tools |
| --- | --- |
| Application | HTML, Nginx, Node.js, PostgreSQL |
| Containers | Docker, Docker Compose |
| CI/CD | GitHub Actions, Trivy |
| Deployment | Kubernetes (kind), Argo CD |
| Scripting | Bash |
| Infrastructure as Code | Terraform (validated, not deployed) |

## How It Works

1. A code change is pushed to GitHub.
2. GitHub Actions tests the backend, builds both images and scans the backend image.
3. The images are pushed to the registry and the Kubernetes file is updated.
4. Argo CD detects the change and updates the cluster.

## Run Locally

```bash
docker compose up --build
```

Open http://localhost:8080

## Screenshots

### Application
![Application](screenshots/app.png)

### CI/CD Pipeline
![GitHub Actions](screenshots/pipeline.png)

### Argo CD
![Argo CD](screenshots/argocd.png)

## Problems Faced and Solutions

| Problem | Solution |
| --- | --- |
| Git push failed with error 403 | Created a token with the correct permissions |
| Argo CD reported "Repository not found" | Replaced the placeholder repository URL |
| Image push was denied once | Re-ran the pipeline successfully |
