import express from 'express';
import cors from 'cors';
import Query from './models/query.model.js';
import { connectDB } from './db/index.js';
const app = express();
// import userRoutes from './routers/auth.route.js'
// import adminRoutes from './routers/admin.route.js';
// import instructorRoutes from './routers/instructor.route.js';
// import courseRoutes from './routers/course.route.js'

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: true,
    credentials: true
}));


app.post('/health', (req, res) => {
    res.status(200).send('Server is healthy');
});

app.post('/form-submit', async (req, res) => {
    try {
        const query = new Query(req.body);
        await query.save();
        res.status(201).send('Form submitted successfully');
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});



export default app;