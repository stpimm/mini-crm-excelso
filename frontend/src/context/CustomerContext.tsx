import React, { createContext, useContext, useState, useCallback } from "react";
import { Customer, CreateCustomerInput } from "../models/customer";
import { Order, CreateOrderInput } from "../models/order";
import { api } from "../services/api";

interface CustomerContextType {
  customers: Customer[];
  allCustomers: Customer[];
  orders: Order[];
  selectedCustomerId: string | null;
  loadingCustomers: boolean;
  loadingOrders: boolean;
  customersError: string | null;
  ordersError: string | null;
  selectCustomer: (id: string | null) => void;
  fetchCustomers: (query?: string) => Promise<void>;
  addCustomer: (input: CreateCustomerInput) => Promise<Customer>;
  updateCustomer: (id: string, input: CreateCustomerInput) => Promise<void>;
  fetchOrders: (customerId?: string) => Promise<void>;
  addOrder: (input: CreateOrderInput) => Promise<void>;
}

const CustomerContext = createContext<CustomerContextType | undefined>(undefined);

export const CustomerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [allCustomers, setAllCustomers] = useState<Customer[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [loadingCustomers, setLoadingCustomers] = useState(false);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [customersError, setCustomersError] = useState<string | null>(null);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  const selectCustomer = useCallback((id: string | null) => {
    setSelectedCustomerId(id);
  }, []);

  const fetchCustomers = useCallback(async (query?: string) => {
    setLoadingCustomers(true);
    setCustomersError(null);
    try {
      const isSearch = query && query.trim().length >= 3;
      const path = isSearch ? `/customers?q=${encodeURIComponent(query)}` : "/customers";
      const data = await api.get<Customer[]>(path);
      setCustomers(data);
      if (!isSearch) {
        setAllCustomers(data);
      }
    } catch (err: any) {
      setCustomersError(err.message || "Gagal mengambil data customer");
    } finally {
      setLoadingCustomers(false);
    }
  }, []);

  const addCustomer = useCallback(async (input: CreateCustomerInput): Promise<Customer> => {
    setCustomersError(null);
    try {
      const data = await api.post<Customer>("/customers", input);
      setCustomers((prev) => [...prev, data]);
      setAllCustomers((prev) => [...prev, data]);
      return data;
    } catch (err: any) {
      setCustomersError(err.message || "Gagal menambahkan customer");
      throw err;
    }
  }, []);

  const updateCustomer = useCallback(async (id: string, input: CreateCustomerInput) => {
    setCustomersError(null);
    try {
      const data = await api.put<Customer>(`/customers/${id}`, input);
      setCustomers((prev) => prev.map((c) => (c.id === id ? data : c)));
      setAllCustomers((prev) => prev.map((c) => (c.id === id ? data : c)));
    } catch (err: any) {
      setCustomersError(err.message || "Gagal memperbarui customer");
      throw err;
    }
  }, []);

  const fetchOrders = useCallback(async (customerId?: string) => {
    setLoadingOrders(true);
    setOrdersError(null);
    try {
      const path = customerId ? `/orders?customer_id=${customerId}` : "/orders";
      const data = await api.get<Order[]>(path);
      setOrders(data);
    } catch (err: any) {
      setOrdersError(err.message || "Gagal mengambil data order");
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  const addOrder = useCallback(async (input: CreateOrderInput) => {
    setOrdersError(null);
    try {
      const data = await api.post<Order>("/orders", input);
      setOrders((prev) => [...prev, data]);
    } catch (err: any) {
      setOrdersError(err.message || "Gagal menambahkan order");
      throw err;
    }
  }, []);

  return (
    <CustomerContext.Provider
      value={{
        customers,
        allCustomers,
        orders,
        selectedCustomerId,
        loadingCustomers,
        loadingOrders,
        customersError,
        ordersError,
        selectCustomer,
        fetchCustomers,
        addCustomer,
        updateCustomer,
        fetchOrders,
        addOrder,
      }}
    >
      {children}
    </CustomerContext.Provider>
  );
};

export const useCustomerContext = () => {
  const context = useContext(CustomerContext);
  if (!context) {
    throw new Error("useCustomerContext must be used within a CustomerProvider");
  }
  return context;
};
