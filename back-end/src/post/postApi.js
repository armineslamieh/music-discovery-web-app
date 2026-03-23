/**
 * Post API Routes
 * 
 * This module defines the Express router for post-related API endpoints.
 * It handles music review posts including creation, retrieval, updates, likes, and deletion.
 * 
 * @module postApi
 * @requires express
 * @requires ./postController.js
 */

import express from 'express';
import postController from './postController.js';

/**
 * Express router for post endpoints
 * @type {express.Router}
 */
const router = express.Router();

/**
 * POST /api/add-post
 * Creates a new music review post
 * 
 * @route POST /api/add-post
 * @param {Object} req.body - Request body containing post data
 * @param {string} req.body.username - Username of the post author
 * @param {string} req.body.password - User's password for authentication
 * @param {string} req.body.opinion - User's review/opinion of the track
 * @param {string} req.body.genre - Music genre of the track
 * @param {Object} req.body.track_details - Spotify track information
 * @param {string} req.body.track_details.track_id - Spotify track ID
 * @param {string} req.body.track_details.cover_url - Album cover image URL
 * @returns {Object} Success response or error message
 */
router.post('/add-post', postController.addPost.bind(postController));

/**
 * GET /api/posts
 * Retrieves music review posts with optional filtering and sorting
 * 
 * @route GET /api/posts
 * @param {string} [req.query.sortBy=created_at] - Sort field (created_at, likes)
 * @param {string} [req.query.genre] - Filter by music genre
 * @returns {Array} Array of post objects with user information
 */
router.get('/posts', postController.getPosts.bind(postController));

/**
 * POST /api/posts/:id/like
 * Increments the like count for a specific post
 * 
 * @route POST /api/posts/:id/like
 * @param {string} req.params.id - Post ID to like
 * @returns {Object} Success response or error message
 */
router.post('/posts/:id/like', postController.likePost.bind(postController));

/**
 * PUT /api/posts/:id
 * Updates the opinion/review text of a specific post
 * 
 * @route PUT /api/posts/:id
 * @param {string} req.params.id - Post ID to update
 * @param {Object} req.body - Request body containing updated data
 * @param {string} req.body.opinion - Updated review/opinion text
 * @returns {Object} Success response or error message
 */
router.put('/posts/:id', postController.updatePost.bind(postController));

/**
 * DELETE /api/posts/:id
 * Deletes a specific post
 * 
 * @route DELETE /api/posts/:id
 * @param {string} req.params.id - Post ID to delete
 * @returns {Object} Success response or error message
 */
router.delete('/posts/:id', postController.deletePost.bind(postController));

export default router;
