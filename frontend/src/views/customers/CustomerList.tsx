import React from "react";
import { Customer } from "../../models/customer";

interface CustomerListProps {
  customers: Customer[];
  loading: boolean;
  selectedCustomerId: string | null;
  onSelectCustomer: (id: string | null) => void;
  onEditCustomer?: (customer: Customer) => void;
  searchQuery?: string;
  onSearchChange?: (val: string) => void;
}

export const CustomerList: React.FC<CustomerListProps> = ({
  customers,
  loading,
  selectedCustomerId,
  onSelectCustomer,
  onEditCustomer,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className="space-y-3">
      {onSearchChange !== undefined && (
        <div className="relative">
          <input
            type="text"
            value={searchQuery || ""}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari customer (nama/email/telp)..."
            className="w-full px-4 py-2 border border-wise-ink/20 rounded-md focus:outline-none focus:ring-1 focus:ring-wise-ink bg-wise-canvas text-wise-ink text-sm"
          />
          {searchQuery && searchQuery.length > 0 && searchQuery.length < 3 && (
            <span className="text-[10px] text-wise-mute block mt-1">
              Masukkan minimal 3 karakter untuk melakukan pencarian
            </span>
          )}
        </div>
      )}

      {loading ? (
        <div className="text-wise-body py-4 text-center">Memuat data customer...</div>
      ) : customers.length === 0 ? (
        <div className="bg-wise-canvas p-6 rounded-xl border border-wise-canvas-soft text-center text-wise-body text-sm">
          Tidak ada customer ditemukan.
        </div>
      ) : (
        <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
          {customers.map((c) => {
            const isSelected = c.id === selectedCustomerId;
            return (
              <div
                key={c.id}
                className={`p-4 rounded-xl transition-all duration-200 border flex justify-between items-center text-left ${isSelected
                    ? "bg-wise-primary-pale border-wise-primary text-wise-ink"
                    : "bg-wise-canvas hover:bg-wise-canvas-soft/50 border-wise-canvas-soft text-wise-ink"
                  }`}
              >
                <div
                  className="flex-grow cursor-pointer"
                  onClick={() => onSelectCustomer(isSelected ? null : c.id)}
                >
                  <h4 className="font-bold text-base leading-tight mb-1">{c.name}</h4>
                  <p className="text-xs text-wise-body">{c.email}</p>
                  <p className="text-xs text-wise-body mt-0.5">{c.phone}</p>
                </div>

                <div className="flex flex-col items-end space-y-2">
                  <span className="text-[10px] text-wise-mute">
                    {new Date(c.createdAt).toLocaleDateString("id-ID")}
                  </span>
                  {onEditCustomer && (
                    <button
                      type="button"
                      onClick={() => onEditCustomer(c)}
                      className="px-2.5 py-1 bg-wise-canvas hover:bg-wise-canvas-soft border border-wise-ink/20 text-wise-ink text-xs font-semibold rounded"
                    >
                      Edit
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
