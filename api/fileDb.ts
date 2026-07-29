import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Category, CategoryMutation, Place, PlaceMutation, Item, ItemMutation } from './types';

const filename = path.join(__dirname, 'db.json');

interface Schema {
    categories: Category[];
    places: Place[];
    items: Item[];
}

let data: Schema = {
    categories: [],
    places: [],
    items: [],
};

const fileDb = {
    async init() {
        try {
            const fileContent = await fs.readFile(filename, 'utf-8');
            data = JSON.parse(fileContent);
        } catch {
            data = { categories: [], places: [], items: [] };
            await this.save();
        }
    },

    async save() {
        await fs.writeFile(filename, JSON.stringify(data, null, 2));
    },

    async getCategories() {
        return data.categories.map(({ id, name }) => ({ id, name }));
    },

    async getCategoryById(id: string) {
        return data.categories.find(c => c.id === id) || null;
    },

    async addCategory(mutation: CategoryMutation) {
        const newCategory: Category = {
            id: crypto.randomUUID(),
            name: mutation.name.trim(),
            description: mutation.description ? mutation.description.trim() : null,
        };
        data.categories.push(newCategory);
        await this.save();
        return newCategory;
    },

    async deleteCategory(id: string) {
        const index = data.categories.findIndex(c => c.id === id);
        if (index === -1) return { status: 'Not Found' };

        const hasItems = data.items.some(i => i.categoryId === id);
        if (hasItems) return { status: 'has dependencies' };

        data.categories.splice(index, 1);
        await this.save();
        return { status: 'success' };
    },

    async getPlaces() {
        return data.places.map(({ id, name }) => ({ id, name }));
    },

    async getPlaceById(id: string) {
        return data.places.find(p => p.id === id) || null;
    },

    async addPlace(mutation: PlaceMutation) {
        const newPlace: Place = {
            id: crypto.randomUUID(),
            name: mutation.name.trim(),
            description: mutation.description ? mutation.description.trim() : null,
        };
        data.places.push(newPlace);
        await this.save();
        return newPlace;
    },

    async deletePlace(id: string) {
        const index = data.places.findIndex(p => p.id === id);
        if (index === -1) return { status: 'Not Found' };

        const hasItems = data.items.some(i => i.placeId === id);
        if (hasItems) return { status: 'has dependencies' };

        data.places.splice(index, 1);
        await this.save();
        return { status: 'success' };
    },

    async getItems() {
        return data.items.map(({ id, name, categoryId, placeId }) => ({
            id,
            name,
            categoryId,
            placeId,
        }));
    },

    async getItemById(id: string) {
        return data.items.find(i => i.id === id) || null;
    },

    async addItem(mutation: ItemMutation) {
        const newItem: Item = {
            id: crypto.randomUUID(),
            categoryId: mutation.categoryId,
            placeId: mutation.placeId,
            name: mutation.name.trim(),
            description: mutation.description ? mutation.description.trim() : null,
            photo: mutation.photo || null,
            createdAt: new Date().toISOString(),
        };
        data.items.push(newItem);
        await this.save();
        return newItem;
    },

    async deleteItem(id: string) {
        const index = data.items.findIndex(i => i.id === id);
        if (index === -1) return false;

        data.items.splice(index, 1);
        await this.save();
        return true;
    }
};

export default fileDb;