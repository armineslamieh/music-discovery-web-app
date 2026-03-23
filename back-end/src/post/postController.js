/**
 * Post Controller
 * 
 * This module contains the controller logic for post-related operations.
 * It handles HTTP requests and responses for music review posts, including
 * creation, retrieval, updates, likes, and deletion functionality.
 * 
 * @module postController
 * @requires ./postService.js
 * @requires ../user/userService.js
 */

import * as postService from './postService.js';
import * as userService from '../user/userService.js';

/**
 * Post Controller Class
 * 
 * Handles all post-related HTTP request processing and response formatting.
 * Acts as an intermediary between the API routes and the post service layer.
 */
class PostController {
    /**
     * Creates a new music review post
     * 
     * Validates the request data, authenticates the user, and creates a new post
     * with the provided track details and review opinion.
     * 
     * @async
     * @method addPost
     * @param {Object} req - Express request object
     * @param {Object} req.body - Request body
     * @param {string} req.body.username - Username of the post author
     * @param {string} req.body.password - User's password for authentication
     * @param {string} req.body.opinion - User's review/opinion of the track
     * @param {string} req.body.genre - Music genre of the track
     * @param {Object} req.body.track_details - Spotify track information
     * @param {string} req.body.track_details.track_id - Spotify track ID
     * @param {string} req.body.track_details.cover_url - Album cover image URL
     * @param {Object} res - Express response object
     * @returns {Promise<void>} HTTP response with success or error message
     */
    async addPost(req, res) {
        const { username, password, opinion, genre, track_details } = req.body;

        // Validate required fields
        if (!username || !password || !opinion || !genre || !track_details.track_id || !track_details.cover_url) {
            return res.status(400).json({ error: 'All fields are required.' });
        }

        try {
            // Authenticate user
            const user = userService.getUserByUsername(username);
            if (!user) {
                return res.status(404).json({ error: 'User not found.' });
            }

            // Create post through service layer
            postService.addPost({
                user_id: user.id,
                opinion,
                genre,
                track_id: track_details.track_id,
                cover_url: track_details.cover_url
            });
            res.status(201).json({ success: true });
        } catch (e) {
            console.error('Failed to save post:', e);
            res.status(500).json({ error: 'Failed to save post.' });
        }
    }

    /**
     * Retrieves music review posts with optional filtering and sorting
     * 
     * Fetches posts from the database with optional genre filtering and
     * sorting by different criteria (date, likes, etc.).
     * 
     * @async
     * @method getPosts
     * @param {Object} req - Express request object
     * @param {Object} req.query - Query parameters
     * @param {string} [req.query.sortBy=created_at] - Sort field (created_at, likes)
     * @param {string} [req.query.genre] - Filter by music genre
     * @param {Object} res - Express response object
     * @returns {Promise<void>} HTTP response with posts array or error message
     */
    async getPosts(req, res) {
        const sortBy = req.query.sortBy || 'created_at';
        const genre = req.query.genre || null;

        try {
            const posts = postService.getPosts(sortBy, genre);
            res.json(posts);
        } catch (e) {
            console.error('Failed to fetch posts:', e);
            res.status(500).json({ error: 'Failed to fetch posts.' });
        }
    }

    /**
     * Increments the like count for a specific post
     * 
     * Updates the like counter for the specified post ID.
     * 
     * @async
     * @method likePost
     * @param {Object} req - Express request object
     * @param {Object} req.params - Route parameters
     * @param {string} req.params.id - Post ID to like
     * @param {Object} res - Express response object
     * @returns {Promise<void>} HTTP response with success or error message
     */
    async likePost(req, res) {
        const postId = req.params.id;

        try {
            postService.likePost(postId);
            res.status(200).json({ success: true });
        } catch (e) {
            console.error('Failed to like post:', e);
            res.status(500).json({ error: 'Failed to like post.' });
        }
    }

    /**
     * Updates the opinion/review text of a specific post
     * 
     * Allows users to edit their review opinion for an existing post.
     * 
     * @async
     * @method updatePost
     * @param {Object} req - Express request object
     * @param {Object} req.params - Route parameters
     * @param {string} req.params.id - Post ID to update
     * @param {Object} req.body - Request body
     * @param {string} req.body.opinion - Updated review/opinion text
     * @param {Object} res - Express response object
     * @returns {Promise<void>} HTTP response with success or error message
     */
    async updatePost(req, res) {
        const postId = req.params.id;
        const { opinion } = req.body;

        try {
            postService.updatePost(postId, opinion);
            res.status(200).json({ success: true });
        } catch (e) {
            console.error('Failed to edit post:', e);
            res.status(500).json({ error: 'Failed to edit post.' });
        }
    }

    /**
     * Deletes a specific post
     * 
     * Removes the specified post from the database permanently.
     * 
     * @async
     * @method deletePost
     * @param {Object} req - Express request object
     * @param {Object} req.params - Route parameters
     * @param {string} req.params.id - Post ID to delete
     * @param {Object} res - Express response object
     * @returns {Promise<void>} HTTP response with success or error message
     */
    async deletePost(req, res) {
        const postId = req.params.id;

        try {
            postService.deletePost(postId);
            res.status(200).json({ success: true });
        } catch (e) {
            console.error('Failed to delete post:', e);
            res.status(500).json({ error: 'Failed to delete post.' });
        }
    }
}

/**
 * Export singleton instance of PostController
 * @type {PostController}
 */
export default new PostController();
