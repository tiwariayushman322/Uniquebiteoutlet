export interface PizzaSize {
  size: 'Regular' | 'Medium' | 'Large';
  price: number;
}

export interface Pizza {
  name: string;
  description: string;
  image: string;
  badge?: 'Bestseller' | 'Chef\'s Pick' | 'New' | 'Spicy';
  veg: boolean;
  sizes: PizzaSize[];
}

export const PIZZAS: Pizza[] = [
  {
    name: 'Double Cheese Margherita',
    description: 'A cloud of molten mozzarella over our signature tomato-basil sauce. Simple, classic, irresistible.',
    image: 'https://images.pexels.com/photos/7531435/pexels-photo-7531435.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Bestseller',
    veg: true,
    sizes: [
      { size: 'Regular', price: 110 },
      { size: 'Medium', price: 150 },
      { size: 'Large', price: 200 },
    ],
  },
  {
    name: 'Onion Pizza',
    description: 'Caramelised onions on a bed of bubbling cheese with a sprinkle of oregano and chilli flakes.',
    image: 'https://images.pexels.com/photos/7531438/pexels-photo-7531438.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    veg: true,
    sizes: [
      { size: 'Regular', price: 99 },
      { size: 'Medium', price: 150 },
      { size: 'Large', price: 200 },
    ],
  },
  {
    name: 'Fresh Veggie Pizza',
    description: 'A rainbow garden of crunchy capsicum, tomatoes and onions on a crispy hand-tossed base.',
    image: 'https://images.pexels.com/photos/12096782/pexels-photo-12096782.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    veg: true,
    sizes: [
      { size: 'Regular', price: 99 },
      { size: 'Medium', price: 150 },
      { size: 'Large', price: 200 },
    ],
  },
  {
    name: 'Cheese & Corn Pizza',
    description: 'Golden sweet corn and a double blanket of cheese. Sweet, salty and impossibly gooey.',
    image: 'https://images.pexels.com/photos/35759994/pexels-photo-35759994.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Chef\'s Pick',
    veg: true,
    sizes: [
      { size: 'Regular', price: 130 },
      { size: 'Medium', price: 160 },
      { size: 'Large', price: 200 },
    ],
  },
  {
    name: 'Peppy Paneer Pizza',
    description: 'Masala-spiced paneer cubes, crisp peppers and our fiery makhani sauce. A desi party in every bite.',
    image: 'https://images.pexels.com/photos/31450842/pexels-photo-31450842.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Spicy',
    veg: true,
    sizes: [
      { size: 'Regular', price: 130 },
      { size: 'Medium', price: 180 },
      { size: 'Large', price: 240 },
    ],
  },
  {
    name: 'Cheese Vegetable Pizza',
    description: 'Loaded with garden vegetables and finished with an extra layer of stretchy cheese.',
    image: 'https://images.pexels.com/photos/31450850/pexels-photo-31450850.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    veg: true,
    sizes: [
      { size: 'Regular', price: 140 },
      { size: 'Medium', price: 180 },
      { size: 'Large', price: 240 },
    ],
  },
  {
    name: 'Paneer Tikka Pizza',
    description: 'Smoky tandoori paneer, charred onions and mint drizzle — India meets Italy in one slice.',
    image: 'https://images.pexels.com/photos/6605219/pexels-photo-6605219.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'Bestseller',
    veg: true,
    sizes: [
      { size: 'Regular', price: 140 },
      { size: 'Medium', price: 180 },
      { size: 'Large', price: 240 },
    ],
  },
  {
    name: 'Veg Extravaganza',
    description: 'Everything we love, all at once — corn, olives, peppers, onions and a triple cheese blend.',
    image: 'https://images.pexels.com/photos/30666832/pexels-photo-30666832.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    veg: true,
    sizes: [
      { size: 'Regular', price: 140 },
      { size: 'Medium', price: 180 },
      { size: 'Large', price: 240 },
    ],
  },
  {
    name: 'Indian Paneer Pizza',
    description: 'Creamy paneer in a spiced gravy with pickled onions and coriander. Bold, warm, unforgettable.',
    image: 'https://images.pexels.com/photos/19260728/pexels-photo-19260728.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    veg: true,
    sizes: [
      { size: 'Regular', price: 140 },
      { size: 'Medium', price: 180 },
      { size: 'Large', price: 240 },
    ],
  },
  {
    name: 'Mushroom Cheese Pizza',
    description: 'Earthy mushrooms roasted in garlic butter, buried under golden mozzarella.',
    image: 'https://images.pexels.com/photos/5280912/pexels-photo-5280912.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    badge: 'New',
    veg: true,
    sizes: [
      { size: 'Regular', price: 140 },
      { size: 'Medium', price: 180 },
      { size: 'Large', price: 240 },
    ],
  },
];

export interface CartItem {
  name: string;
  size: string;
  price: number;
  qty: number;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Ananya Sharma',
    role: 'Regular since 2022',
    text: 'The Paneer Tikka pizza here ruined every other pizza for me. The crust, the smokiness, the cheese pull — it is pure happiness in a box.',
  },
  {
    name: 'Rohan Mehta',
    role: 'Weekend warrior',
    text: 'Ordered for a family movie night and the large Veg Extravaganza was gone in ten minutes. Fresh, hot, generous toppings. We are never ordering anywhere else.',
  },
  {
    name: 'Priya Nair',
    role: 'Birthday regular',
    text: 'We celebrated my daughter\'s birthday here and the staff made it so special. Warm people, warmer pizza. That Double Cheese Margherita is legendary.',
  },
  {
    name: 'Vikram Singh',
    role: 'Food blogger',
    text: 'For the price, nothing in town comes close. The Cheese & Corn is dangerously good and delivery is always on time. Highly recommended.',
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: 'Do you offer pure vegetarian pizzas?',
    a: 'Yes — every single pizza on our menu is 100% vegetarian. We prepare all our food in a dedicated veg kitchen, so you can order with complete peace of mind.',
  },
  {
    q: 'How long does delivery take?',
    a: 'Most orders arrive within 30 to 40 minutes. During peak hours (weekends and evenings) it may take a little longer, but we will always keep you updated.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'You can pay by card online at checkout, or choose cash on delivery. UPI and card payments at the counter are also welcome when you dine in.',
  },
  {
    q: 'Is there a minimum order value for delivery?',
    a: 'There is no minimum order value. Whether it is one Regular pizza or a full party spread, we deliver with a smile.',
  },
  {
    q: 'Can I customise my pizza?',
    a: 'Absolutely. Add a note at checkout and our chefs will do their best — extra cheese, no onions, spice it up. Just ask!',
  },
  {
    q: 'Do you cater for parties and events?',
    a: 'We do! For orders of 10 or more pizzas, give us a call at least a day ahead and we will sort you out with a special party price.',
  },
];
