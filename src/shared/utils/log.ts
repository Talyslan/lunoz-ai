import chalk from "chalk";

export class Logger {
    success(message: string) {
        console.log(chalk.green.bold(`✔ ${message}`));
    }

    error(message: string, err?: unknown) {
        console.log(chalk.red.bold(`✖ ${message}`));
        if (err) console.error(err);
    }

    info(message: string) {
        console.log(chalk.blue(`ℹ ${message}`));
    }

    url(url: string) {
        console.log(`  ${chalk.cyan(url)}`);
    }

    startup(port: number, address: string) {
        console.log("\n" + chalk.green.bold("🚀 Server started!\n"));

        console.log(chalk.blue("Local:"));
        this.url(`http://localhost:${port}`);
        this.url(`http://127.0.0.1:${port}`);

        console.log(chalk.blue("\nNetwork:"));
        this.url(address);

        console.log("");
    }
}

export const log = new Logger();
