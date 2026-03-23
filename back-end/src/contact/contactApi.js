/**
 * Contact API Routes
 * 
 * This module defines the Express router for contact form related API endpoints.
 * It handles contact form submissions and message storage functionality.
 * 
 * @module contactApi
 * @requires express
 * @requires ./contactController.js
 */

import express from 'express';
import contactController from './contactController.js';

/**
 * Express router for contact endpoints
 * @type {express.Router}
 */
const router = express.Router();

/**
 * POST /api/contact
 * Submits a contact form message
 * 
 * @route POST /api/contact
 * @param {Object} req.body - Request body containing contact form data
 * @param {string} req.body.name - Name of the person submitting the form
 * @param {string} [req.body.email] - Optional email address of the submitter
 * @param {string} req.body.message - The contact message content
 * @returns {Object} Success response or error message
 */
router.post('/contact', contactController.submitContact.bind(contactController));

export default router;