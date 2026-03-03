import { Router } from 'express';
import userController from '../controllers/user.controller';
import validate from '../middlewares/validate.middleware';
import { createUserSchema, loginSchema } from '../validators/user.schema';

const router = Router();

/**
 * Public Routes
 */
router.post('/register', validate(createUserSchema), userController.register);
router.post('/login', validate(loginSchema), userController.login);

export default router;
