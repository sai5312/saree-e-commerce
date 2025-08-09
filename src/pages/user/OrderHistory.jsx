import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  Clock, 
  CheckCircle, 
  Truck, 
  X,
  Eye,
  Download,
  RefreshCw,
  Star
} from 'lucide-react';
import { mockOrders } from '../../utils/mockData';
import Modal from '../../components/Modal';

const OrderHistory = () => {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');

  const orders = mockOrders;

  const statusConfig = {
    'Processing': { 
      icon: Clock, 
      color: 'text-yellow-600', 
      bgColor: 'bg-yellow-100',
      description: 'Your order is being prepared'
    },
    'Shipped': { 
      icon: Truck, 
      color: 'text-blue-600', 
      bgColor: 'bg-blue-100',
      description: 'Your order is on the way'
    },
    'Delivered': { 
      icon: CheckCircle, 
      color: 'text-green-600', 
      bgColor: 'bg-green-100',
      description: 'Order delivered successfully'
    },
    'Cancelled': { 
      icon: X, 
      color: 'text-red-600', 
      bgColor: 'bg-red-100',
      description: 'Order has been cancelled'
    }
  };

  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(order => order.status.toLowerCase() === filterStatus);

  const handleOrderClick = (order) => {
    setSelectedOrder(order);
    setIsOrderModalOpen(true);
  };

  const getDeliveryEstimate = (orderDate, status) => {
    const date = new Date(orderDate);
    if (status === 'Delivered') return 'Delivered';
    
    date.setDate(date.getDate() + 7); // 7 days delivery
    return `Expected by ${date.toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short' 
    })}`;
  };

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Package size={64} className="mx-auto text-gray-400 mb-4" />
            <h1 className="text-3xl font-display font-bold text-gray-900 mb-4">
              No Orders Yet
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              You haven't placed any orders yet. Start shopping to see your order history here.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center px-6 py-3 bg-maroon-700 hover:bg-maroon-800 text-white font-semibold rounded-lg transition-colors"
            >
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900">
              Order History
            </h1>
            <p className="text-gray-600 mt-2">
              Track and manage your orders
            </p>
          </div>
          
          {/* Filter */}
          <div className="mt-4 md:mt-0">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500"
            >
              <option value="all">All Orders</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-6">
          {filteredOrders.map((order) => {
            const StatusIcon = statusConfig[order.status].icon;
            
            return (
              <div
                key={order.id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Order Header */}
                <div className="p-6 border-b border-gray-200">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-full ${statusConfig[order.status].bgColor}`}>
                        <StatusIcon 
                          size={20} 
                          className={statusConfig[order.status].color}
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          Order #{order.id}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Placed on {new Date(order.date).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                    
                    <div className="mt-4 md:mt-0 text-right">
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusConfig[order.status].bgColor} ${statusConfig[order.status].color}`}>
                        <StatusIcon size={14} className="mr-1" />
                        {order.status}
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {getDeliveryEstimate(order.date, order.status)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Order Items */}
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-20 object-cover rounded-md"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {item.name}
                          </p>
                          <p className="text-sm text-gray-600">
                            Qty: {item.quantity}
                          </p>
                          <p className="text-sm font-medium text-maroon-700">
                            ₹{item.price.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Summary */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center space-x-4 mb-4 md:mb-0">
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Total: </span>
                        <span className="text-lg font-bold text-gray-900">
                          ₹{order.total.toLocaleString()}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600">
                        <span className="font-medium">Items: </span>
                        {order.items.reduce((sum, item) => sum + item.quantity, 0)}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleOrderClick(order)}
                        className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-md text-sm font-medium transition-colors"
                      >
                        <Eye size={16} className="mr-1" />
                        View Details
                      </button>
                      
                      {order.status === 'Delivered' && (
                        <>
                          <button className="inline-flex items-center px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-md text-sm font-medium transition-colors">
                            <Download size={16} className="mr-1" />
                            Invoice
                          </button>
                          
                          <button className="inline-flex items-center px-4 py-2 bg-maroon-700 text-white hover:bg-maroon-800 rounded-md text-sm font-medium transition-colors">
                            <Star size={16} className="mr-1" />
                            Review
                          </button>
                        </>
                      )}
                      
                      {order.status === 'Processing' && (
                        <button className="inline-flex items-center px-4 py-2 border border-red-300 text-red-700 hover:bg-red-50 rounded-md text-sm font-medium transition-colors">
                          <X size={16} className="mr-1" />
                          Cancel
                        </button>
                      )}
                      
                      {(order.status === 'Shipped' || order.status === 'Processing') && (
                        <button className="inline-flex items-center px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-md text-sm font-medium transition-colors">
                          <Truck size={16} className="mr-1" />
                          Track
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-16">
            <Package size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No orders found
            </h3>
            <p className="text-gray-600">
              No orders match your current filter.
            </p>
          </div>
        )}

        {/* Order Details Modal */}
        <Modal
          isOpen={isOrderModalOpen}
          onClose={() => setIsOrderModalOpen(false)}
          title={`Order Details - #${selectedOrder?.id}`}
          size="lg"
        >
          {selectedOrder && (
            <div className="p-6">
              {/* Order Status */}
              <div className="mb-6">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${statusConfig[selectedOrder.status].bgColor}`}>
                    {React.createElement(statusConfig[selectedOrder.status].icon, {
                      size: 20,
                      className: statusConfig[selectedOrder.status].color
                    })}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {selectedOrder.status}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {statusConfig[selectedOrder.status].description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="mb-6">
                <h4 className="text-md font-semibold text-gray-900 mb-4">Order Items</h4>
                <div className="space-y-4">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 border-b border-gray-200 pb-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-24 object-cover rounded-md"
                      />
                      <div className="flex-1">
                        <h5 className="font-medium text-gray-900">{item.name}</h5>
                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                        <p className="text-sm font-medium text-maroon-700">
                          ₹{item.price.toLocaleString()} each
                        </p>
                        <p className="text-sm font-semibold text-gray-900">
                          Subtotal: ₹{(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Address */}
              <div className="mb-6">
                <h4 className="text-md font-semibold text-gray-900 mb-4">Shipping Address</h4>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="font-medium text-gray-900">{selectedOrder.shippingAddress.name}</p>
                  <p className="text-sm text-gray-600">{selectedOrder.shippingAddress.address}</p>
                  <p className="text-sm text-gray-600">{selectedOrder.shippingAddress.phone}</p>
                </div>
              </div>

              {/* Order Summary */}
              <div className="border-t border-gray-200 pt-4">
                <h4 className="text-md font-semibold text-gray-900 mb-4">Order Summary</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium">₹{selectedOrder.total.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping:</span>
                    <span className="font-medium">Free</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">GST:</span>
                    <span className="font-medium">Included</span>
                  </div>
                  <div className="flex justify-between text-lg font-semibold border-t border-gray-200 pt-2">
                    <span>Total:</span>
                    <span className="text-maroon-700">₹{selectedOrder.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Order Timeline */}
              <div className="mt-6">
                <h4 className="text-md font-semibold text-gray-900 mb-4">Order Timeline</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Order Placed</p>
                      <p className="text-xs text-gray-600">
                        {new Date(selectedOrder.date).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                  </div>
                  
                  {selectedOrder.status !== 'Cancelled' && (
                    <>
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          ['Processing', 'Shipped', 'Delivered'].includes(selectedOrder.status) 
                            ? 'bg-green-500' 
                            : 'bg-gray-300'
                        }`}></div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">Order Confirmed</p>
                          <p className="text-xs text-gray-600">
                            {['Processing', 'Shipped', 'Delivered'].includes(selectedOrder.status) 
                              ? 'Confirmed' 
                              : 'Pending'
                            }
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          ['Shipped', 'Delivered'].includes(selectedOrder.status) 
                            ? 'bg-green-500' 
                            : 'bg-gray-300'
                        }`}></div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">Shipped</p>
                          <p className="text-xs text-gray-600">
                            {['Shipped', 'Delivered'].includes(selectedOrder.status) 
                              ? 'In transit' 
                              : 'Not shipped yet'
                            }
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          selectedOrder.status === 'Delivered' 
                            ? 'bg-green-500' 
                            : 'bg-gray-300'
                        }`}></div>
                        <div>
                          <p className="text-sm font-medium text-gray-900">Delivered</p>
                          <p className="text-xs text-gray-600">
                            {selectedOrder.status === 'Delivered' 
                              ? 'Package delivered' 
                              : 'Pending delivery'
                            }
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
};

export default OrderHistory;
