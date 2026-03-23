
import db from '../../db/db.js';

export function submitContactMessage({ name, email, message }) {
    return db.prepare('INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)')
        .run(name, email, message);
}
