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

import path from 'path';
app.set('view engine', 'ejs');
app.set('views', path.join(process.cwd(), 'src', 'views'));


app.post('/health', (req, res) => {
    res.status(200).send('Server is healthy');
});

// GET route for all queries with pagination
app.get('/queries', async (req, res, next) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 10;
        const skip = (page - 1) * limit;
        const total = await Query.countDocuments();
        const totalPages = Math.ceil(total / limit);
        const queries = await Query.find().sort({ createdAt: -1 }).skip(skip).limit(limit);
        res.render('queries', {
            queries,
            currentPage: page,
            totalPages
        });
    } catch (error) {
        next(error);
    }
});

// GET route for a single query (dynamic routing)
app.get('/queries/:id', async (req, res, next) => {
    try {
        const query = await Query.findById(req.params.id);
        if (!query) {
            return res.status(404).send('Query not found');
        }
        res.render('query', { query });
    } catch (error) {
        next(error);
    }
});

app.post('/form-submit', async (req, res, next) => {
    try {
        const sourceWebsite = req.body.sourceWebsite;
        const query = new Query(req.body);
        await query.save();
        if(sourceWebsite == "glocal-design"){
            res.redirect("https://www.glocaldesign.in/");
        }
        res.status(201).send('Form submitted successfully');
    } catch (error) {
        next(error);
    }
});

// Global error handler
app.use((err, req, res, next) => {
    console.error(err);
    if (res.headersSent) return next(err);
    res.status(err.status || 500);
    if (req.accepts('html')) {
        res.send(`<h1>Error</h1><pre>${err.message}</pre>`);
    } else {
        res.json({ error: err.message });
    }
});

export default app;