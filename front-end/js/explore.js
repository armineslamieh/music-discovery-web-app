window.addEventListener('DOMContentLoaded', async function() {
    const postsContainer = document.querySelector('.posts');
    const sortSelect = document.getElementById('sort-select');
    const genreSelect = document.getElementById('genre-select');

    async function fetchAndDisplayPosts(sortBy = 'created_at', genre = 'all') {
        try {
            const response = await fetch(`http://localhost:3000/api/posts?sortBy=${sortBy}&genre=${genre}`);
            const posts = await response.json();
            postsContainer.innerHTML = '';
            posts.forEach(post => {
                const newPost = document.createElement('article');
                newPost.classList.add('post');
                newPost.innerHTML = `
                    <img src="${post.cover_url}" alt="Music Cover">
                    <iframe src="https://open.spotify.com/embed/track/${post.track_id}" width="300" height="80" frameborder="0" allowtransparency="true" allow="encrypted-media"></iframe>
                    <h6 class="user-name">${post.username}</h6>
                    <hr class="separator">
                    <p class="user-message">${post.opinion}</p>
                    <section class="buttons">
                        <button class="like-button">Like (${post.likes})</button>
                        <button class="edit-button">Edit</button>
                        <button class="delete-button">Delete</button>
                    </section>
                `;
                postsContainer.appendChild(newPost);


                newPost.querySelector('.like-button').addEventListener('click', () => handleLike(post.id));
                newPost.querySelector('.edit-button').addEventListener('click', () => handleEdit(post.id, post.password));
                newPost.querySelector('.delete-button').addEventListener('click', () => handleDelete(post.id, post.password));
            });
        } catch (error) {
            postsContainer.innerHTML = '<p>Failed to load posts.</p>';
        }
    }

    async function handleLike(postId) {
        try {
            const response = await fetch(`http://localhost:3000/api/posts/${postId}/like`, {
                method: 'POST'
            });
            if (response.ok) {
                await fetchAndDisplayPosts();
            } else {
                console.error('Failed to like post');
            }
        } catch (error) {
            console.error('Error liking post:', error);
        }
    }

    async function handleEdit(postId) {
            const newOpinion = prompt('Enter new opinion:');
            try {
                const response = await fetch(`http://localhost:3000/api/posts/${postId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ opinion: newOpinion })
                });
                if (response.ok) {
                    await fetchAndDisplayPosts();
                } else {
                    console.error('Failed to edit post');
                }
            } catch (error) {
                console.error('Error editing post:', error);
            }
    }

    async function handleDelete(postId) {
            try {
                const response = await fetch(`http://localhost:3000/api/posts/${postId}`, {
                    method: 'DELETE'
                });
                if (response.ok) {
                    await fetchAndDisplayPosts();
                } else {
                    console.error('Failed to delete post');
                }
            } catch (error) {
                console.error('Error deleting post:', error);
            }
    }


    await fetchAndDisplayPosts();


    sortSelect.addEventListener('change', async function() {
        const sortBy = this.value === 'popularity' ? 'likes' : 'created_at';
        const genre = genreSelect.value;
        await fetchAndDisplayPosts(sortBy, genre);
    });


    genreSelect.addEventListener('change', async function() {
        const genre = this.value;
        const sortBy = sortSelect.value === 'popularity' ? 'likes' : 'created_at';
        await fetchAndDisplayPosts(sortBy, genre);
    });
});
