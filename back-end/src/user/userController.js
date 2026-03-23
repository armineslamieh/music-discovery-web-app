/**
 * User Controller
 * 
 * This module contains the controller logic for user-related operations.
 * It handles HTTP requests and responses for user management functionality,
 * including user registration and validation.
 * 
 * @module userController
 * @requires ./userService.js
 */

import * as userService from './userService.js';

/**
 * User Controller Class
 * 
 * Handles all user-related HTTP request processing and response formatting.
 * Acts as an intermediary between the API routes and the user service layer.
 */
class UserController {
    /**
     * Creates a new user account
     * 
     * Validates the request data, calls the user service to create the user,
     * and returns appropriate HTTP responses.
     * 
     * @async
     * @method createUser
     * @param {Object} req - Express request object
     * @param {Object} req.body - Request body
     * @param {string} req.body.username - Username for the new account
     * @param {string} req.body.password - Password for the new account
     * @param {Object} res - Express response object
     * @returns {Promise<void>} HTTP response with success or error message
     */
    async createUser(req, res) {
        const { username, password } = req.body;

        // Validate required fields
        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required.' });
        }

        try {
            // Create user through service layer
            userService.createUser({ username, password });
            res.status(201).json({ success: true });
        } catch (e) {
            console.error('Failed to create user:', e);
            res.status(500).json({ error: 'Failed to create user.' });
        }
    }
}

/**
 * Export singleton instance of UserController
 * @type {UserController}
 */
export default new UserController();
