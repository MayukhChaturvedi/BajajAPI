import { createHttpTerminator } from "http-terminator";
import app from "./app.js";
import config from "./config/config.js";

process.on("unhandledRejection", (reason, promise) => {
	console.error(
		"CRITICAL: Unhandled Rejection at:",
		promise,
		"reason:",
		reason
	);
	process.exit(1);
});

process.on("uncaughtException", (error) => {
	console.error("CRITICAL: Uncaught Exception:", error);
	process.exit(1);
});

const server = app.listen(config.port, () => {
	console.log(`Server is running on ${config.port}`);
	console.log(`Environment: ${config.nodeEnv}`);
});

const httpTerminator = createHttpTerminator({
	server,
});

const gracefulShutdown = () => {
	console.log("🔹 Received shutdown signal. Shutting down...");

	httpTerminator
		.terminate()
		.then(() => {
			console.log("✅ HTTP server terminated.");
		})
		.catch((error) => {
			console.error("⚠️  Error terminating HTTP server:", error);
		})
		.finally(async () => {
			console.log("Exiting...");
			process.exit(0);
		});
};

process.on("SIGTERM", gracefulShutdown);
process.on("SIGINT", gracefulShutdown);
