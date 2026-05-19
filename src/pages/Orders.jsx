import { useState } from "react";
import PageHeader from "../components/PageHeader";

const orderData = Array.from({ length: 30 }, (_, i) => ({
    id: `ORD-${1000 + i}`,
    customer: ["Tia Amelia", "Budi Santoso", "Siti Aminah"][i % 3],
    status: ["Pending", "Completed", "Cancelled"][i % 3],
    total: `Rp.${(Math.random() * 500000).toFixed(0)}`,
    date: "2024-03-20"
}));

export default function Orders() {
    const [showForm, setShowForm] = useState(false);

    return (
        <div>
            <PageHeader title="Order List" breadcrumb="Orders">
                <button 
                    onClick={() => setShowForm(!showForm)}
                    className="bg-hijau text-white px-6 py-2.5 rounded-xl font-bold shadow-md"
                >
                    + Add Order
                </button>
            </PageHeader>

            {showForm && (
                <div className="bg-white p-6 rounded-2xl shadow-sm mb-6 border border-hijau/20 animate-fade-in">
                    <h2 className="font-bold mb-4">Form Add New Order</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <input className="border p-2 rounded-lg" placeholder="Customer Name" />
                        <input className="border p-2 rounded-lg" placeholder="Total Price" />
                        <select className="border p-2 rounded-lg">
                            <option>Pending</option>
                            <option>Completed</option>
                        </select>
                        <button className="bg-hijau text-white rounded-lg">Submit Order</button>
                    </div>
                </div>
            )}

            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="p-4 font-bold text-gray-700">Order ID</th>
                            <th className="p-4 font-bold text-gray-700">Customer</th>
                            <th className="p-4 font-bold text-gray-700">Status</th>
                            <th className="p-4 font-bold text-gray-700">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orderData.map((order) => (
                            <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50">
                                <td className="p-4 text-sm font-medium">{order.id}</td>
                                <td className="p-4 text-sm">{order.customer}</td>
                                <td className="p-4 text-sm">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                        order.status === "Completed" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                                    }`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="p-4 text-sm font-bold">{order.total}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}