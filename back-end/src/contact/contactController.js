
/**
 * Contact Controller
 * 
 * This module contains the controller logic for contact form operations.
 * It handles HTTP requests and responses for contact form submissions,
 * including validation and message storage functionality.
 * 
 * @module contactController
 * @requires ./contactService.js
 */

import * as contactService from './contactService.js';

/**
 * Contact Controller Class
 * 
 * Handles all contact form related HTTP request processing and response formatting.
 * Acts as an intermediary between the API routes and the contact service layer.
 */
class ContactController {
    /**
     * Submits a contact form message
     * 
     * Validates the request data, calls the contact service to store the message,
     * and returns appropriate HTTP responses.
     * 
     * @async
     * @method submitContact
     * @param {Object} req - Express request object
     * @param {Object} req.body - Request body
     * @param {string} req.body.name - Name of the person submitting the form
     * @param {string} [req.body.email] - Optional email address of the submitter
     * @param {string} req.body.message - The contact message content
     * @param {Object} res - Express response object
     * @returns {Promise<void>} HTTP response with success or error message
     */
    async submitContact(req, res) {
        const { name, email, message } = req.body;

        // Validate required fields
        if (!name || !message) {
            return res.status(400).json({ error: 'Name and message are required.' });
        }

        try {
            // Store contact message through service layer
            contactService.submitContactMessage({ name, email, message });
            res.status(201).json({ success: true });
        } catch (e) {
            console.error('Failed to save contact message:', e);
            res.status(500).json({ error: 'Failed to save message.' });
        }
    }
}

/**
 * Export singleton instance of ContactController
 * @type {ContactController}
 */
export default new ContactController();
