import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cartAPI } from '../api/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) { setItems([]); return; }
    try {
      setLoading(true);
      const data = await cartAPI.get();
      setItems(data);
    } catch { setItems([]); }
    finally { setLoading(false); }
  }, [user]);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  const addItem = async (productId, quantity = 1) => {
    const data = await cartAPI.add(productId, quantity);
    setItems(data);
  };

  const updateItem = async (productId, quantity) => {
    const data = await cartAPI.update(productId, quantity);
    setItems(data);
  };

  const removeItem = async (productId) => {
    const data = await cartAPI.remove(productId);
    setItems(data);
  };

  const clearCart = async () => {
    await cartAPI.clear();
    setItems([]);
  };

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + (i.product?.price || 0) * i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, loading, addItem, updateItem, removeItem, clearCart, totalItems, totalPrice, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
