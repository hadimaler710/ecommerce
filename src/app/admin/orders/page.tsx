"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";

interface AdminOrder {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  user: { id: string; name: string; email: string };
  items: { id: string; quantity: number; price: number; product: { name: string } }[];
}

const ORDER_STATUSES = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

export default function AdminOrdersPage() {
  const { data: session } = useSession();
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user?.role === "ADMIN") {
      fetch("/api/admin/orders")
        .then((r) => r.json())
        .then((data) => {
          setOrders(data);
          setLoading(false);
        });
    }
  }, [session]);

  const updateStatus = async (orderId: string, status: string) => {
    const res = await fetch(`/api/admin/orders/${orderId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const updated = await res.json();
      setOrders(orders.map((o) => (o.id === orderId ? { ...o, status: updated.status } : o)));
    }
  };

  if (!session || session.user.role !== "ADMIN") {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500">Access denied</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Link href="/admin" className="text-gray-400 hover:text-gray-600">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">
            Orders ({orders.length})
          </h1>
        </div>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : orders.length === 0 ? (
          <p className="text-center text-gray-500 py-16">No orders yet</p>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">
                      Order
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">
                      Customer
                    </th>
                    <th className="text-left py-3 px-4 font-medium text-gray-500">
                      Items
                    </th>
                    <th className="text-right py-3 px-4 font-medium text-gray-500">
                      Total
                    </th>
                    <th className="text-center py-3 px-4 font-medium text-gray-500">
                      Status
                    </th>
                    <th className="text-right py-3 px-4 font-medium text-gray-500">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-t hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">
                        #{order.id.slice(-8).toUpperCase()}
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-gray-900">{order.user.name}</p>
                        <p className="text-xs text-gray-500">
                          {order.user.email}
                        </p>
                      </td>
                      <td className="py-3 px-4 text-gray-600">
                        {order.items.length} item(s)
                      </td>
                      <td className="py-3 px-4 text-right font-medium">
                        {formatPrice(order.total)}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            updateStatus(order.id, e.target.value)
                          }
                          className="border rounded px-2 py-1 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          {ORDER_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-3 px-4 text-right text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
