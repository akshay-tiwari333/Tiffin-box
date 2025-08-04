import { Meal } from '../data/meals';

export interface CartItem extends Meal {
  quantity: number;
}

class CartStore {
  private items: CartItem[] = [];
  private listeners: Array<() => void> = [];

  subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(listener => listener());
  }

  addItem(meal: Meal) {
    const existingItem = this.items.find(item => item.id === meal.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({ ...meal, quantity: 1 });
    }
    
    this.notify();
  }

  removeItem(id: number) {
    this.items = this.items.filter(item => item.id !== id);
    this.notify();
  }

  updateQuantity(id: number, quantity: number) {
    const item = this.items.find(item => item.id === id);
    if (item) {
      if (quantity <= 0) {
        this.removeItem(id);
      } else {
        item.quantity = quantity;
        this.notify();
      }
    }
  }

  getItems(): CartItem[] {
    return [...this.items];
  }

  getItemCount(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getTotal(): number {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  clearCart() {
    this.items = [];
    this.notify();
  }
}

export const cartStore = new CartStore();