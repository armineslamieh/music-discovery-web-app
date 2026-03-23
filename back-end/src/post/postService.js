/**
 * Post Service Module
 * 
 * This module contains the business logic and database operations for music review posts.
 * It provides functions for creating, retrieving, updating, liking, and deleting posts,
 * as well as handling post filtering and sorting functionality.
 * 
 * @module postService
 * @requires ../../db/db.js
 */

import db from '../../db/db.js';

/**
 * Creates a new music review post in the database
 * 
 * Inserts a new post record with the provided user ID, opinion, genre,
 * and Spotify track information.
 * 
 * @function addPost
 * @param {Object} postData - Post data object
 * @param {number} postData.user_id - ID of the user creating the post
 * @param {string} postData.opinion - User's review/opinion of the track
 * @param {string} postData.genre - Music genre of the track
 * @param {string} postData.track_id - Spotify track ID
 * @param {string} postData.cover_url - Album cover image URL
 * @returns {Object} Database operation result containing lastInsertRowid and changes
 * @throws {Error} If database operation fails
 */
export function addPost({ user_id, opinion, genre, track_id, cover_url }) {
    return db.prepare('INSERT INTO posts (user_id, opinion, genre, track_id, cover_url) VALUES (?, ?, ?, ?, ?)')
        .run(user_id, opinion, genre, track_id, cover_url);
}

/**
 * Retrieves music review posts with optional filtering and sorting
 * 
 * Fetches posts from the database with user information joined.
 * Supports filtering by genre and sorting by different criteria.
 * 
 * @function getPosts
 * @param {string} [sortBy='created_at'] - Field to sort by (created_at, likes, etc.)
 * @param {string|null} [genre=null] - Genre to filter by, or null for all genres
 * @returns {Array} Array of post objects with user information
 * @property {number} id - Post ID
 * @property {number} user_id - User ID of the post author
 * @property {string} username - Username of the post author
 * @property {string} opinion - User's review/opinion
 * @property {string} genre - Music genre
 * @property {string} track_id - Spotify track ID
 * @property {string} cover_url - Album cover image URL
 * @property {number} likes - Number of likes
 * @property {string} created_at - Post creation timestamp
 */
export function getPosts(sortBy = 'created_at', genre = null) {
    let query = `SELECT posts.*, users.username FROM posts JOIN users ON posts.user_id = users.id`;
    const params = [];

    // Add genre filter if specified and not 'all'
    if (genre && genre !== 'all') {
        query += ` WHERE genre = ?`;
        params.push(genre);
    }

    // Add sorting (DESC for most recent/most liked first)
    query += ` ORDER BY ${sortBy} DESC`;
    return db.prepare(query).all(...params);
}

/**
 * Increments the like count for a specific post
 * 
 * Updates the likes counter by adding 1 to the current value
 * for the specified post ID.
 * 
 * @function likePost
 * @param {string|number} postId - ID of the post to like
 * @returns {Object} Database operation result containing changes
 * @throws {Error} If post doesn't exist or database operation fails
 */
export function likePost(postId) {
    return db.prepare('UPDATE posts SET likes = likes + 1 WHERE id = ?').run(postId);
}

/**
 * Updates the opinion/review text of a specific post
 * 
 * Allows modification of the review opinion for an existing post.
 * Only the opinion field can be updated.
 * 
 * @function updatePost
 * @param {string|number} postId - ID of the post to update
 * @param {string} opinion - New opinion/review text
 * @returns {Object} Database operation result containing changes
 * @throws {Error} If post doesn't exist or database operation fails
 */
export function updatePost(postId, opinion) {
    return db.prepare('UPDATE posts SET opinion = ? WHERE id = ?').run(opinion, postId);
}

/**
 * Deletes a specific post from the database
 * 
 * Permanently removes the post record with the specified ID.
 * This operation cannot be undone.
 * 
 * @function deletePost
 * @param {string|number} postId - ID of the post to delete
 * @returns {Object} Database operation result containing changes
 * @throws {Error} If post doesn't exist or database operation fails
 */
export function deletePost(postId) {
    return db.prepare('DELETE FROM posts WHERE id = ?').run(postId);
}
