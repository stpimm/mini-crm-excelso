import React from "react";
import { Order } from "../../models/order";
import { Customer } from "../../models/customer";

interface OrderListProps {
  orders: Order[];
  loading: boolean;
  customers: Customer[];
}

export const OrderList: React.FC<OrderListProps> = ({ orders, loading, customers }) => {
  const getCustomerName = (customerId: string) => {
    const customer = customers.find((c) => c.id === customerId);
    return customer ? customer.name : "Customer Tidak Dikenal";
  };

  if (loading) {
    return <div className="text-wise-body py-8 text-center text-sm">Memuat data order...</div>;
  }

  if (orders.length === 0) {
    return (
      <div className="bg-wise-canvas p-12 rounded-xl border border-wise-canvas-soft text-center text-wise-body text-sm">
        Belum ada riwayat pesanan.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[600px] overflow-y-auto pr-2">
      {orders.map((order) => (
        <div
          key={order.id}
          className="bg-wise-canvas p-5 rounded-xl border border-wise-canvas-soft shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col justify-between text-left"
        >
          <div>
            <div className="flex justify-between items-start border-b border-wise-canvas-soft pb-2 mb-3">
              <div>
                <span className="text-[9px] text-wise-mute block uppercase tracking-wider">Customer</span>
                <span className="text-sm font-black text-wise-ink">{getCustomerName(order.customer_id)}</span>
              </div>
              <div className="text-right">
                <span className="text-[9px] text-wise-mute block uppercase tracking-wider">Waktu</span>
                <span className="text-[11px] text-wise-body font-medium">
                  {new Date(order.createdAt).toLocaleDateString("id-ID")}
                </span>
              </div>
            </div>

            <div className="space-y-1.5 mb-4 max-h-32 overflow-y-auto pr-1">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-xs">
                  <span className="text-wise-body">
                    {item.name} <span className="text-[10px] text-wise-mute font-semibold">x{item.qty}</span>
                  </span>
                  <span className="text-wise-ink font-semibold">
                    Rp {(item.price * item.qty).toLocaleString("id-ID")}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-wise-canvas-soft pt-3 flex justify-between items-center mt-auto">
            <span className="text-xs text-wise-body uppercase font-bold tracking-wider">Total</span>
            <span className="text-base font-black text-wise-ink">
              Rp {order.total_price.toLocaleString("id-ID")}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
