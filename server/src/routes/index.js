import express from 'express';
import dotenv from "dotenv";

dotenv.config();
import { login, getDemoCredentials } from '../controllers/auth.js';
import {
  getAllCustomers,
  getCustomerById,
  getMatches,
  sendMatch,
  updateCustomerNotes,
  searchCustomers
} from '../controllers/customers.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Public Routes
router.post('/login', login);
router.get('/demo-credentials', getDemoCredentials);

// Protected Routes (require JWT token)
router.get('/customers', authenticateToken, getAllCustomers);
router.get('/customers/:id', authenticateToken, getCustomerById);
router.get('/customers/:customerId/matches', authenticateToken, getMatches);
router.post('/matches/send', authenticateToken, sendMatch);
router.put('/customers/:customerId/notes', authenticateToken, updateCustomerNotes);
router.get('/search', authenticateToken, searchCustomers);

export default router;
