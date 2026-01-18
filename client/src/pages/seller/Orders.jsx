import { useEffect, useState } from "react";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const { axios } = useAppContext();

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get("/api/order/seller");
      if (data.success) {
        setOrders(data.orders);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="md:p-10 p-4 space-y-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">
        📦 Orders List
      </h2>

      {orders.length > 0 ? (
        orders.map((order, index) => (
          <div
            key={index}
            className="flex flex-col md:grid md:grid-cols-[2fr_1fr_1fr_1fr] md:items-center gap-5 p-5 max-w-5xl mx-auto rounded-xl border border-gray-200 bg-white shadow hover:shadow-lg transition-shadow duration-300"
          >
            {/* Product Info */}
            <div className="flex gap-4">
              <img
                className="w-14 h-14 object-cover rounded-lg"
                src={`http://localhost:5000/images/${order.items[0].product.image[0]}`}
                alt="product"
              />
              <div className="flex flex-col justify-center space-y-1">
                {order.items.map((item, i) => (
                  <p key={i} className="font-medium text-gray-700">
                    {item.product.name}{" "}
                    <span
                      className={`text-indigo-500 ${
                        item.quantity < 2 && "hidden"
                      }`}
                    >
                      x {item.quantity}
                    </span>
                  </p>
                ))}
              </div>
            </div>

            {/* Customer Info */}
            <div className="text-sm text-gray-700">
              <p className="font-medium mb-1">
                {order.address.firstName} {order.address.lastName}
              </p>
              <p>
                {order.address.street}, {order.address.city},{" "}
                {order.address.state}, {order.address.zipcode},{" "}
                {order.address.country}
              </p>
            </div>

            {/* Amount */}
            <p className="font-semibold text-lg my-auto text-gray-800">
              ₹{order.amount}
            </p>

            {/* Payment Info */}
            <div className="flex flex-col text-sm text-gray-700 space-y-1">
              <p>Method: {order.paymentType}</p>
              <p>Date: {new Date(order.createdAt).toLocaleString()}</p>
              <p>
                Payment:{" "}
                <span
                  className={`font-medium ${
                    order.isPaid ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {order.isPaid ? "Paid" : "Pending"}
                </span>
              </p>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center text-gray-500 py-20 text-lg">
          No orders found...
        </div>
      )}
    </div>
  );
};

export default Orders;
