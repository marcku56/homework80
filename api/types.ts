export interface Category {
    id: string;
    name: string;
    description?: string | null;
}

export type CategoryMutation = Omit<Category, 'id'>;

export interface Place {
    id: string;
    name: string;
    description?: string | null;
}

export type PlaceMutation = Omit<Place, 'id'>;

export interface Item {
    id: string;
    categoryId: string;
    placeId: string;
    name: string;
    description?: string | null;
    photo?: string | null;
    createdAt: string;
}

export type ItemMutation = Omit<Item, 'id' | 'createdAt'>;