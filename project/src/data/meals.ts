export interface Meal {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  featured?: boolean;
}

export const meals: Meal[] = [
  // Vegetarian Meals
  {
    id: 1,
    name: "Classic Veg Thali",
    description: "Traditional vegetarian thali with dal, sabzi, roti, rice, and pickle",
    price: 120,
    image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Vegetarian",
    featured: true
  },
  {
    id: 2,
    name: "Paneer Butter Masala Meal",
    description: "Creamy paneer curry with jeera rice, naan, and raita",
    price: 150,
    image: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Vegetarian",
    featured: true
  },
  {
    id: 3,
    name: "South Indian Veg Meal",
    description: "Sambar, rasam, vegetable curry, rice, and papad",
    price: 110,
    image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Vegetarian"
  },
  {
    id: 4,
    name: "Gujarati Thali",
    description: "Sweet and savory Gujarati dishes with dhokla, kadhi, and rotli",
    price: 140,
    image: "https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Vegetarian"
  },

  // Non-Vegetarian Meals
  {
    id: 5,
    name: "Egg Curry Meal",
    description: "Spicy egg curry with rice, roti, and pickle",
    price: 130,
    image: "https://images.pexels.com/photos/7625056/pexels-photo-7625056.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Non-Vegetarian",
    featured: true
  },
  {
    id: 6,
    name: "Chicken Curry Meal",
    description: "Homestyle chicken curry with basmati rice and naan",
    price: 180,
    image: "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Non-Vegetarian"
  },
  {
    id: 7,
    name: "Fish Curry Meal",
    description: "Bengali fish curry with steamed rice and vegetables",
    price: 170,
    image: "https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Non-Vegetarian"
  },

  // Combo Meals
  {
    id: 8,
    name: "Family Combo",
    description: "Mix of veg and non-veg dishes perfect for sharing",
    price: 250,
    image: "https://images.pexels.com/photos/1099680/pexels-photo-1099680.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Combo",
    featured: true
  },
  {
    id: 9,
    name: "Student Special Combo",
    description: "Affordable combo with dal, rice, sabzi, and curd",
    price: 90,
    image: "https://images.pexels.com/photos/1410235/pexels-photo-1410235.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Combo"
  },
  {
    id: 10,
    name: "Premium Combo",
    description: "Deluxe meal with biryani, curry, dessert, and drinks",
    price: 220,
    image: "https://images.pexels.com/photos/1893556/pexels-photo-1893556.jpeg?auto=compress&cs=tinysrgb&w=500",
    category: "Combo"
  }
];