import { Router } from 'express';
import {
  signup,
  login,
  getAllUsers,
  approveUser,
  deleteUser,
  updateUserPassword,
} from '../controllers/authController.js';
import { protect, adminOnly } from '../middleware/authMiddleware.js';

const router = Router();

// Public auth routes
router.post('/signup', signup);
router.post('/login', login);

// Admin-only user management
router.get('/admin/users', protect, adminOnly, getAllUsers);
router.patch('/admin/users/:id/approve', protect, adminOnly, approveUser);
router.patch('/admin/users/:id/password', protect, adminOnly, updateUserPassword);
router.delete('/admin/users/:id', protect, adminOnly, deleteUser);

export default router;

