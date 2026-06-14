import { useState, useCallback, useEffect } from "react";
import { useCustomerContext } from "../context/CustomerContext";
import { Customer, CreateCustomerInput } from "../models/customer";

export function useCustomerViewModel() {
  const {
    customers,
    allCustomers,
    loadingCustomers,
    customersError,
    selectedCustomerId,
    selectCustomer,
    fetchCustomers,
    addCustomer,
    updateCustomer,
  } = useCustomerContext();

  const [formError, setFormError] = useState<string | null>(null);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchCustomers(searchQuery);
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery, fetchCustomers]);

  const registerCustomer = useCallback(
    async (input: CreateCustomerInput) => {
      setFormError(null);
      try {
        if (!input.name.trim()) {
          throw new Error("Nama wajib diisi");
        }
        if (!input.email.trim() || !input.email.includes("@")) {
          throw new Error("Email tidak valid");
        }
        if (!input.phone.trim() || !/^\d+$/.test(input.phone.trim())) {
          throw new Error("Nomor telepon harus berupa angka saja");
        }
        if (input.phone.trim().length < 8) {
          throw new Error("Nomor telepon minimal 8 digit");
        }

        if (editingCustomer) {
          await updateCustomer(editingCustomer.id, input);
          setEditingCustomer(null);
          return { ...editingCustomer, ...input };
        } else {
          return await addCustomer(input);
        }
      } catch (err: any) {
        setFormError(err.message || "Gagal menyimpan customer");
        throw err;
      }
    },
    [addCustomer, updateCustomer, editingCustomer]
  );

  return {
    customers,
    allCustomers,
    loading: loadingCustomers,
    error: customersError || formError,
    selectedCustomerId,
    editingCustomer,
    searchQuery,
    setSearchQuery,
    setEditingCustomer,
    selectCustomer,
    fetchCustomers,
    addCustomer: registerCustomer,
  };
}
