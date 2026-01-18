export type Category = "Vegetables" | "Fruits" | "Dairy" | "Meat" | "Pantry" | "Other";

export interface ProduceItem {
  id: string;
  name: string;
  category: Category;
}

export const produceLibrary: ProduceItem[] = [
  // Vegetables (30 items)
  { id: "veg-1", name: "Tomatoes", category: "Vegetables" },
  { id: "veg-2", name: "Onions", category: "Vegetables" },
  { id: "veg-3", name: "Potatoes", category: "Vegetables" },
  { id: "veg-4", name: "Carrots", category: "Vegetables" },
  { id: "veg-5", name: "Broccoli", category: "Vegetables" },
  { id: "veg-6", name: "Spinach", category: "Vegetables" },
  { id: "veg-7", name: "Lettuce", category: "Vegetables" },
  { id: "veg-8", name: "Cucumber", category: "Vegetables" },
  { id: "veg-9", name: "Bell Peppers", category: "Vegetables" },
  { id: "veg-10", name: "Garlic", category: "Vegetables" },
  { id: "veg-11", name: "Mushrooms", category: "Vegetables" },
  { id: "veg-12", name: "Zucchini", category: "Vegetables" },
  { id: "veg-13", name: "Celery", category: "Vegetables" },
  { id: "veg-14", name: "Corn", category: "Vegetables" },
  { id: "veg-15", name: "Green Beans", category: "Vegetables" },
  { id: "veg-16", name: "Asparagus", category: "Vegetables" },
  { id: "veg-17", name: "Cabbage", category: "Vegetables" },
  { id: "veg-18", name: "Cauliflower", category: "Vegetables" },
  { id: "veg-19", name: "Eggplant", category: "Vegetables" },
  { id: "veg-20", name: "Kale", category: "Vegetables" },
  { id: "veg-21", name: "Sweet Potatoes", category: "Vegetables" },
  { id: "veg-22", name: "Brussels Sprouts", category: "Vegetables" },
  { id: "veg-23", name: "Artichokes", category: "Vegetables" },
  { id: "veg-24", name: "Beets", category: "Vegetables" },
  { id: "veg-25", name: "Radishes", category: "Vegetables" },
  { id: "veg-26", name: "Turnips", category: "Vegetables" },
  { id: "veg-27", name: "Leeks", category: "Vegetables" },
  { id: "veg-28", name: "Green Onions", category: "Vegetables" },
  { id: "veg-29", name: "Jalapenos", category: "Vegetables" },
  { id: "veg-30", name: "Ginger", category: "Vegetables" },

  // Fruits (30 items)
  { id: "fruit-1", name: "Apples", category: "Fruits" },
  { id: "fruit-2", name: "Bananas", category: "Fruits" },
  { id: "fruit-3", name: "Oranges", category: "Fruits" },
  { id: "fruit-4", name: "Strawberries", category: "Fruits" },
  { id: "fruit-5", name: "Grapes", category: "Fruits" },
  { id: "fruit-6", name: "Lemons", category: "Fruits" },
  { id: "fruit-7", name: "Limes", category: "Fruits" },
  { id: "fruit-8", name: "Blueberries", category: "Fruits" },
  { id: "fruit-9", name: "Watermelon", category: "Fruits" },
  { id: "fruit-10", name: "Mangoes", category: "Fruits" },
  { id: "fruit-11", name: "Pineapple", category: "Fruits" },
  { id: "fruit-12", name: "Peaches", category: "Fruits" },
  { id: "fruit-13", name: "Avocados", category: "Fruits" },
  { id: "fruit-14", name: "Cherries", category: "Fruits" },
  { id: "fruit-15", name: "Pears", category: "Fruits" },
  { id: "fruit-16", name: "Raspberries", category: "Fruits" },
  { id: "fruit-17", name: "Kiwi", category: "Fruits" },
  { id: "fruit-18", name: "Grapefruit", category: "Fruits" },
  { id: "fruit-19", name: "Cantaloupe", category: "Fruits" },
  { id: "fruit-20", name: "Honeydew", category: "Fruits" },
  { id: "fruit-21", name: "Blackberries", category: "Fruits" },
  { id: "fruit-22", name: "Plums", category: "Fruits" },
  { id: "fruit-23", name: "Nectarines", category: "Fruits" },
  { id: "fruit-24", name: "Apricots", category: "Fruits" },
  { id: "fruit-25", name: "Pomegranate", category: "Fruits" },
  { id: "fruit-26", name: "Coconut", category: "Fruits" },
  { id: "fruit-27", name: "Papaya", category: "Fruits" },
  { id: "fruit-28", name: "Dragon Fruit", category: "Fruits" },
  { id: "fruit-29", name: "Passion Fruit", category: "Fruits" },
  { id: "fruit-30", name: "Clementines", category: "Fruits" },

  // Dairy (15 items)
  { id: "dairy-1", name: "Milk", category: "Dairy" },
  { id: "dairy-2", name: "Eggs", category: "Dairy" },
  { id: "dairy-3", name: "Butter", category: "Dairy" },
  { id: "dairy-4", name: "Cheese", category: "Dairy" },
  { id: "dairy-5", name: "Yogurt", category: "Dairy" },
  { id: "dairy-6", name: "Cream", category: "Dairy" },
  { id: "dairy-7", name: "Sour Cream", category: "Dairy" },
  { id: "dairy-8", name: "Cottage Cheese", category: "Dairy" },
  { id: "dairy-9", name: "Cream Cheese", category: "Dairy" },
  { id: "dairy-10", name: "Mozzarella", category: "Dairy" },
  { id: "dairy-11", name: "Parmesan", category: "Dairy" },
  { id: "dairy-12", name: "Cheddar", category: "Dairy" },
  { id: "dairy-13", name: "Greek Yogurt", category: "Dairy" },
  { id: "dairy-14", name: "Almond Milk", category: "Dairy" },
  { id: "dairy-15", name: "Oat Milk", category: "Dairy" },

  // Meat & Seafood (20 items)
  { id: "meat-1", name: "Chicken Breast", category: "Meat" },
  { id: "meat-2", name: "Ground Beef", category: "Meat" },
  { id: "meat-3", name: "Bacon", category: "Meat" },
  { id: "meat-4", name: "Salmon", category: "Meat" },
  { id: "meat-5", name: "Pork Chops", category: "Meat" },
  { id: "meat-6", name: "Shrimp", category: "Meat" },
  { id: "meat-7", name: "Turkey", category: "Meat" },
  { id: "meat-8", name: "Sausage", category: "Meat" },
  { id: "meat-9", name: "Chicken Thighs", category: "Meat" },
  { id: "meat-10", name: "Steak", category: "Meat" },
  { id: "meat-11", name: "Ham", category: "Meat" },
  { id: "meat-12", name: "Tuna", category: "Meat" },
  { id: "meat-13", name: "Cod", category: "Meat" },
  { id: "meat-14", name: "Tilapia", category: "Meat" },
  { id: "meat-15", name: "Ground Turkey", category: "Meat" },
  { id: "meat-16", name: "Lamb", category: "Meat" },
  { id: "meat-17", name: "Crab", category: "Meat" },
  { id: "meat-18", name: "Lobster", category: "Meat" },
  { id: "meat-19", name: "Scallops", category: "Meat" },
  { id: "meat-20", name: "Deli Meat", category: "Meat" },

  // Pantry (30 items)
  { id: "pantry-1", name: "Bread", category: "Pantry" },
  { id: "pantry-2", name: "Rice", category: "Pantry" },
  { id: "pantry-3", name: "Pasta", category: "Pantry" },
  { id: "pantry-4", name: "Olive Oil", category: "Pantry" },
  { id: "pantry-5", name: "Salt", category: "Pantry" },
  { id: "pantry-6", name: "Sugar", category: "Pantry" },
  { id: "pantry-7", name: "Flour", category: "Pantry" },
  { id: "pantry-8", name: "Cereal", category: "Pantry" },
  { id: "pantry-9", name: "Peanut Butter", category: "Pantry" },
  { id: "pantry-10", name: "Jelly", category: "Pantry" },
  { id: "pantry-11", name: "Honey", category: "Pantry" },
  { id: "pantry-12", name: "Maple Syrup", category: "Pantry" },
  { id: "pantry-13", name: "Oatmeal", category: "Pantry" },
  { id: "pantry-14", name: "Canned Tomatoes", category: "Pantry" },
  { id: "pantry-15", name: "Canned Beans", category: "Pantry" },
  { id: "pantry-16", name: "Chicken Broth", category: "Pantry" },
  { id: "pantry-17", name: "Soy Sauce", category: "Pantry" },
  { id: "pantry-18", name: "Vinegar", category: "Pantry" },
  { id: "pantry-19", name: "Ketchup", category: "Pantry" },
  { id: "pantry-20", name: "Mustard", category: "Pantry" },
  { id: "pantry-21", name: "Mayonnaise", category: "Pantry" },
  { id: "pantry-22", name: "Hot Sauce", category: "Pantry" },
  { id: "pantry-23", name: "Tortillas", category: "Pantry" },
  { id: "pantry-24", name: "Crackers", category: "Pantry" },
  { id: "pantry-25", name: "Chips", category: "Pantry" },
  { id: "pantry-26", name: "Nuts", category: "Pantry" },
  { id: "pantry-27", name: "Coffee", category: "Pantry" },
  { id: "pantry-28", name: "Tea", category: "Pantry" },
  { id: "pantry-29", name: "Baking Powder", category: "Pantry" },
  { id: "pantry-30", name: "Vanilla Extract", category: "Pantry" },

  // Other/Household (15 items)
  { id: "other-1", name: "Paper Towels", category: "Other" },
  { id: "other-2", name: "Toilet Paper", category: "Other" },
  { id: "other-3", name: "Dish Soap", category: "Other" },
  { id: "other-4", name: "Laundry Detergent", category: "Other" },
  { id: "other-5", name: "Trash Bags", category: "Other" },
  { id: "other-6", name: "Aluminum Foil", category: "Other" },
  { id: "other-7", name: "Plastic Wrap", category: "Other" },
  { id: "other-8", name: "Ziplock Bags", category: "Other" },
  { id: "other-9", name: "Sponges", category: "Other" },
  { id: "other-10", name: "Hand Soap", category: "Other" },
  { id: "other-11", name: "Toothpaste", category: "Other" },
  { id: "other-12", name: "Shampoo", category: "Other" },
  { id: "other-13", name: "Conditioner", category: "Other" },
  { id: "other-14", name: "Tissues", category: "Other" },
  { id: "other-15", name: "Batteries", category: "Other" },
];

export const categories: Category[] = [
  "Vegetables",
  "Fruits",
  "Dairy",
  "Meat",
  "Pantry",
  "Other",
];

export function getCategoryColor(category: Category, isDark: boolean): string {
  const colors = isDark
    ? {
        Vegetables: "#166534",
        Fruits: "#92400E",
        Dairy: "#1E40AF",
        Meat: "#991B1B",
        Pantry: "#6B21A8",
        Other: "#374151",
      }
    : {
        Vegetables: "#DCFCE7",
        Fruits: "#FEF3C7",
        Dairy: "#DBEAFE",
        Meat: "#FEE2E2",
        Pantry: "#F3E8FF",
        Other: "#F3F4F6",
      };
  return colors[category];
}

export function getCategoryTextColor(category: Category, isDark: boolean): string {
  const colors = isDark
    ? {
        Vegetables: "#86EFAC",
        Fruits: "#FCD34D",
        Dairy: "#93C5FD",
        Meat: "#FCA5A5",
        Pantry: "#D8B4FE",
        Other: "#9CA3AF",
      }
    : {
        Vegetables: "#166534",
        Fruits: "#92400E",
        Dairy: "#1E40AF",
        Meat: "#991B1B",
        Pantry: "#6B21A8",
        Other: "#4B5563",
      };
  return colors[category];
}
