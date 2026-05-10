import { Product } from './types.ts';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Butter Paneer Masala",
    description: "Indian cottage cheese chunks with freshly grounded aromatic spices cooked in a mildly spicy butter curry.",
    image: "/images/paneer buttur masala front.jpeg",
    images: ["/images/paneer buttur masala front.jpeg", "/images/puneer buttur masala back.jpeg"],
    category: "Indian Curries",
    benefits: ["No Added Preservatives", "No Artificial Colors", "Advanced Retort Technology", "Serves 2"],
    ingredients: "Water, Tomatoes, Sunflower Oil, Desi Ghee, Spices & Condiments, Onion, Ginger, Garlic, Magaj, Milk Cream, Butter, Sugar, Salt, Cottage Cheese."
  },
  {
    id: 2,
    name: "Authentic Dal Makhni",
    description: "Mildly spicy whole black lentils with butter and fresh cream in a tomato based gravy.",
    image: "/images/dal makhani front.jpeg",
    images: ["/images/dal makhani front.jpeg", "/images/dal makhani back.jpeg"],
    category: "Indian Curries",
    benefits: ["No Added Preservatives", "No Hydrogenated Fats", "Advanced Retort Technology", "Serves 2"],
    ingredients: "Water, Urad Dal, Milk Cream, Butter, Tomato, Desi Ghee, Rajma, Salt, Spices & Condiments, Garlic."
  },
  {
    id: 3,
    name: "Dal Tadka",
    description: "Mildly spicy yellow lentils with tomatoes, onions, fresh green chillies and aromatic spices.",
    image: "/images/dal tadka front.jpeg",
    images: ["/images/dal tadka front.jpeg", "/images/dal tadka back.jpeg"],
    category: "Indian Curries",
    benefits: ["No Added Preservatives", "No Artificial Flavours", "Advanced Retort Technology", "Serves 2"],
    ingredients: "Water, Toor Dal, Moong Dal, Spices & Condiments, Sunflower Oil, Butter, Salt, Tomato, Onion, Ginger, Garlic."
  },
  {
    id: 4,
    name: "Punjabi Choley",
    description: "Mildly spicy chick peas with green chillies and aromatic spices cooked in an onion and tomato gravy.",
    image: "/images/punjabi chole front.jpeg",
    images: ["/images/punjabi chole front.jpeg", "/images/punjabi chole back.jpeg"],
    category: "Indian Curries",
    benefits: ["No Added Preservatives", "No Artificial Colours", "Advanced Retort Technology", "Serves 2"],
    ingredients: "Water, Chick-peas, Sugar, Sunflower Oil, Desi-Ghee, Spices & Condiments, Salt, Potato, Tomato, Onion, Ginger, Garlic."
  },
  {
    id: 5,
    name: "Rajma Raseela",
    description: "Red kidney beans with fresh aromatic spices cooked in an onion and tomato based mildly spicy curry.",
    image: "/images/rajma raseela front.jpeg",
    images: ["/images/rajma raseela front.jpeg", "/images/rajma raseela back.jpeg"],
    category: "Indian Curries",
    benefits: ["No Added Preservatives", "No Hydrogenated Fats", "Advanced Retort Technology", "Serves 2"],
    ingredients: "Water, Rajma, Sunflower Oil, Spices & Condiments, Desi-Ghee, Salt, Tomato, Onion, Ginger, Garlic."
  },
  {
    id: 6,
    name: "Veg Pulao",
    description: "Mildly spicy Indian rice and fresh vegetables cooked with aromatic spices.",
    image: "/images/veg pulao front.jpeg",
    images: ["/images/veg pulao front.jpeg", "/images/veg pulao back.jpeg"],
    category: "Rice",
    benefits: ["No Added Preservatives", "Made with Desi Ghee", "Advanced Retort Technology", "Serves 2"],
    ingredients: "Basmati Rice, Vegetables, Curd, Ginger, Garlic, Spices, Condiments, Butter & Salt, Water, Desi-Ghee, Sunflower Oil."
  },
  {
    id: 7,
    name: "Steamed Rice",
    description: "Indian Basmati rice boiled in water with Desi-Ghee for a perfect accompaniment.",
    image: "/images/steam rice front.jpeg",
    images: ["/images/steam rice front.jpeg", "/images/steam rice back.jpeg"],
    category: "Rice",
    benefits: ["No Added Preservatives", "Basmati Rice", "Advanced Retort Technology", "Serves 2"],
    ingredients: "Basmati Rice, Water, Salt, Desi-Ghee."
  },
  {
    id: 8,
    name: "Moong Dal Halwa",
    description: "Traditional Indian dessert made of split green gram lentil, slow-cooked in Desi Ghee.",
    image: "/images/moong dal halwa front.jpeg",
    images: ["/images/moong dal halwa front.jpeg", "/images/moong dal halwa back.jpeg"],
    category: "Desserts",
    benefits: ["No Added Preservatives", "Traditional Indian Dessert", "Advanced Retort Technology", "Serves 2"],
    ingredients: "Moong Dal, Rawa, Water, Desi-Ghee, Elachi, Sugar."
  }
];
