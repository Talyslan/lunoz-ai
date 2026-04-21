import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";

import { HealthController } from "./controller.js";
import { HealthSchemaResponse, IndexSchemaResponse } from "./schema.js";

export async function HealthRoute(app: FastifyInstance) {
    const zapp = app.withTypeProvider<ZodTypeProvider>();
    const controller = new HealthController();

    zapp.route({
        method: "GET",
        url: "/",
        schema: {
            description: "API is Working",
            tags: ["Health"],
            response: IndexSchemaResponse,
        },
        handler: () => controller.getIndexMessage(),
    });

    zapp.route({
        method: "GET",
        url: "/health",
        schema: {
            description: "Health check endpoint",
            tags: ["Health"],
            response: HealthSchemaResponse,
        },
        handler: () => controller.getHealthCheck(),
    });

    zapp.route({
       method: "GET",
        url: "/swagger.json",
        schema: {
            hide: true
        },
        handler: async () => {
            return app.swagger()
        }
    });
}
