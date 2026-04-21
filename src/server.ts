import app from "./application.js";
import { env } from "./config/env.js";
import { log } from "./infra/logging/Logger.js";

const PORT = env.PORT;

app.listen({ port: PORT, host: "0.0.0.0" }, (err, address) => {
    if (err) {
        log.error("Error starting server", err);
        process.exit(1);
    }

    log.startup(PORT, address);
});
