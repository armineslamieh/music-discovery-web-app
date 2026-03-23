/**
 * Database Setup Module
 * 
 * This module handles the initialization and setup of the SQLite database schema.
 * It creates all necessary tables for the application including users, posts, and contact messages.
 * 
 * @module dbSetup
 * @requires ./db.js
 */

import db from "./db.js";

/**
 * Sets up the database schema by creating all required tables
 * 
 * Creates the following tables:
 * - users: Stores user authentication information
 * - posts: Stores music review posts with track details
 * - contact_messages: Stores contact form submissions
 * 
 * Each table creation is wrapped in a try-catch block to handle errors gracefully.
 * 
 * @function setupDatabase
 * @returns {void}
 */
export function setupDatabase() {
    // Create users table for authentication
    try {
        db.prepare(`CREATE TABLE IF NOT EXISTS users
                    (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        username TEXT NOT NULL UNIQUE,
                        password TEXT NOT NULL
                    )`).run();
    } catch (e) {
        console.error('Failed to create users table:', e);
    }

    // Create posts table for music reviews
    try {
        db.prepare(`CREATE TABLE IF NOT EXISTS posts
        (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            opinion TEXT NOT NULL,
            genre TEXT NOT NULL,
            track_id TEXT NOT NULL,
            cover_url TEXT NOT NULL,
            likes INTEGER DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
            )`).run();
    } catch (e) {
        console.error('Failed to create posts table:', e);
    }

    // Create contact_messages table for contact form submissions
    try {
        db.prepare(`CREATE TABLE IF NOT EXISTS contact_messages
                    (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        name TEXT NOT NULL,
                        email TEXT,
                        message TEXT NOT NULL,
                        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
                    )`).run();
    } catch (e) {
        console.error('Failed to create contact_messages table:', e);
    }
}
