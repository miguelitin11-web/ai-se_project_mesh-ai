import type { Request, Response } from 'express';
import { Router } from 'express';
import { authRouter} from './auth.js';
import { chatsRouter } from './chats.js';
import { documentsRouter } from './documents.js';
import queryRouter from './query.js';
import { usersRouter } from './users.js';

const router = Router();

router.use('/chats', chatsRouter);

router.use('/auth', authRouter);

router.use('/documents', documentsRouter);

router.use('/query', queryRouter);

router.use('/users', usersRouter);

export default router;


