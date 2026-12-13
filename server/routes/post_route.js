import express from 'express';
import multer from 'multer'
const router = express.Router()
import auth from '../middleware/auth.js'
import { createPost, getPosts } from '../database_controller.js'

router.get('/', async (req, res) => {
    const response = await getPosts();
    return response.ok ? res.status(200).json({ ok: true, posts: response.posts }) :
        res.status(500).json({ ok: false, message: response.message })
})

router.get('/:id', async (req, res) => {
    const id = req.params.id;
    const response = await getPosts(id)
    response.ok ? res.status(200).json({ post: response.posts }) : res.status(404).json({ message: 'no matchin post' })
})

router.post('/create', async (req, res) => {
    const { title, excerpt, content, cover_image_url, read_time, published, tags } = req.body;
    const response = await createPost(title, excerpt, content, cover_image_url, read_time, JSON.stringify(tags), published);
    return response.ok ? res.status(201).json({ ok: true, 'insertId': response.insertId }) : res.status(500).json({ ok: false, message: response.message })
});

export default router;