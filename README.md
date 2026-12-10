# ⚡ Pipeline Pulse

### From Code Commit to Container Delivery — Automatically.

Pipeline Pulse is a Node.js application that demonstrates an automated CI/CD pipeline using GitHub Actions and Docker. Every push to the `main` branch triggers dependency installation, automated testing, Docker image building, and publishing to Docker Hub.

**The goal:** Make application delivery repeatable, reliable, and automated instead of relying on manual Docker builds and uploads.

---

## 🚀 Project Overview

Pipeline Pulse demonstrates how a developer can move from a local code change to a published Docker image through an automated workflow.

| Project Detail | Information |
|---|---|
| Application | Pipeline Pulse |
| Version | 1.0.1 |
| Backend | Node.js + Express |
| Automated Testing | Jest + Supertest |
| Containerization | Docker |
| CI/CD Platform | GitHub Actions |
| Image Registry | Docker Hub |
| Runtime | Node.js 22 |

## 🏗️ CI/CD Architecture

```mermaid
flowchart TD
    A["Developer updates application"] --> B["Git commit and push"]
    B --> C["GitHub Repository"]
    C --> D["GitHub Actions Runner"]
    D --> E["Install dependencies"]
    E --> F["Run automated tests"]
    F --> G{"Tests passed?"}
    G -->|No| H["Pipeline fails"]
    G -->|Yes| I["Build Docker image"]
    I --> J["Authenticate using GitHub Secrets"]
    J --> K["Push image to Docker Hub"]
    K --> L["Pull published image"]
    L --> M["Run container and verify APIs"]
```

### Workflow Stages

1. **Source:** A push to the `main` branch triggers the GitHub Actions workflow.
2. **Install:** Dependencies are installed using `npm ci`.
3. **Test:** Automated API tests run using Jest and Supertest.
4. **Build:** Docker Buildx builds the application image.
5. **Authenticate:** GitHub Actions securely accesses Docker Hub using repository secrets.
6. **Publish:** The Docker image is pushed with `latest` and `1.0` tags.
7. **Verify:** The published image is pulled and tested locally.

> Docker Hub publishing runs only for pushes to `main`. Pull requests run the testing stages.

---

## 🧰 Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend web framework |
| Jest | Automated test runner |
| Supertest | HTTP API testing |
| Docker | Application containerization |
| Git | Version control |
| GitHub | Source code management |
| GitHub Actions | CI/CD automation |
| Docker Hub | Container image registry |

---

## 📁 Project Structure

```text
pipeline-pulse/
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml
│
├── public/
│   └── Application dashboard files
│
├── tests/
│   └── app.test.js
│
├── .dockerignore
├── .gitignore
├── Dockerfile
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Run Locally

### Prerequisites

- Node.js 22 or later
- npm
- Git
- Docker Desktop

### 1. Clone the repository

```bash
git clone https://github.com/sadhana19zzz-beep/pipeline-pulse.git
cd pipeline-pulse
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Run automated tests

```bash
npm test
```

### 4. Start the application

```bash
npm start
```

Open the application:

```text
http://localhost:3000
```

---

## 🐳 Docker Implementation

### Build the Docker image

```bash
docker build -t pipeline-pulse:1.0 .
```

### Run the container

```bash
docker run -d --name pipeline-pulse-container -p 3000:3000 pipeline-pulse:1.0
```

### Verify the running container

```bash
docker ps
```

### Test the health endpoint

```text
http://localhost:3000/api/health
```

### Test application information

```text
http://localhost:3000/api/info
```

---

## 📦 Docker Hub Publishing

The CI/CD pipeline automatically publishes Docker images to Docker Hub after successful testing.

**Docker Hub Repository:**

https://hub.docker.com/r/sadhanarishana/pipeline-pulse

**Published Tags:**

- `latest` — Latest published image.
- `1.0` — Stable image tag.

### Pull the published image

```bash
docker pull sadhanarishana/pipeline-pulse:latest
```

---

## 🔐 GitHub Secrets

Docker Hub credentials are stored securely in GitHub repository secrets.

| Secret Name | Purpose |
|---|---|
| DOCKERHUB_USERNAME | Docker Hub username |
| DOCKERHUB_TOKEN | Docker Hub access token |

Credentials are never hardcoded into the application or workflow file.

---

## 🧪 Automated Testing

Pipeline Pulse uses Jest and Supertest to validate its API endpoints.

| Endpoint | Purpose |
|---|---|
| `/api/health` | Checks application health |
| `/api/info` | Returns application information |

Automated tests are executed before the Docker image is published.

If testing fails, the publishing stages do not run.

---

## 📊 Implementation Results

- Node.js application developed using Express.
- Automated API tests implemented.
- Docker image successfully built.
- GitHub Actions workflow configured.
- Docker Hub authentication configured using GitHub Secrets.
- Automated CI/CD execution verified.
- Docker image successfully published to Docker Hub.
- Published image pulled and executed locally.
- Application health and information endpoints verified.

---

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Understanding Continuous Integration and Continuous Deployment.
- Creating automated workflows using GitHub Actions.
- Writing and executing automated API tests.
- Building lightweight Docker images.
- Managing Docker Hub repositories and image tags.
- Using GitHub Secrets for secure credential management.
- Understanding the complete code-to-container delivery lifecycle.

---

## 🔗 Project Links

| Resource | Link |
|---|---|
| GitHub Repository | https://github.com/sadhana19zzz-beep/pipeline-pulse |
| Docker Hub Image | https://hub.docker.com/r/sadhanarishana/pipeline-pulse |

---

**Pipeline Pulse — Commit. Test. Build. Publish.**