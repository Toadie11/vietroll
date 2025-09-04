export interface EggRoll {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'traditional' | 'vegetarian' | 'premium' | 'special';
  ingredients: string[];
  spicy?: boolean;
  popular?: boolean;
}

export const eggRolls: EggRoll[] = [
  // Traditional
  {
    id: 1,
    name: "Classic Pork Egg Roll",
    description: "Traditional Vietnamese egg roll with seasoned ground pork, carrots, and cabbage wrapped in crispy rice paper",
    price: 2.50,
    category: 'traditional',
    ingredients: ['Ground pork', 'Carrots', 'Cabbage', 'Rice paper', 'Vietnamese herbs'],
    popular: true
  },
  {
    id: 2,
    name: "Chicken Egg Roll",
    description: "Tender chicken with fresh vegetables in a golden crispy wrapper",
    price: 2.75,
    category: 'traditional',
    ingredients: ['Chicken', 'Bean sprouts', 'Carrots', 'Onions', 'Rice paper']
  },
  {
    id: 3,
    name: "Shrimp Egg Roll",
    description: "Fresh shrimp with crunchy vegetables, lightly seasoned and fried to perfection",
    price: 3.25,
    category: 'traditional',
    ingredients: ['Fresh shrimp', 'Cabbage', 'Carrots', 'Glass noodles', 'Rice paper']
  },

  // Vegetarian
  {
    id: 4,
    name: "Vegetable Egg Roll",
    description: "Fresh mixed vegetables with tofu in a crispy golden wrapper",
    price: 2.25,
    category: 'vegetarian',
    ingredients: ['Mixed vegetables', 'Tofu', 'Mushrooms', 'Bean sprouts', 'Rice paper']
  },
  {
    id: 5,
    name: "Mushroom Egg Roll",
    description: "Savory shiitake and button mushrooms with herbs and vegetables",
    price: 2.50,
    category: 'vegetarian',
    ingredients: ['Shiitake mushrooms', 'Button mushrooms', 'Cabbage', 'Carrots', 'Rice paper']
  },

  // Premium
  {
    id: 6,
    name: "Crab Egg Roll",
    description: "Premium crab meat with delicate vegetables in a perfectly crispy shell",
    price: 4.50,
    category: 'premium',
    ingredients: ['Fresh crab meat', 'Water chestnuts', 'Green onions', 'Carrots', 'Rice paper']
  },
  {
    id: 7,
    name: "Duck Egg Roll",
    description: "Tender roasted duck with traditional Vietnamese seasonings",
    price: 4.25,
    category: 'premium',
    ingredients: ['Roasted duck', 'Chinese cabbage', 'Carrots', 'Five-spice', 'Rice paper']
  },

  // Special
  {
    id: 8,
    name: "Spicy Lemongrass Beef",
    description: "Marinated beef with lemongrass and chili, wrapped in crispy perfection",
    price: 3.75,
    category: 'special',
    ingredients: ['Beef', 'Lemongrass', 'Chili', 'Onions', 'Rice paper'],
    spicy: true,
    popular: true
  },
  {
    id: 9,
    name: "Coconut Curry Chicken",
    description: "Chicken in aromatic coconut curry with vegetables",
    price: 3.50,
    category: 'special',
    ingredients: ['Chicken', 'Coconut curry', 'Bell peppers', 'Basil', 'Rice paper'],
    spicy: true
  },
  {
    id: 10,
    name: "VietRoll Special",
    description: "Our signature blend of pork, shrimp, and vegetables with secret seasonings",
    price: 4.00,
    category: 'special',
    ingredients: ['Pork', 'Shrimp', 'Mixed vegetables', 'Secret spices', 'Rice paper'],
    popular: true
  }
];

export const categories = [
  { id: 'all', name: 'All Items', count: eggRolls.length },
  { id: 'traditional', name: 'Traditional', count: eggRolls.filter(roll => roll.category === 'traditional').length },
  { id: 'vegetarian', name: 'Vegetarian', count: eggRolls.filter(roll => roll.category === 'vegetarian').length },
  { id: 'premium', name: 'Premium', count: eggRolls.filter(roll => roll.category === 'premium').length },
  { id: 'special', name: 'Special', count: eggRolls.filter(roll => roll.category === 'special').length }
];
