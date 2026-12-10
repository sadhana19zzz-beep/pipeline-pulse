\# ⚡ Pipeline Pulse

\### From Code Commit to Container Delivery — Automatically.



Pipeline Pulse is a Node.js application that demonstrates an automated CI/CD pipeline using GitHub Actions and Docker. Every push to the `main` branch triggers automated dependency installation, testing, Docker image building, and publishing to Docker Hub.



\*\*The goal:\*\* Make application delivery repeatable, testable, and automated instead of relying on manual Docker builds and uploads.



\---



\## 🚀 Project Overview



Pipeline Pulse demonstrates how a developer can move from a local code change to a published Docker image through an automated workflow.



| Project detail | Information |

|---|---|

| Application | Pipeline Pulse |

| Current version | 1.0.1 |

| Backend | Node.js + Express |

| Automated testing | Jest + Supertest |

| Containerization | Docker |

| CI/CD platform | GitHub Actions |

| Image registry | Docker Hub |

| Runtime | Node.js 22 |



\## 🏗️ CI/CD Architecture



```mermaid

flowchart TD

&#x20;   A\["Developer updates application"] --> B\["Git commit and push"]

&#x20;   B --> C\["GitHub Repository"]

&#x20;   C --> D\["GitHub Actions Runner"]

&#x20;   D --> E\["Install dependencies"]

&#x20;   E --> F\["Run automated tests"]

&#x20;   F --> G{"Tests passed?"}

&#x20;   G -->|No| H\["Pipeline fails"]

&#x20;   G -->|Yes| I\["Build Docker image"]

&#x20;   I --> J\["Authenticate using GitHub Secrets"]

&#x20;   J --> K\["Push image to Docker Hub"]

&#x20;   K --> L\["Pull published image"]

&#x20;   L --> M\["Run container and verify APIs"]

```



\### Workflow stages



1\. \*\*Source:\*\* A push to `main` triggers the GitHub Actions workflow.

2\. \*\*Install:\*\* Dependencies are installed using `npm ci`.

3\. \*\*Test:\*\* Automated API tests run using Jest and Supertest.

4\. \*\*Build:\*\* Docker Buildx builds the application image.

5\. \*\*Authenticate:\*\* GitHub Actions securely accesses Docker Hub using repository secrets.

6\. \*\*Publish:\*\* The image is pushed with `latest` and `1.0` tags.

7\. \*\*Verify:\*\* The published image can be pulled and run locally.



> Docker Hub publishing runs only for pushes to `main`. Pull requests run the testing stages.



\---



\## 🧰 Technology Stack



| Technology | Purpose |

|---|---|

| Node.js | JavaScript runtime |

| Express.js | Backend web framework |

| Jest | Automated test runner |

| Supertest | HTTP API testing |

| Docker | Application containerization |

| GitHub | Source code management |

| GitHub Actions | CI/CD automation |

| Docker Hub | Container image registry |



\---



\## 📁 Project Structure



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



\---



\## ⚙️ Run Locally



\### Prerequisites



\- Node.js 22 or later

\- npm

\- Git



\### 1. Clone the repository



```bash

git clone https://github.com/sadhana19zzz-beep/pipeline-pulse.git

cd pipeline-pulse

```



\### 2. Install dependencies



```bash

npm ci

```



\### 3. Run automated tests



```bash

npm test

```



\### 4. Start the application



```bash

npm start

```



Open:



\- Dashboard: http://localhost:3000

\- Health API: http://localhost:3000/api/health

\- Application information: http://localhost:3000/api/info



\---



\## 🐳 Docker Setup



\### Build the Docker image



```bash

docker build -t pipeline-pulse:1.0 .

```



\### Run the container



```bash

docker run -d --name pipeline-pulse-container -p 3000:3000 pipeline-pulse:1.0

```



\### Check running containers



```bash

docker ps

```



\### Stop the container



```bash

docker stop pipeline-pulse-container

```



\### Remove the container



```bash

docker rm pipeline-pulse-container

```



\---



\## ☁️ Docker Hub Publishing



The application image is published automatically by GitHub Actions.



\*\*Docker Hub repository:\*\*  

https://hub.docker.com/r/sadhanarishana/pipeline-pulse



Published tags:



\- `sadhanarishana/pipeline-pulse:latest`

\- `sadhanarishana/pipeline-pulse:1.0`



To pull the latest published image:



```bash

docker pull sadhanarishana/pipeline-pulse:latest

```



To run it:



```bash

docker run -d --name pipeline-pulse-container -p 3000:3000 sadhanarishana/pipeline-pulse:latest

```



\---



\## 🔐 GitHub Secrets Configuration



The CI/CD workflow uses GitHub repository secrets to authenticate with Docker Hub.



Configure the following under:



\*\*Repository → Settings → Secrets and variables → Actions\*\*



| Secret name | Value |

|---|---|

| `DOCKERHUB\_USERNAME` | Your Docker Hub username |

| `DOCKERHUB\_TOKEN` | Your Docker Hub access token |



Credentials are not stored in the source code or workflow file.



\---



\## 🧪 API Verification



\### Health endpoint



`GET /api/health`



Returns the application's health status, environment, message, and timestamp.



\### Information endpoint



`GET /api/info`



Returns the application name, version, technology stack, and purpose.



\### Automated test coverage



The current test suite verifies:



\- Health endpoint returns a healthy response.

\- Information endpoint returns the expected application details.



\---



\## ✅ Implementation Results



The following results were verified during the project execution:



| Verification | Result |

|---|---|

| Local automated tests | Passed |

| GitHub Actions initial workflow | Successful |

| GitHub Actions after code update | Successful |

| Docker image build | Successful |

| Docker Hub publishing | Successful |

| Latest image pull | Successful |

| Updated application version | 1.0.1 verified |

| Production health endpoint | Healthy |



\### Demonstrated delivery flow



A change to the application version from `1.0.0` to `1.0.1` was committed and pushed to GitHub.



GitHub Actions automatically executed the workflow and published an updated Docker image. The new image was pulled from Docker Hub, started locally, and verified through the information and health APIs.



\*\*This demonstrates automated CI, container image delivery, and local verification of the published artifact.\*\*



\---



\## 🎯 Key Learning Outcomes



Through Pipeline Pulse, this project demonstrates practical experience with:



\- Designing a CI/CD workflow using GitHub Actions.

\- Automating dependency installation and testing.

\- Writing and executing API tests.

\- Creating Docker images using a Dockerfile.

\- Publishing version

