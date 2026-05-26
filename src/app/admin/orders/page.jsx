"use client";
import { useState } from "react";
import Image from "next/image";
import { useAdmin } from "@/context/AdminContext";
import Modal from "@/components/ui/Modal";

const statusOptions = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
const statusColors = {
  Pending: "bg-yellow-100 text-yellow-700",
  Processing: "bg-blue-100 text-blue-700",
  Shipped: "bg-purple-100 text-purple-700",
  Delivered: "bg-green-100 text-green-700",
  Cancelled: "bg-red-100 text-red-700",
};
const statusEmoji = { Pending: "🟡", Processing: "🔵", Shipped: "🟢", Delivered: "✅", Cancelled: "❌" };

export default function AdminOrders() {
  const { orders, saveOrders } = useAdmin();
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [cancelTarget, setCancelTarget] = useState(null);

  const tabs = ["All", ...statusOptions];

  const filtered = orders.filter((o) => {
    const matchTab = activeTab === "All" || o.status === activeTab;
    const matchSearch = !search || o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.customer.name.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const updateStatus = (id, status) => {
    if (status === "Cancelled") { setCancelTarget(id); return; }
    saveOrders(orders.map((o) => o.id === id ? { ...o, status } : o));
  };

  const confirmCancel = () => {
    saveOrders(orders.map((o) => o.id === cancelTarget ? { ...o, status: "Cancelled" } : o));
    setCancelTarget(null);
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
        <p className="text-gray-500 text-sm mt-1">{orders.length} orders total</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-5">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeTab === tab ? "bg-orange-500 text-white" : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
            }`}
          >
            {tab === "All" ? `All (${orders.length})` : `${statusEmoji[tab]} ${tab}`}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="mb-5">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or order ID..."
          className="w-full max-w-sm border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="py-16 text-center text-gray-400">
            <div className="text-4xl mb-2">📭</div>
            <p>No orders found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {["Order ID", "Customer", "Email", "City", "Items", "Total", "Date", "Status"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider px-5 py-3.5">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((order) => (
                  <>
                    <tr
                      key={order.id}
                      onClick={() => setExpandedId(expandedId === order.id ? null : order.id)}
                      className="hover:bg-orange-50/40 transition-colors cursor-pointer"
                    >
                      <td className="px-5 py-4 text-sm font-mono text-gray-700">{order.id}</td>
                      <td className="px-5 py-4 text-sm font-medium text-gray-800">{order.customer.name}</td>
                      <td className="px-5 py-4 text-sm text-gray-500 max-w-[150px] truncate">{order.customer.email}</td>
                      <td className="px-5 py-4 text-sm text-gray-500">{order.customer.city}</td>
                      <td className="px-5 py-4 text-sm text-gray-500">{order.items.length} item{order.items.length !== 1 ? "s" : ""}</td>
                      <td className="px-5 py-4 text-sm font-bold text-orange-500">₹{order.total.toLocaleString()}</td>
                      <td className="px-5 py-4 text-sm text-gray-500">{new Date(order.date).toLocaleDateString("en-IN")}</td>
                      <td className="px-5 py-4" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={order.status}
                          onChange={(e) => updateStatus(order.id, e.target.value)}
                          className={`text-xs font-semibold px-2 py-1.5 rounded-lg border-0 cursor-pointer focus:outline-none focus:ring-2 focus:ring-orange-400 ${statusColors[order.status]}`}
                        >
                          {statusOptions.map((s) => (
                            <option key={s} value={s}>{statusEmoji[s]} {s}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                    {expandedId === order.id && (
                      <tr key={`${order.id}-expanded`}>
                        <td colSpan={8} className="px-5 py-4 bg-orange-50/30">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Full Address</p>
                              <p className="text-sm text-gray-700">
                                {order.customer.address}, {order.customer.city} – {order.customer.pincode}
                              </p>
                              <p className="text-sm text-gray-500 mt-1">📞 {order.customer.phone}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Items Ordered</p>
                              <div className="space-y-2">
                                {order.items.map((item, i) => (
                                  <div key={i} className="flex items-center gap-3">
                                    <div className="relative w-8 h-8 bg-gray-200 rounded overflow-hidden flex-shrink-0">
                                      <Image src={item.image} alt={item.name} fill className="object-cover" onError={(e) => { e.target.style.display = "none"; }} />
                                    </div>
                                    <span className="text-sm text-gray-700 flex-1">{item.name} × {item.qty}</span>
                                    <span className="text-sm font-medium text-gray-800">₹{(item.price * item.qty).toLocaleString()}</span>
                                  </div>
                                ))}
                                <div className="border-t pt-2 flex justify-between text-sm font-bold">
                                  <span>Order Total</span>
                                  <span className="text-orange-500">₹{order.total.toLocaleString()}</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Cancel Confirm Modal */}
      <Modal open={!!cancelTarget} onClose={() => setCancelTarget(null)} title="Cancel Order">
        <div className="text-center py-4">
          <div className="text-4xl mb-3">❌</div>
          <p className="text-gray-600 mb-6">Are you sure you want to cancel this order? This action cannot be undone.</p>
          <div className="flex gap-3">
            <button onClick={confirmCancel} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl transition-colors">Confirm Cancel</button>
            <button onClick={() => setCancelTarget(null)} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-xl transition-colors">Go Back</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
