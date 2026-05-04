import { create } from 'zustand';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  options?: {
    base?: string;
    addons?: string[];
    spiceLevel?: string;
  };
}

interface CartStore {
  items: CartItem[];
  isCartOpen: boolean;
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  setIsCartOpen: (isOpen: boolean) => void;
  getTotalPrice: () => number;
  getWhatsAppMessage: () => string;
}

const WHATSAPP_NUMBER = "+916383168050";

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isCartOpen: false,

  addItem: (newItem) => set((state) => {
    // Check if item already exists with exact same options
    const existingItemIndex = state.items.findIndex((item) => {
      const isSameId = item.id === newItem.id;
      const isSameOptions = JSON.stringify(item.options) === JSON.stringify(newItem.options);
      return isSameId && isSameOptions;
    });

    if (existingItemIndex > -1) {
      const newItems = [...state.items];
      newItems[existingItemIndex].quantity += newItem.quantity;
      return { items: newItems, isCartOpen: true };
    }

    return { items: [...state.items, newItem], isCartOpen: true };
  }),

  removeItem: (id) => set((state) => ({
    items: state.items.filter((item) => item.id !== id)
  })),

  updateQuantity: (id, quantity) => set((state) => ({
    items: state.items.map((item) =>
      item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
    )
  })),

  clearCart: () => set({ items: [] }),

  setIsCartOpen: (isOpen) => set({ isCartOpen: isOpen }),

  getTotalPrice: () => {
    return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
  },

  getWhatsAppMessage: () => {
    const { items, getTotalPrice } = get();
    if (items.length === 0) return "";

    let message = "Hi, I want to order:\n\n";
    
    items.forEach(item => {
      message += `${item.quantity}x ${item.name} - ₹${item.price * item.quantity}\n`;
      if (item.options) {
        if (item.options.base) message += `  Base: ${item.options.base}\n`;
        if (item.options.addons && item.options.addons.length > 0) message += `  Add-ons: ${item.options.addons.join(", ")}\n`;
        if (item.options.spiceLevel) message += `  Spice: ${item.options.spiceLevel}\n`;
      }
    });

    message += `\n*Total: ₹${getTotalPrice()}*`;

    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
  }
}));
