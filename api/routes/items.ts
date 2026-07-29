import { Router } from 'express';
import fileDb from '../fileDb';
import { upload } from '../multer';

const itemsRouter = Router();

itemsRouter.get('/', async (_req, res) => {
    try {
        const items = await fileDb.getItems();
        res.send(items);
    } catch {
        res.status(500).send({ error: 'Internal server error' });
    }
});

itemsRouter.get('/:id', async (req, res) => {
    try {
        const item = await fileDb.getItemById(req.params.id);
        if (!item) {
            res.status(404).send({ error: 'Item not found' });
            return;
        }
        res.send(item);
    } catch {
        res.status(500).send({ error: 'Internal server error' });
    }
});

itemsRouter.post('/', upload.single('photo'), async (req, res) => {
    try {
        const { name, categoryId, placeId, description } = req.body;

        if (!name || !name.trim() || !categoryId || !placeId) {
            res.status(400).send({ error: 'Name categoryId and placeId are required fields' });
            return;
        }

        const category = await fileDb.getCategoryById(categoryId);
        const place = await fileDb.getPlaceById(placeId);

        if (!category || !place) {
            res.status(400).send({ error: 'Invalid categoryId or placeId' });
            return;
        }

        const newItem = await fileDb.addItem({
            name,
            categoryId,
            placeId,
            description,
            photo: req.file ? `uploads/${req.file.filename}` : null,
        });

        res.status(201).send(newItem);
    } catch {
        res.status(500).send({ error: 'Internal server error' });
    }
});

itemsRouter.delete('/:id', async (req, res) => {
    try {
        const isDeleted = await fileDb.deleteItem(req.params.id);

        if (!isDeleted) {
            res.status(404).send({ error: 'Item not found' });
            return;
        }

        res.send({ message: 'Item deleted successfully' });
    } catch {
        res.status(500).send({ error: 'Internal server error' });
    }
});

export default itemsRouter;