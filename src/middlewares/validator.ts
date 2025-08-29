import { Request, Response, NextFunction } from "express";

export const validateBfhlRequest = (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	const { data } = req.body;

	if (!data || !Array.isArray(data)) {
		return res.status(400).json({
			is_success: false,
			error: "Invalid request format: 'data' field must be an array.",
		});
	}

	next();
};
