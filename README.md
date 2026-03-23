# Music Discovery Web App

A full-stack web application for discovering, organizing, and sharing music recommendations.

Users can browse music entries, filter content by genre, sort results, and interact with posts through actions such as liking, editing, and deleting. The project includes a static frontend and a Node.js/Express backend connected to a SQLite database.

## Features

- Browse music recommendation posts
- Filter by genre
- Sort displayed content
- Like, edit, and delete entries
- Contact page
- Persistent data storage with SQLite

## Tech Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express
- SQLite

## Project Structure


front-end/   # Static frontend
back-end/    # Express backend and SQLite database


Getting Started
Run backend
cd back-end
npm install
npm start

Run frontend
Use a local static server from the front-end folder:

cd front-end
python3 -m http.server 8080

Then open:
http://localhost:8080

Screenshot
![Tracks](/screenshots/tracks.png)

What I Learned:
Building a full-stack app with a static frontend and Express backend
Connecting a frontend interface to REST-style backend endpoints
Working with SQLite for local persistent storage
Implementing CRUD-style interactions in a web app
Structuring a small full-stack project


Future Improvements:
Add authentication
Improve mobile responsiveness
Add search
Improve playlist and user profile features