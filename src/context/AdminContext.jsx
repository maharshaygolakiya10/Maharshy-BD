"use client";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { products as initialProducts } from "@/data/products";
import { SESSION_KEY, SESSION_DURATION } from "@/admin/config";

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [settings, setSettings] = useState({
    storeName: "PawStore",
    storeEmail: "admin@petstore.com",
    currency: "₹",
    freeShippingMin: 999,
  });

  useEffect(() => {
    // Check session
    try {
      const session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      if (session && Date.now() < session.expiry) setIsLoggedIn(true);
    } catch {}

    // Load products
    try {
      const saved = localStorage.getItem("products");
      setProducts(saved ? JSON.parse(saved) : initialProducts);
    } catch {
      setProducts(initialProducts);
    }

    // Load orders
    try {
      const saved = localStorage.getItem("orders");
      if (saved) setOrders(JSON.parse(saved));
    } catch {}

    // Load settings
    try {
      const saved = localStorage.getItem("storeSettings");
      if (saved) setSettings(JSON.parse(saved));
    } catch {}
  }, []);

  const login = useCallback(() => {
    const session = { expiry: Date.now() + SESSION_DURATION };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    setIsLoggedIn(true);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setIsLoggedIn(false);
  }, []);

  const saveProducts = useCallback((updated) => {
    setProducts(updated);
    localStorage.setItem("products", JSON.stringify(updated));
  }, []);

  const saveOrders = useCallback((updated) => {
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  }, []);

  const saveSettings = useCallback((updated) => {
    setSettings(updated);
    localStorage.setItem("storeSettings", JSON.stringify(updated));
  }, []);

  return (
    <AdminContext.Provider
      value={{ isLoggedIn, login, logout, products, saveProducts, orders, saveOrders, settings, saveSettings }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AdminContext);
}
