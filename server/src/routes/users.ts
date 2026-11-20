// Import Router
// Import getCurrentUser
// Import the auth middleware
import { Router } from "express";
import { getCurrentUser } from "../controllers/users.js";
import { authMiddleware } from "../middleware/auth.js";

const usersRouter = Router();
usersRouter.use(authMiddleware);

usersRouter.get('/me', getCurrentUser);

export { usersRouter };