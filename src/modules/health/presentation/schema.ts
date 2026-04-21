import z from "zod";

export const HealthSchemaResponse = {
    200: z.object({
        message: z.string(),
    }),
};

export const IndexSchemaResponse = {
    200: z.object({
        message: z.string(),
    }),
};
