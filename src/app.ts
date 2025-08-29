import express from "express";
import { errorHandler } from "./middlewares/errorHandler.js";
import cors from "cors";
import rateLimit from "express-rate-limit";
import bfhlRouter from "./routes/bfhlRouter.js";
import { httpLogger } from "./config/logger.js";

const app = express();
app.use(
	cors({
		origin: "*",
	})
);

app.use(httpLogger);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(errorHandler);
app.use(
	rateLimit({
		windowMs: 15 * 60 * 1000, // 15 minutes
		max: 100, // Limit each IP to 100 requests per windowMs
		standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
		legacyHeaders: false, // Disable the `X-RateLimit-*` headers
	})
);
app.use("/bfhl", bfhlRouter);

export default app;
