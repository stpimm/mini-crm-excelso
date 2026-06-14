import React, { useState, useEffect } from "react";
import { Customer, CreateCustomerInput } from "../../models/customer";

interface CustomerFormProps {
  onAddCustomer: (input: CreateCustomerInput) => Promise<any>;
  error: string | null;
  editingCustomer?: Customer | null;
  onCancelEdit?: () => void;
}

export const CustomerForm: React.FC<CustomerFormProps> = ({
  onAddCustomer,
  error,
  editingCustomer,
  onCancelEdit,
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (editingCustomer) {
      setName(editingCustomer.name);
      setEmail(editingCustomer.email);
      setPhone(editingCustomer.phone);
    } else {
      setName("");
      setEmail("");
      setPhone("");
    }
  }, [editingCustomer]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg(null);

    try {
      await onAddCustomer({ name, email, phone });
      if (!editingCustomer) {
        setName("");
        setEmail("");
        setPhone("");
      }
      setSuccessMsg(
        editingCustomer ? "Customer berhasil diperbarui" : "Customer berhasil ditambahkan"
      );
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-wise-canvas p-6 rounded-xl border border-wise-canvas-soft shadow-sm text-left">
      <h3 className="text-xl font-bold text-wise-ink mb-4">
        {editingCustomer ? "Edit Informasi Customer" : "Tambah Customer Baru"}
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 bg-wise-negative-bg text-white text-sm rounded-md">
            {error}
          </div>
        )}

        {successMsg && (
          <div className="p-3 bg-wise-primary-pale text-wise-positive-deep text-sm rounded-md font-semibold">
            {successMsg}
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold text-wise-body mb-1">Nama</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-4 py-2 border border-wise-ink/20 rounded-md focus:outline-none focus:ring-1 focus:ring-wise-ink bg-wise-canvas text-wise-ink"
            placeholder="Masukkan nama customer"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-wise-body mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-4 py-2 border border-wise-ink/20 rounded-md focus:outline-none focus:ring-1 focus:ring-wise-ink bg-wise-canvas text-wise-ink"
            placeholder="nama@email.com"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-wise-body mb-1">Nomor Telepon</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className="w-full px-4 py-2 border border-wise-ink/20 rounded-md focus:outline-none focus:ring-1 focus:ring-wise-ink bg-wise-canvas text-wise-ink"
            placeholder="Contoh: 08123456789"
          />
        </div>

        <div className="flex gap-2">
          {editingCustomer && onCancelEdit && (
            <button
              type="button"
              onClick={onCancelEdit}
              className="flex-grow py-3 bg-wise-canvas-soft hover:bg-wise-canvas-soft/80 text-wise-ink font-semibold rounded-xl border border-wise-ink/20 transition-colors duration-200"
            >
              Batal
            </button>
          )}
          <button
            type="submit"
            disabled={loading}
            className="flex-grow py-3 bg-wise-primary hover:bg-wise-primary-active text-wise-on-primary font-semibold rounded-xl transition-colors duration-200 disabled:opacity-50"
          >
            {loading ? "Menyimpan..." : editingCustomer ? "Simpan Perubahan" : "Simpan Customer"}
          </button>
        </div>
      </form>
    </div>
  );
};
