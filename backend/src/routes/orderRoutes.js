import express from 'express';
import {create, getMy, getAll, updateStatus} from '../controllers/orderController.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import adminMiddleware from '../middlewares/adminMiddleware.js';

const router = express.Router();

//specific user routes
router.post('/', authMiddleware, create);
router.get('/my', authMiddleware, getMy);


//admin routes
router.get('/', authMiddleware, adminMiddleware, getAll);
router.put('/:id/status', authMiddleware, adminMiddleware, updateStatus);

export default router;