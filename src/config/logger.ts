import pino from "pino";
import pinoHttp from "pino-http";

const logger = pino.pino({
	level: process.env.NODE_ENV === "production" ? "info" : "debug",
	transport:
		process.env.NODE_ENV !== "production"
			? {
					target: "pino-pretty",
					options: {
						colorize: true,
						singleLine: true,
						messageFormat:
							"{req.method} {req.url} {res.statusCode} - {responseTime}ms",
						ignore: "pid,hostname,req,res,responseTime",
					},
				}
			: undefined,
});

export const httpLogger = pinoHttp.pinoHttp({
	logger,
	customLogLevel: function (req, res, err) {
		if (res.statusCode >= 400 && res.statusCode < 500) {
			return "warn";
		} else if (res.statusCode >= 500 || err) {
			return "error";
		}
		return "info";
	},
	serializers: {
		req(req) {
			return {
				method: req.method,
				url: req.url,
			};
		},
		res(res) {
			return {
				statusCode: res.statusCode,
			};
		},
	},
});
