const API_BASE = "";

const appStatus = document.getElementById("app-status");
const appMessage = document.getElementById("app-message");
const appVersion = document.getElementById("app-version");
const appEnvironment = document.getElementById("app-environment");
const healthHeading = document.getElementById("health-heading");
const healthDescription = document.getElementById("health-description");
const httpStatus = document.getElementById("http-status");
const lastChecked = document.getElementById("last-checked");
const refreshButton = document.getElementById("refresh-btn");

async function loadDashboard() {
    refreshButton.disabled = true;
    refreshButton.textContent = "↻ Checking...";

    try {
        // Fetch health information
        const healthResponse = await fetch(`${API_BASE}/api/health`);

        if (!healthResponse.ok) {
            throw new Error(`Health API returned ${healthResponse.status}`);
        }

        const healthData = await healthResponse.json();

        // Update health dashboard
        appStatus.textContent = healthData.status === "healthy" ? "Healthy" : "Unhealthy";
        appMessage.textContent = healthData.message;
        appEnvironment.textContent = healthData.environment;
        healthHeading.textContent = healthData.status === "healthy"
            ? "All systems operational"
            : "System needs attention";
        healthDescription.textContent = healthData.message;
        httpStatus.textContent = `${healthResponse.status} OK`;
        lastChecked.textContent = new Date().toLocaleTimeString();

        // Fetch application information
        const infoResponse = await fetch(`${API_BASE}/api/info`);

        if (!infoResponse.ok) {
            throw new Error(`Info API returned ${infoResponse.status}`);
        }

        const infoData = await infoResponse.json();

        appVersion.textContent = `v${infoData.version}`;

    } catch (error) {
        console.error("Dashboard connection error:", error);

        appStatus.textContent = "Offline";
        appMessage.textContent = "Unable to reach backend";
        appEnvironment.textContent = "Unavailable";
        healthHeading.textContent = "Connection failed";
        healthDescription.textContent = "Please check whether the server is running.";
        httpStatus.textContent = "Error";
        lastChecked.textContent = new Date().toLocaleTimeString();

    } finally {
        refreshButton.disabled = false;
        refreshButton.textContent = "↻ Refresh status";
    }
}

// Refresh when button is clicked
refreshButton.addEventListener("click", loadDashboard);

// Load dashboard when page opens
loadDashboard();

// Automatically refresh health information every 15 seconds
setInterval(loadDashboard, 15000);
