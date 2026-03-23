import fetch from 'node-fetch';

class SpotifyController {
    async getSpotifyAccessToken() {
        const clientId = '01135973bb4744ab861ae47a26e18f57';
        const clientSecret = '431f595f722946679b872c64a2e5a3cc';
        
        const response = await fetch('https://accounts.spotify.com/api/token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Authorization': 'Basic ' + Buffer.from(clientId + ':' + clientSecret).toString('base64')
            },
            body: 'grant_type=client_credentials'
        });
        
        const data = await response.json();
        return data.access_token;
    }

    async getToken(req, res) {
        try {
            const token = await this.getSpotifyAccessToken();
            res.json({ token });
        } catch (error) {
            res.status(500).json({ error: 'Failed to obtain Spotify access token' });
        }
    }
}

export default new SpotifyController();