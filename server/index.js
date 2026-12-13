// import dotenv from 'dotenv';
// dotenv.config();

import express from 'express';
import cors from 'cors'


import loginRouter  from './routes/login_route.js';
import projectRouter  from './routes/project_route.js';
import postRouter from './routes/post_route.js';
import errorHandler from './middleware/error_handler.js';

const app = express();
const port = process.env.SERVER_PORT || 3000;
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(errorHandler)


app.use('/login', loginRouter);
app.use('/projects', projectRouter);
app.use('/posts', postRouter);
// app.use('/get-posts', postRouter);


app.listen(port, () => {
    console.log(`App is listening on port ${port}`);
})

