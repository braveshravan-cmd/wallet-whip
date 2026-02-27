import { Transaction } from './types';

export const MOCK_TRANSACTIONS: Transaction[] = [
    {
        id: '1',
        amount: 650,
        restaurant: 'Burger King',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
        category: 'Swiggy',
        items: ['Whopper Meal', 'Cheese Fries'],
        isHighRegret: true,
    },
    {
        id: '2',
        amount: 1200,
        restaurant: 'Biryani Blues',
        timestamp: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString(), // Yesterday night
        category: 'Zomato',
        items: ['Mutton Biryani', 'Coke', 'Extra Salan'],
        isHighRegret: true,
    },
    {
        id: '3',
        amount: 250,
        restaurant: 'Starbucks',
        timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
        category: 'Swiggy',
        items: ['Java Chip Frappuccino'],
        isHighRegret: false,
    },
    {
        id: '4',
        amount: 800,
        restaurant: 'Pizzahut',
        timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        category: 'Zomato',
        items: ['Margherita Pizza', 'Garlic Bread'],
        isHighRegret: true,
    },
    {
        id: '5',
        amount: 150,
        restaurant: 'Chai Point',
        timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        category: 'Swiggy',
        items: ['Masala Chai'],
        isHighRegret: false,
    }
];
