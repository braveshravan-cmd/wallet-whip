import { Transaction, AIMood, RoastLevel } from './types';

export const ROASTS = {
    1: [
        "Treating yourself again? I'll allow it... for now.",
        "A small snack? That's how it starts, you know.",
        "Feeding the soul, starving the bank account."
    ],
    2: [
        "Another delivery? Do you even know where your kitchen is?",
        "₹500 for a burger? You're basically sponsoring the delivery guy's wedding at this point.",
        "Late night cravings? Your wallet is crying, but your stomach is winning."
    ],
    3: [
        "FINANCIAL INTERVENTION REQUIRED. Stop ordering, start cooking!",
        "You've spent enough on Zomato this month to buy the restaurant. Just stop.",
        "Your savings account called. It's filing for divorce."
    ]
};

export function getRoastLevel(amount: number, timestamp: string): RoastLevel {
    const date = new Date(timestamp);
    const hour = date.getHours();

    if (amount > 1000 || (hour >= 23 || hour < 4)) {
        return 3;
    }
    if (amount > 500) {
        return 2;
    }
    return 1;
}

export function getRandomRoast(level: RoastLevel): string {
    const options = ROASTS[level];
    return options[Math.floor(Math.random() * options.length)];
}

export function determineMood(totalSpend: number): AIMood {
    if (totalSpend > 5000) return 'Savage';
    if (totalSpend > 3000) return 'Angry';
    if (totalSpend > 1500) return 'Disappointed';
    if (totalSpend > 500) return 'Neutral';
    return 'Happy';
}

export function processTransaction(tx: Omit<Transaction, 'id' | 'isHighRegret' | 'timestamp'>): Transaction {
    const timestamp = new Date().toISOString();
    const isHighRegret = tx.amount > 500 || new Date(timestamp).getHours() >= 23;

    return {
        ...tx,
        id: Math.random().toString(36).substr(2, 9),
        timestamp,
        isHighRegret
    };
}
