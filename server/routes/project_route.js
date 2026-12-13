import dotenv from 'dotenv';
dotenv.config();

import express from 'express'
import auth from '../middleware/auth.js';
import { createProject, getProjects } from '../database_controller.js';

const router = express.Router();

router.get('/', async (req, res) => {
    const response = await getProjects();
    return response.ok ? res.status(200).json({ ok: true, 'projects': response.projects }) : res.status(500).json({ ok: false, 'message': response.message })
});


router.post('/create', auth, async (req, res) => {
    const {
        title, description, long_desc,
        live_url, repo_url, year,
        status, featured, image_url,
        tech } = req.body;
    const response = await createProject(
        title, description, long_desc,
        live_url, repo_url, year, status,
        featured, image_url, JSON.stringify(tech));
    response.ok ? res.status(201).json({ ok: true, 'insertId': response.insertId }) : res.status(500).json({ ok: false, message: 'Internal server error' });
});


export default router;