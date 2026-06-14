import { useState, useCallback, useEffect, useMemo } from "react";
import { useCustomerContext } from "../context/CustomerContext";
import { OrderItem, CreateOrderInput } from "../models/order";

export type DateFilterType = "all" | "today" | "week" | "month";

export function useOrderViewModel() {
  const {
    orders,
    loadingOrders,
    ordersError,
    selectedCustomerId,
    fetchOrders,
    addOrder,
  } = useCustomerContext();

  const [dateFilter, setDateFilter] = useState<DateFilterType>("all");
  const [draftItems, setDraftItems] = useState<OrderItem[]>([]);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders(selectedCustomerId || undefined);
  }, [selectedCustomerId, fetchOrders]);

  const addDraftItem = useCallback((item: OrderItem) => {
    setDraftItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.name.toLowerCase() === item.name.toLowerCase());
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].qty += item.qty;
        return updated;
      }
      return [...prev, item];
    });
  }, []);

  const removeDraftItem = useCallback((index: number) => {
    setDraftItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearDraft = useCallback(() => {
    setDraftItems([]);
    setFormError(null);
  }, []);

  const draftTotal = draftItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  const submitOrder = useCallback(
    async (customerId: string) => {
      setFormError(null);
      if (draftItems.length === 0) {
        setFormError("Minimal harus ada 1 item di dalam order");
        return;
      }
      const orderInput: CreateOrderInput = {
        customer_id: customerId,
        items: draftItems,
        total_price: draftTotal,
      };

      try {
        await addOrder(orderInput);
        clearDraft();
      } catch (err: any) {
        setFormError(err.message || "Gagal menyimpan order");
        throw err;
      }
    },
    [draftItems, draftTotal, addOrder, clearDraft]
  );

  const filteredOrders = useMemo(() => {
    const today = new Date();
    
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const oneMonthAgo = new Date();
    oneMonthAgo.setDate(oneMonthAgo.getDate() - 30);

    return orders.filter((order) => {
      const orderDate = new Date(order.createdAt);
      if (dateFilter === "today") {
        return orderDate >= startOfToday;
      }
      if (dateFilter === "week") {
        return orderDate >= oneWeekAgo;
      }
      if (dateFilter === "month") {
        return orderDate >= oneMonthAgo;
      }
      return true;
    });
  }, [orders, dateFilter]);

  return {
    orders: filteredOrders,
    rawOrders: orders,
    loading: loadingOrders,
    error: ordersError || formError,
    dateFilter,
    setDateFilter,
    draftItems,
    draftTotal,
    addDraftItem,
    removeDraftItem,
    clearDraft,
    submitOrder,
    refreshOrders: () => fetchOrders(selectedCustomerId || undefined),
  };
}
