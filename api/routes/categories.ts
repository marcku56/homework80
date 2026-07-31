import { Router } from 'express';
import fileDb from '../fileDb';

const categoriesRouter = Router();

categoriesRouter.get('/', async (_req, res) => {
    try {
        const categories = await fileDb.getCategories();
        res.send(categories);
    } catch {
        res.status(500).send({ error: 'Internal server error' });
    }
});

categoriesRouter.get('/:id', async (req, res) => {
    try {
        const category = await fileDb.getCategoryById(req.params.id);
        if (!category) {
            res.status(404).send({ error: 'Category not found' });
            return;
        }
        res.send(category);
    } catch {
        res.status(500).send({ error: 'Internal server error' });
    }
});

categoriesRouter.post('/', async (req, res) => {
    try {
        if (!req.body.name || !req.body.name.trim()) {
            res.status(400).send({ error: 'Name field is required' });
            return;
        }

        const newCategory = await fileDb.addCategory({
            name: req.body.name,
            description: req.body.description,
        });

        res.status(201).send(newCategory);
    } catch {
        res.status(500).send({ error: 'Internal server error' });
    }
});

categoriesRouter.delete('/:id', async (req, res) => {
    try {
        const result = await fileDb.deleteCategory(req.params.id);

        if (result.status === 'Not Found') {
            res.status(404).send({ error: 'Category not found' });
            return;
        }

        if (result.status === 'has dependencies') {
            res.status(400).send({ error: 'Cannot delete category with linked items' });
            return;
        }

        res.send({ message: 'Category deleted successfully' });
    } catch {
        res.status(500).send({ error: 'Internal server error' });
    }
});

export default categoriesRouter;