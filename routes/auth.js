import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt'; // Usa bcryptjs se è quello installato nel package.json
import { getUsers } from '../utils/db.js'; // Adatta al nome esatto della funzione in db.js

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const users = await getUsers();
  const user = users.find((u) => u.username === username);

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  // Se le password in ./data/ sono hashate con bcrypt:
  const isMatch = await bcrypt.compare(password, user.password);
  // (Se invece sono in chiaro nei file JSON di seed, usa: const isMatch = password === user.password;)

  if (!isMatch) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }

  const token = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  return res.status(200).json({ token });
});

export default router;