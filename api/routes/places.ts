import { Router } from 'express';
import fileDb from '../fileDb';

const placesRouter = Router();

placesRouter.get('/', async (_req, res) => {
    try {
        const places = await fileDb.getPlaces();
        res.send(places);
    } catch {
        res.status(500).send({ error: 'Internal server error' });
    }
});

placesRouter.get('/:id', async (req, res) => {
    try {
        const place = await fileDb.getPlaceById(req.params.id);
        if (!place) {
            res.status(404).send({ error: 'Place not found' });
            return;
        }
        res.send(place);
    } catch {
        res.status(500).send({ error: 'Internal server error' });
    }
});

placesRouter.post('/', async (req, res) => {
    try {
        if (!req.body.name || !req.body.name.trim()) {
            res.status(400).send({ error: 'Name field is required' });
            return;
        }

        const newPlace = await fileDb.addPlace({
            name: req.body.name,
            description: req.body.description,
        });

        res.status(201).send(newPlace);
    } catch {
        res.status(500).send({ error: 'Internal server error' });
    }
});

placesRouter.delete('/:id', async (req, res) => {
    try {
        const result = await fileDb.deletePlace(req.params.id);

        if (result.status === 'Not Found') {
            res.status(404).send({ error: 'Place not found' });
            return;
        }

        if (result.status === 'has dependencies') {
            res.status(400).send({ error: 'Cannot delete place with linked items' });
            return;
        }

        res.send({ message: 'Place deleted successfully' });
    } catch {
        res.status(500).send({ error: 'Internal server error' });
    }
});

export default placesRouter;