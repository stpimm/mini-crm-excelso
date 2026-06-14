import React, { useEffect, useState } from "react";
import { CustomerProvider } from "./context/CustomerContext";
import { useCustomerViewModel } from "./viewmodels/useCustomerViewModel";
import { useOrderViewModel } from "./viewmodels/useOrderViewModel";
import { CustomerForm } from "./views/customers/CustomerForm";
import { CustomerList } from "./views/customers/CustomerList";
import { OrderForm } from "./views/orders/OrderForm";
import { OrderList } from "./views/orders/OrderList";

const Dashboard: React.FC = () => {
  const customerVM = useCustomerViewModel();
  const orderVM = useOrderViewModel();

  const [isCustomerBookOpen, setIsCustomerBookOpen] = useState(false);
  const [isNewOrderOpen, setIsNewOrderOpen] = useState(false);

  useEffect(() => {
    customerVM.fetchCustomers();
  }, []);

  return (
    <div className="min-h-screen bg-wise-canvas-soft flex flex-col font-sans text-wise-ink">
      <header className="bg-wise-canvas px-6 py-4 border-b border-wise-canvas-soft flex justify-between items-center">
        <h1 className="text-xl font-black tracking-tight text-wise-ink">
          KULINER CRM
        </h1>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              customerVM.setSearchQuery("");
              customerVM.setEditingCustomer(null);
              setIsCustomerBookOpen(true);
            }}
            className="px-4 py-2 bg-wise-canvas hover:bg-wise-canvas-soft text-wise-ink font-semibold rounded-xl border border-wise-ink/20 text-sm transition-all duration-200"
          >
            Customer Book
          </button>
          <button
            onClick={() => {
              customerVM.setSearchQuery("");
              setIsNewOrderOpen(true);
            }}
            className="px-4 py-2 bg-wise-primary hover:bg-wise-primary-active text-wise-on-primary font-bold rounded-xl text-sm transition-all duration-200"
          >
            + New Order
          </button>
        </div>
      </header>


      <main className="max-w-7xl w-full mx-auto p-6 flex-grow">
        <div className="bg-wise-canvas p-6 rounded-xl border border-wise-canvas-soft shadow-sm">
          {customerVM.selectedCustomerId && (
            <div className="mb-4 p-3 bg-wise-primary-pale rounded-xl flex justify-between items-center text-sm font-semibold">
              <span>
                Menampilkan pesanan untuk: {
                  customerVM.customers.find((c) => c.id === customerVM.selectedCustomerId)?.name
                }
              </span>
              <button
                onClick={() => customerVM.selectCustomer(null)}
                className="text-wise-negative hover:underline"
              >
                Hapus Filter Customer
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-wise-canvas-soft pb-4 mb-6">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => orderVM.setDateFilter("all")}
                className={`px-4 py-1.5 text-xs font-semibold rounded-pill transition-all ${
                  orderVM.dateFilter === "all"
                    ? "bg-wise-ink text-white"
                    : "bg-wise-canvas-soft hover:bg-wise-canvas-soft/80 text-wise-body"
                }`}
              >
                Semua
              </button>
              <button
                onClick={() => orderVM.setDateFilter("today")}
                className={`px-4 py-1.5 text-xs font-semibold rounded-pill transition-all ${
                  orderVM.dateFilter === "today"
                    ? "bg-wise-ink text-white"
                    : "bg-wise-canvas-soft hover:bg-wise-canvas-soft/80 text-wise-body"
                }`}
              >
                Hari Ini
              </button>
              <button
                onClick={() => orderVM.setDateFilter("week")}
                className={`px-4 py-1.5 text-xs font-semibold rounded-pill transition-all ${
                  orderVM.dateFilter === "week"
                    ? "bg-wise-ink text-white"
                    : "bg-wise-canvas-soft hover:bg-wise-canvas-soft/80 text-wise-body"
                }`}
              >
                Minggu Ini
              </button>
              <button
                onClick={() => orderVM.setDateFilter("month")}
                className={`px-4 py-1.5 text-xs font-semibold rounded-pill transition-all ${
                  orderVM.dateFilter === "month"
                    ? "bg-wise-ink text-white"
                    : "bg-wise-canvas-soft hover:bg-wise-canvas-soft/80 text-wise-body"
                }`}
              >
                Bulan Ini
              </button>
            </div>
            <span className="text-xs font-semibold text-wise-mute">
              Menampilkan {orderVM.orders.length} pesanan
            </span>
          </div>

          <OrderList
            orders={orderVM.orders}
            loading={orderVM.loading}
            customers={customerVM.allCustomers}
          />
        </div>
      </main>

      {isCustomerBookOpen && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4">
          <div className="bg-wise-canvas-soft rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col border border-wise-canvas-soft">
            <div className="px-6 py-4 bg-wise-canvas border-b border-wise-canvas-soft flex justify-between items-center">
              <h3 className="text-lg font-bold text-wise-ink">Customer Book</h3>
              <button
                onClick={() => {
                  customerVM.setSearchQuery("");
                  customerVM.setEditingCustomer(null);
                  setIsCustomerBookOpen(false);
                }}
                className="text-wise-mute hover:text-wise-ink font-bold text-sm"
              >
                Tutup
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-7 space-y-3">
                <h4 className="text-sm font-bold text-wise-body">Daftar Customer Terdaftar</h4>
                <CustomerList
                  customers={customerVM.customers}
                  loading={customerVM.loading}
                  selectedCustomerId={customerVM.selectedCustomerId}
                  onSelectCustomer={(id) => {
                    customerVM.selectCustomer(id);
                    setIsCustomerBookOpen(false);
                  }}
                  onEditCustomer={(c) => customerVM.setEditingCustomer(c)}
                  searchQuery={customerVM.searchQuery}
                  onSearchChange={(val) => customerVM.setSearchQuery(val)}
                />
              </div>
              
              <div className="md:col-span-5">
                <CustomerForm
                  onAddCustomer={customerVM.addCustomer}
                  error={customerVM.error}
                  editingCustomer={customerVM.editingCustomer}
                  onCancelEdit={() => customerVM.setEditingCustomer(null)}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {isNewOrderOpen && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50 p-4">
          <div className="bg-wise-canvas rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col border border-wise-canvas-soft">
            <div className="px-6 py-4 bg-wise-canvas border-b border-wise-canvas-soft flex justify-between items-center">
              <h3 className="text-lg font-bold text-wise-ink">Buat Order Baru</h3>
              <button
                onClick={() => {
                  orderVM.clearDraft();
                  customerVM.setSearchQuery("");
                  setIsNewOrderOpen(false);
                }}
                className="text-wise-mute hover:text-wise-ink font-bold text-sm"
              >
                Batal
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto">
              <OrderForm
                customers={customerVM.customers}
                draftItems={orderVM.draftItems}
                draftTotal={orderVM.draftTotal}
                onAddDraftItem={orderVM.addDraftItem}
                onRemoveDraftItem={orderVM.removeDraftItem}
                onSubmitOrder={orderVM.submitOrder}
                onAddCustomer={customerVM.addCustomer}
                onSearchCustomers={async (q) => {
                  customerVM.setSearchQuery(q);
                }}
                error={orderVM.error}
                onSuccess={() => {
                  orderVM.refreshOrders();
                  setIsNewOrderOpen(false);
                }}
              />
            </div>
          </div>
        </div>
      )}

      <footer className="bg-wise-ink text-wise-mute py-8 px-6 text-center border-t border-wise-canvas-soft/10 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© CRM</p>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <CustomerProvider>
      <Dashboard />
    </CustomerProvider>
  );
}
