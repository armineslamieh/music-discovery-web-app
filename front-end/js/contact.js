window.addEventListener('DOMContentLoaded', function() {
    const sendButton = document.querySelector('.contact-button');
    sendButton.addEventListener('click', async function() {
        const name = document.getElementById('user-contact-name').value.trim();
        const email = document.getElementById('user-contact-email').value.trim();
        const message = document.getElementById('contact-tell-us-anything').value.trim();

        if (!name || !message) {
            alert('Please fill in your name and message.');
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, message }),
            });

            if (response.ok) {
                alert('Thank you for your message!');
                document.getElementById('user-contact-name').value = '';
                document.getElementById('user-contact-email').value = '';
                document.getElementById('contact-tell-us-anything').value = '';
            } else {
                alert('Failed to send message. Please try again.');
            }
        } catch (error) {
            alert('Error sending message.');
        }
    });
}); 