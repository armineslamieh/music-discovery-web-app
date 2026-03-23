window.addEventListener('DOMContentLoaded', function() {
    const addPostButton = document.querySelector('.add-post-submit-button');
    const trackSearchInput = document.getElementById('track-search-input');
    const trackList = document.getElementById('track-list');
    let selectedTrack = null;

    async function fetchSpotifyToken() {
        const response = await fetch('http://localhost:3000/api/spotify-token');
        const data = await response.json();
        return data.token;
    }

    async function searchSpotifyTracks(query) {
        const token = await fetchSpotifyToken();
        const response = await fetch(`https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=5`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        const data = await response.json();
        return data.tracks.items;
    }

    trackSearchInput.addEventListener('input', async function() {
        const query = trackSearchInput.value.trim();
        if (query.length > 2) {
            const tracks = await searchSpotifyTracks(query);
            trackList.innerHTML = '';
            tracks.forEach(track => {
                const li = document.createElement('li');
                li.textContent = `${track.name} by ${track.artists.map(artist => artist.name).join(', ')}`;
                li.addEventListener('click', function() {
                    selectedTrack = track;
                    trackSearchInput.value = `${track.name} by ${track.artists.map(artist => artist.name).join(', ')}`;
                    trackList.style.display = 'none';
                });
                trackList.appendChild(li);
            });
            trackList.style.display = 'block';
        } else {
            trackList.style.display = 'none';
        }
    });

    document.addEventListener('click', function(event) {
        if (!trackSearchInput.contains(event.target) && !trackList.contains(event.target)) {
            trackList.style.display = 'none';
        }
    });

    async function ensureUserExists(username, password) {
        const response = await fetch('http://localhost:3000/api/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            if (errorData.error !== 'User already exists.') {
                throw new Error('Failed to ensure user exists.');
            }
        }
    }

    addPostButton.addEventListener('click', async function(event) {
        event.preventDefault();
        const username = document.querySelector('#user-username').value;
        const password = document.querySelector('#user-password').value;
        const opinion = document.querySelector('#user-opinion').value;
        const genre = document.querySelector('#genre-select').value;

        if (!username || !password || !opinion || !selectedTrack) {
            alert('Please fill in all fields and select a track.');
            return;
        }

        try {
            await ensureUserExists(username, password);

            const trackDetails = {
                track_id: selectedTrack.id,
                track_name: selectedTrack.name,
                artist_name: selectedTrack.artists.map(artist => artist.name).join(', '),
                cover_url: selectedTrack.album.images[0]?.url
            };

            const response = await fetch('http://localhost:3000/api/add-post', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, password, opinion, genre, track_details: trackDetails }),
            });

            if (response.ok) {
                alert('Post added successfully.');
                document.querySelector('#user-username').value = '';
                document.querySelector('#user-password').value = '';
                document.querySelector('#user-opinion').value = '';
                document.querySelector('#genre-select').selectedIndex = 0;

                window.location.href = 'explore.html';
            } else {
                alert('Failed to add post. Please try again.');
            }
        } catch (error) {
            alert('An error occurred: ' + error.message);
        }
    });
});
