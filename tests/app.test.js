
const request = require("supertest");
const app = require("../app");

describe("Pipeline Pulse API Tests", () => {

    test("Health API should return healthy status", async () => {
        const response = await request(app).get("/api/health");

        expect(response.status).toBe(200);
        expect(response.body.status).toBe("healthy");
        expect(response.body.application).toBe("Pipeline Pulse");
    });

    test("Info API should return application details", async () => {
        const response = await request(app).get("/api/info");

        expect(response.status).toBe(200);
        expect(response.body.name).toBe("Pipeline Pulse");
        expect(response.body.technology).toContain("Docker");
    });

});
