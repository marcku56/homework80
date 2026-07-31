import express from 'express';
import cors from 'cors';
import config from './config';
import fileDb from './fileDb';
import categoriesRouter from './routes/categories';
import placesRouter from './routes/places';
import itemsRouter from './routes/items';

const app = express();
const port = 8080;

app.use(cors());
app.use(express.json());
app.use(express.static(config.publicPath));

fileDb.init();

app.use('/categories', categoriesRouter);
app.use('/places', placesRouter);
app.use('/items', itemsRouter);

app.use((_req, res) => {
    res.status(404).send({ error: 'Not Found' });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});