
const Orders = () => {

  const orders = [
    { id: 101, product: "Laptop", price: "₹55,000", status: "Delivered" },
    { id: 102, product: "Headphones", price: "₹2,000", status: "Pending" },
    { id: 103, product: "Keyboard", price: "₹1,500", status: "Delivered" }
  ]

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
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="p-4">#{order.id}</td>
                <td className="p-4">{order.product}</td>
                <td className="p-4">{order.price}</td>
                <td className="p-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    order.status === "Delivered"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  )
}

export default Orders
