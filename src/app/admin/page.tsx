"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import {
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

interface Stats {
  totalProducts: number;
  totalOrders: number;
  totalUsers: number;
  totalRevenue: number;
  recentOrders: {
    id: string;
    status: string;
    total: number;
    createdAt: string;
    user: { name: string; email: string };
  }[];
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session?.user?.role === "ADMIN") {
      fetch("/api/admin/stats")
        .then((r) => r.json())
        .then((data) => {
          setStats(data);
          setLoading(false);
        });
    }
  }, [session]);

  if (status === "loading" || loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  if (!session || session.user.role !== "ADMIN") {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
        <p className="text-gray-500">You need admin access to view this page.</p>
      </div>
    );
  }

  if (!stats) return null;

  const statCards = [
    {
      label: "Total Revenue",
      value: formatPrice(stats.totalRevenue),
      icon: <DollarSign size={24} />,
      color: "bg-green-500",
    },
    {
      label: "Total Orders",
      value: stats.totalOrders.toString(),
      icon: <ShoppingCart size={24} />,
      color: "bg-blue-500",
    },
    {
      label: "Total Products",
      value: stats.totalProducts.toString(),
      icon: <Package size={24} />,
      color: "bg-purple-500",
    },
    {
      label: "Total Users",
      value: stats.totalUsers.toString(),
      icon: <Users size={24} />,
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">
              Welcome back, {session.user.name}
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full">
            <TrendingUp size={14} /> Store Active
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl p-6 shadow-sm border"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-gray-500">{stat.label}</span>
                <div
                  className={`${stat.color} text-white p-2 rounded-lg`}
                >
                  {stat.icon}
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Link
            href="/admin/products"
            className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <Package className="text-indigo-600" size={24} />
              <div>
                <p className="font-semibold text-gray-900">Manage Products</p>
                <p className="text-sm text-gray-500">Add, edit, delete products</p>
              </div>
            </div>
            <ArrowRight size={20} className="text-gray-400" />
          </Link>
          <Link
            href="/admin/orders"
            className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <ShoppingCart className="text-indigo-600" size={24} />
              <div>
                <p className="font-semibold text-gray-900">Manage Orders</p>
                <p className="text-sm text-gray-500">View and update orders</p>
              </div>
            </div>
            <ArrowRight size={20} className="text-gray-400" />
          </Link>
          <Link
            href="/admin/users"
            className="bg-white rounded-xl p-6 shadow-sm border hover:shadow-md transition-shadow flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <Users className="text-indigo-600" size={24} />
              <div>
                <p className="font-semibold text-gray-900">Manage Users</p>
                <p className="text-sm text-gray-500">View registered users</p>
              </div>
            </div>
            <ArrowRight size={20} className="text-gray-400" />
          </Link>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-xl p-6 shadow-sm border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
            <Link
              href="/admin/orders"
              className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
            >
              View All
            </Link>
          </div>
          {stats.recentOrders.length === 0 ? (
            <p className="text-gray-500 text-sm text-center py-8">
              No orders yet
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-2 text-gray-500 font-medium">
                      Order
                    </th>
                    <th className="text-left py-3 px-2 text-gray-500 font-medium">
                      Customer
                    </th>
                    <th className="text-left py-3 px-2 text-gray-500 font-medium">
                      Status
                    </th>
                    <th className="text-right py-3 px-2 text-gray-500 font-medium">
                      Total
                    </th>
                    <th className="text-right py-3 px-2 text-gray-500 font-medium">
                      Date
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map((order) => (
                    <tr key={order.id} className="border-b last:border-0">
                      <td className="py-3 px-2 font-medium">
                        #{order.id.slice(-8).toUpperCase()}
                      </td>
                      <td className="py-3 px-2 text-gray-600">
                        {order.user.name}
                      </td>
                      <td className="py-3 px-2">
                        <span className="px-2 py-1 text-xs rounded-full bg-yellow-50 text-yellow-700">
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-right font-medium">
                        {formatPrice(order.total)}
                      </td>
                      <td className="py-3 px-2 text-right text-gray-500">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
