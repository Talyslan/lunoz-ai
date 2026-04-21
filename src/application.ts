import fastifySwagger from "@fastify/swagger";
import fastifyApiReference from "@scalar/fastify-api-reference";
import Fastify, { type FastifyInstance } from "fastify";
import {
    jsonSchemaTransform,
    serializerCompiler,
    validatorCompiler,
} from "fastify-type-provider-zod";

// routes
import { HealthRoute } from "./modules/health/presentation/route.js";

export class Application {
    public app: FastifyInstance;

    constructor() {
        console.log("App initialized");
        this.app = Fastify();
    }

    public async init() {
        this.config();
        await this.plugins();
        await this.routes();
    }

    public async start(port: number) {
        try {
            await this.app.listen({ port });
            console.log(`🚀 Server running on port ${port}`);
        } catch (err) {
            this.app.log.error(err);
            process.exit(1);
        }
    }

    private config() {
        this.app.setValidatorCompiler(validatorCompiler);
        this.app.setSerializerCompiler(serializerCompiler);
    }

    private async plugins() {
        await this.app.register(fastifySwagger, {
            openapi: {
                info: {
                    title: "Lunoz API",
                    description:
                        "API documentation for Lunoz, a platform for AI whatsapp agents and tools.",
                    version: "1.0.0",
                },
                servers: [
                    {
                        description: "Local",
                        url: "http://localhost:8080",
                    },
                ],
            },
            transform: jsonSchemaTransform,
        });

        await this.app.register(fastifyApiReference, {
            routePrefix: "/docs",
            configuration: {
                sources: [
                    {
                        title: "Lunoz API",
                        slug: "lunoz-api",
                        url: "/swagger.json",
                    },
                    {
                        title: "Auth API",
                        slug: "auth-api",
                        url: "/api/auth/open-api/generate-schema",
                    },
                ],
            },
        });
    }

    private async routes() {
        await this.app.register(HealthRoute);
    }
}
