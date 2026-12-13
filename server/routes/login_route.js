import bcrypt from 'bcrypt';
import express from 'express';
import jwt from 'jsonwebtoken';
import { Login } from '../database_controller.js';

const router = express.Router();

router.get('/', async (req, res) => {
    const { email, password } = req.query;
    const user = await Login(`${email}`)
    const isMatch = await bcrypt.compareSync(password, user.password);
    if (isMatch) {
        const payload = { user: user.email, password: user.password }
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
        res.status(201).json({ ok: true, user: user.email, token:token });
    }
    else {
        res.status(401).json({ ok: false, message: 'incorrect email or password' });
    };
})


export default router;