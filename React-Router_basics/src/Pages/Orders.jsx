import products from "../Components/Products"
import { NavLink, Outlet } from "react-router-dom"

const Orders = () => {


    return (
        <div className="bg-white p-8 rounded-xl shadow-md">

            <h1 className="text-2xl font-bold text-gray-800 mb-6">
                My Orders
            </h1>

            <div className="overflow-x-auto">
                <table className="w-full text-left">

                    <thead className="bg-violet-100 text-violet-800">
                        <tr>
                            <th className="p-4">Order ID</th>
                            <th className="p-4">Product</th>
                            <th className="p-4">Price</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">View Details</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map((order) => (
                            <tr key={order.id} className="border-b hover:bg-gray-50">
                                <td className="p-4">#{order.id}</td>
                                <td className="p-4">{order.name}</td>
                                <td className="p-4">{order.price}</td>
                                <td className="p-4">
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${order.status === "Delivered"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-yellow-100 text-yellow-700"
                                        }`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td>
                                    <div>
                                        <NavLink className="inline-block bg-amber-500 hover:bg-amber-600 text-white rounded-md px-4 py-2"
                                            to={`/about/orders/${order.id}`}
                                        >View</NavLink>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
            <Outlet/>

        </div>
    )
}

export default Orders
