// Mock data for products
const mockProducts = [
  { id: 1, name: 'Royal Canin Dog Food', price: 1200, image: 'royalcanin' },
  { id: 2, name: 'Whiskas Cat Food', price: 800, image: 'whiskas' },
  { id: 3, name: 'Pedigree Dog Food', price: 900, image: 'pedigree' },
  { id: 4, name: 'Meow Mix Cat Food', price: 700, image: 'meowmix' },
  { id: 5, name: 'Milk Bone Dog Treats', price: 500, image: 'milkbone' },
  { id: 6, name: 'Dog Chew Toy', price: 300, image: 'dogchewtoy' },

  { id: 8, name: 'Fresh Pet Food', price: 1500, image: 'freshpet' },
  { id: 9, name: 'Just For Dogs', price: 1100, image: 'justfordogs' },
  { id: 10, name: 'Zippy Paws Toy', price: 400, image: 'zippy' }
];

let userCarts = {};
let userOrders = {};

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockApi = {
  // Get all products
  getProducts: async () => {
    await delay(500);
    return mockProducts;
  },

  // Get cart items
  getCart: async (userId = 'guest') => {
    await delay(300);
    return userCarts[userId] || [];
  },

  // Add item to cart
  addToCart: async (productId, quantity = 1, userId = 'guest') => {
    await delay(300);
    const product = mockProducts.find(p => p.id === productId);
    if (!product) throw new Error('Product not found');

    if (!userCarts[userId]) userCarts[userId] = [];
    const existingItem = userCarts[userId].find(item => item.id === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      userCarts[userId].push({ ...product, quantity });
    }
    return { success: true };
  },

  // Update cart item quantity
  updateCartItem: async (id, quantity, userId = 'guest') => {
    await delay(300);
    if (!userCarts[userId]) userCarts[userId] = [];
    const item = userCarts[userId].find(item => item.id === id);
    if (item) {
      if (quantity <= 0) {
        userCarts[userId] = userCarts[userId].filter(item => item.id !== id);
      } else {
        item.quantity = quantity;
      }
    }
    return userCarts[userId];
  },

  // Create order
  createOrder: async (userId = 'guest') => {
    await delay(500);
    const userCart = userCarts[userId] || [];
    if (userCart.length === 0) throw new Error('Cart is empty');
    
    const order = {
      id: Date.now(),
      items: [...userCart],
      total: userCart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      date: new Date().toISOString()
    };
    
    if (!userOrders[userId]) userOrders[userId] = [];
    userOrders[userId].push(order);
    userCarts[userId] = [];
    return order;
  },

  // Get orders
  getOrders: async (userId = 'guest') => {
    await delay(300);
    return userOrders[userId] || [];
  }
};