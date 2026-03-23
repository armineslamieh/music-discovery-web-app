/**
 * User Service Module
 * 
 * This module contains the business logic and database operations for user management.
 * It provides functions for creating users, retrieving user information, and other
 * user-related database operations.
 * 
 * @module userService
 * @requires ../../db/db.js
 */

import db from '../../db/db.js';

/**
 * Creates a new user in the database
 * 
 * Inserts a new user record with the provided username and password.
 * The username must be unique as enforced by the database schema.
 * 
 * @function createUser
 * @param {Object} userData - User data object
 * @param {string} userData.username - Unique username for the account
 * @param {string} userData.password - User's password (should be hashed in production)
 * @returns {Object} Database operation result containing lastInsertRowid and changes
 * @throws {Error} If username already exists or database operation fails
 */
export function createUser({ username, password }) {
    return db.prepare('INSERT INTO users (username, password) VALUES (?, ?)')
        .run(username, password);
}

/**
 * Retrieves a user by their username
 * 
 * Searches for a user in the database using their unique username.
 * Returns the complete user record if found.
 * 
 * @function getUserByUsername
 * @param {string} username - The username to search for
 * @returns {Object|undefined} User object if found, undefined if not found
 * @property {number} id - User's unique ID
 * @property {string} username - User's username
 * @property {string} password - User's password hash
 */
export function getUserByUsername(username) {
    return db.prepare('SELECT * FROM users WHERE username = ?').get(username);
}
