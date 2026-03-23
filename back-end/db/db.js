/**
 * Database Connection Module
 * 
 * This module establishes a connection to the SQLite database using better-sqlite3.
 * It creates a singleton database instance that can be imported and used throughout the application.
 * 
 * @module db
 * @requires better-sqlite3
 */

import Database from 'better-sqlite3';

/**
 * SQLite database instance
 * @type {Database}
 */
let db;

try {
    // Initialize database connection to the SQLite file
    db = new Database('db/underated.sqlite');
    console.log('Database connected!');
} catch (e) {
    console.error('Database not found!', e);
    throw e;
}

/**
 * Export the database instance for use in other modules
 * @type {Database}
 */
export default db;

