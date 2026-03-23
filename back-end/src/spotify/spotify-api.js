import express from 'express';
import spotifyController from './spotifyController.js';

const router = express.Router();

// Route definitions - delegate to controller
router.get('/spotify-token', spotifyController.getToken.bind(spotifyController));

export default router;
