export type Transaction = {
    id: string;
    amount: number;
    restaurant: string;
    timestamp: string; // ISO string
    category: 'Swiggy' | 'Zomato';
    items: string[];
    isHighRegret: boolean;
};

export type AIMood = 'Happy' | 'Neutral' | 'Disappointed' | 'Angry' | 'Savage';

export type RoastLevel = 1 | 2 | 3; // 1: Gentle, 2: Sarcastic, 3: Full-blown

export type SpendingSummary = {
    totalMonthly: number;
    eatingOutVsBudget: number; // Percentage
    shamePoints: number;
    mood: AIMood;
};
