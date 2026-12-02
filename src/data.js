export const deliveryInfo = {
  etaMin: 25,
  etaMax: 35, // average delivery estimate, in minutes
};

// kcal = energy per portion. Indicative estimates until the restaurant provides its recipe sheets.
export const dishes = [
  { id: 1, name: "Bruschetta", description: "Toasted bread with tomatoes, garlic and fresh basil", price: 6.5, kcal: 250, category: "Starters", emoji: "🍞" },
  { id: 2, name: "Soup of the Day", description: "Ask your waiter for today's homemade soup", price: 5.0, kcal: 180, category: "Starters", emoji: "🍲" },
  { id: 3, name: "Garlic Prawns", description: "Sautéed king prawns in garlic butter and white wine", price: 9.5, kcal: 320, category: "Starters", emoji: "🦐" },
  { id: 4, name: "Caesar Salad", description: "Romaine lettuce, parmesan, croutons and Caesar dressing", price: 7.0, kcal: 380, category: "Starters", emoji: "🥗" },
  { id: 5, name: "Classic Burger", description: "Beef patty, cheddar, lettuce, tomato and pickles", price: 14.0, kcal: 750, category: "Mains", emoji: "🍔" },
  { id: 6, name: "Grilled Salmon", description: "Atlantic salmon with lemon butter sauce and seasonal vegetables", price: 18.5, kcal: 520, category: "Mains", emoji: "🐟" },
  { id: 7, name: "Margherita Pizza", description: "San Marzano tomato sauce, fresh mozzarella and basil", price: 13.0, kcal: 850, category: "Mains", emoji: "🍕" },
  { id: 8, name: "Mushroom Risotto", description: "Arborio rice with wild mushrooms, white wine and parmesan", price: 15.0, kcal: 600, category: "Mains", emoji: "🍚" },
  { id: 9, name: "Chicken Tikka Masala", description: "Tender chicken in a rich tomato and cream sauce with rice", price: 16.0, kcal: 780, category: "Mains", emoji: "🍛" },
  { id: 10, name: "Chocolate Lava Cake", description: "Warm chocolate cake with a molten centre and vanilla ice cream", price: 7.5, kcal: 520, category: "Desserts", emoji: "🍫" },
  { id: 11, name: "Crème Brûlée", description: "Classic French vanilla custard with a caramelised sugar crust", price: 6.5, kcal: 350, category: "Desserts", emoji: "🍮" },
  { id: 12, name: "Tiramisu", description: "Italian coffee-soaked ladyfingers with mascarpone cream", price: 7.0, kcal: 420, category: "Desserts", emoji: "☕" },
];
