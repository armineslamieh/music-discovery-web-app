/**
 * Main Application Entry Point
 * 
 * This is the main server file for the Uni-Underated music review application.
 * It sets up the Express server, configures middleware, initializes the database,
 * and registers all API routes.
 * 
 * @module index
 * @requires express
 * @requires cors
 * @requires ../db/dbSetup.js
 * @requires ./contact/contactApi.js
 * @requires ./post/postApi.js
 * @requires ./spotify/spotify-api.js
 * @requires ./user/userApi.js
 */

import express from 'express';
import cors from 'cors';
import { setupDatabase } from '../db/dbSetup.js';
import contactApiRouter from './contact/contactApi.js';
import postApiRouter from './post/postApi.js';
import spotifyApiRouter from './spotify/spotify-api.js';
import userApiRouter from './user/userApi.js';

/**
 * Express application instance
 * @type {express.Application}
 */
const app = express();

// Configure middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Parse JSON request bodies

// Initialize database schema
setupDatabase();

// Register API routes
app.use('/api', contactApiRouter);  // Contact form endpoints
app.use('/api', postApiRouter);     // Music post endpoints
app.use('/api', spotifyApiRouter);  // Spotify integration endpoints
app.use('/api', userApiRouter);     // User management endpoints

/**
 * Server port configuration
 * @type {number}
 */
const port = 3000;

/**
 * Start the Express server
 */
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
