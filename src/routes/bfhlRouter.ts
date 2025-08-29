import { Router } from "express";
import { postBfhl } from "../controllers/bfhlController.js";
import { validateBfhlRequest } from "../middlewares/validator.js";

export const bfhlRouter = Router();
bfhlRouter.post("/", validateBfhlRequest, postBfhl);
export default bfhlRouter;
