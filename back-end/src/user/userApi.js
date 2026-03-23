/**
 * User API Routes
 * 
 * This module defines the Express router for user-related API endpoints.
 * It handles user registration and authentication routes.
 * 
 * @module userApi
 * @requires express
 * @requires ./userController.js
 */

import express from 'express';
import userController from './userController.js';

/**
 * Express router for user endpoints
 * @type {express.Router}
 */
const router = express.Router();

/**
 * POST /api/users
 * Creates a new user account
 * 
 * @route POST /api/users
 * @param {Object} req.body - Request body containing user data
 * @param {string} req.body.username - Unique username for the account
 * @param {string} req.body.password - User's password
 * @returns {Object} Success response or error message
 */
router.post('/users', userController.createUser.bind(userController));

export default router;
