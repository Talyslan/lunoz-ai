export class HealthController {
    public async getIndexMessage() {
        return { message: "API is Working" };
    }

    public async getHealthCheck() {
        return { message: "Health check passed" };
    }
}
