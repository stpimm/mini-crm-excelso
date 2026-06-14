import React, { useState, useEffect } from "react";
import { OrderItem } from "../../models/order";
import { Customer, CreateCustomerInput } from "../../models/customer";
import { CustomerForm } from "../customers/CustomerForm";

interface OrderFormProps {
  customers: Customer[];
  draftItems: OrderItem[];
  draftTotal: number;
  onAddDraftItem: (item: OrderItem) => void;
  onRemoveDraftItem: (index: number) => void;
  onSubmitOrder: (customerId: string) => Promise<void>;
  onAddCustomer: (input: CreateCustomerInput) => Promise<Customer>;
  onSearchCustomers: (query: string) => Promise<void>;
  error: string | null;
  onSuccess?: () => void;
}

export const OrderForm: React.FC<OrderFormProps> = ({
  customers,
  draftItems,
  draftTotal,
  onAddDraftItem,
  onRemoveDraftItem,
  onSubmitOrder,
  onAddCustomer,
  onSearchCustomers,
  error,
  onSuccess,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [showAddNewCustomer, setShowAddNewCustomer] = useState(false);
  const [customerError, setCustomerError] = useState<string | null>(null);

  const [itemName, setItemName] = useState("");
  const [qty, setQty] = useState(1);
  const [price, setPrice] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (searchQuery.trim().length >= 3) {
      onSearchCustomers(searchQuery);
    }
  }, [searchQuery, onSearchCustomers]);

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName.trim() || qty <= 0 || price < 0) return;

    onAddDraftItem({
      name: itemName,
      qty,
      price,
    });

    setItemName("");
    setQty(1);
    setPrice(0);
  };

  const handleCreateOrder = async () => {
    if (draftItems.length === 0 || !selectedCustomer) return;
    setSubmitting(true);
    try {
      await onSubmitOrder(selectedCustomer.id);
      if (onSuccess) onSuccess();
    } catch (err) {
    } finally {
      setSubmitting(false);
    }
  };

  const handleCreateCustomerInline = async (input: CreateCustomerInput) => {
    setCustomerError(null);
    try {
      const newCustomer = await onAddCustomer(input);
      setSelectedCustomer(newCustomer);
      setShowAddNewCustomer(false);
    } catch (err: any) {
      setCustomerError(err.message || "Gagal menyimpan customer");
      throw err;
    }
  };

  return (
    <div className="bg-wise-canvas p-6 rounded-xl text-left space-y-6">
      <h3 className="text-xl font-bold text-wise-ink">Buat Pesanan Baru</h3>

      {error && (
        <div className="p-3 bg-wise-negative-bg text-white text-sm rounded-md">
          {error}
        </div>
      )}

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="block text-sm font-semibold text-wise-body">Customer</label>
          <button
            type="button"
            onClick={() => {
              setShowAddNewCustomer(!showAddNewCustomer);
              setSelectedCustomer(null);
            }}
            className="text-xs font-bold text-wise-ink underline hover:text-wise-body"
          >
            {showAddNewCustomer ? "Kembali ke Pencarian" : "+ Tambah Customer Baru"}
          </button>
        </div>

        {showAddNewCustomer ? (
          <div className="border border-wise-canvas-soft p-4 rounded-xl bg-wise-canvas-soft/20">
            <CustomerForm
              onAddCustomer={handleCreateCustomerInline}
              error={customerError}
            />
          </div>
        ) : selectedCustomer ? (
          <div className="p-4 bg-wise-primary-pale border border-wise-primary rounded-xl flex justify-between items-center">
            <div>
              <p className="font-bold text-wise-ink">{selectedCustomer.name}</p>
              <p className="text-xs text-wise-body">{selectedCustomer.email} • {selectedCustomer.phone}</p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCustomer(null)}
              className="text-xs font-bold text-wise-negative hover:underline"
            >
              Ubah
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari customer (Ketik min. 3 karakter)..."
              className="w-full px-4 py-2 border border-wise-ink/20 rounded-md focus:outline-none focus:ring-1 focus:ring-wise-ink bg-wise-canvas text-wise-ink text-sm"
            />
            {searchQuery.trim().length >= 3 ? (
              <div className="border border-wise-canvas-soft rounded-md bg-white max-h-40 overflow-y-auto divide-y divide-wise-canvas-soft">
                {customers.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => {
                      setSelectedCustomer(c);
                      setSearchQuery("");
                    }}
                    className="p-3 hover:bg-wise-canvas-soft/50 cursor-pointer text-sm"
                  >
                    <p className="font-bold text-wise-ink">{c.name}</p>
                    <p className="text-xs text-wise-body">{c.email} • {c.phone}</p>
                  </div>
                ))}
                {customers.length === 0 && (
                  <div className="p-3 text-sm text-wise-mute text-center">
                    Customer tidak ditemukan.
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-wise-mute">
                Ketik nama, email, atau nomor telepon untuk mencari customer.
              </p>
            )}
          </div>
        )}
      </div>

      {selectedCustomer && (
        <>
          <form onSubmit={handleAddItem} className="bg-wise-canvas-soft/50 p-4 rounded-lg space-y-3">
            <h4 className="text-sm font-bold text-wise-ink">Tambah Item Hidangan</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-wise-body mb-0.5">Nama Item</label>
                <input
                  type="text"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="Contoh: Nasi Goreng"
                  className="w-full px-3 py-1.5 border border-wise-ink/20 rounded bg-white text-sm text-wise-ink"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-wise-body mb-0.5">Qty</label>
                <input
                  type="number"
                  min="1"
                  value={qty}
                  onChange={(e) => setQty(parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-1.5 border border-wise-ink/20 rounded bg-white text-sm text-wise-ink"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-wise-body mb-0.5">Harga Satuan (Rp)</label>
                <input
                  type="number"
                  min="0"
                  value={price}
                  onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-1.5 border border-wise-ink/20 rounded bg-white text-sm text-wise-ink"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-1.5 bg-wise-ink hover:bg-wise-ink/90 text-white font-semibold rounded text-xs transition-colors"
            >
              Tambahkan ke Daftar
            </button>
          </form>

          <div>
            <h4 className="text-sm font-bold text-wise-ink mb-2">Item dalam Order</h4>
            {draftItems.length === 0 ? (
              <p className="text-sm text-wise-mute">Belum ada item ditambahkan.</p>
            ) : (
              <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                {draftItems.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm border-b border-wise-canvas-soft pb-1.5">
                    <div>
                      <span className="font-semibold text-wise-ink">{item.name}</span>
                      <span className="text-xs text-wise-body ml-2">x{item.qty}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-wise-ink">Rp {(item.price * item.qty).toLocaleString("id-ID")}</span>
                      <button
                        type="button"
                        onClick={() => onRemoveDraftItem(idx)}
                        className="text-wise-negative hover:underline text-xs"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="border-t border-wise-canvas-soft pt-4 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div>
              <span className="text-xs text-wise-body">Total Pembayaran</span>
              <p className="text-2xl font-black text-wise-ink">Rp {draftTotal.toLocaleString("id-ID")}</p>
            </div>
            <button
              type="button"
              onClick={handleCreateOrder}
              disabled={draftItems.length === 0 || submitting}
              className="px-6 py-3 bg-wise-primary hover:bg-wise-primary-active text-wise-on-primary font-bold rounded-xl transition-colors disabled:opacity-50"
            >
              {submitting ? "Memproses..." : "Buat Pesanan"}
            </button>
          </div>
        </>
      )}
    </div>
  );
};
