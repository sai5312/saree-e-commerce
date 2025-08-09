import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Eye, 
  Mail, 
  Phone, 
  MapPin,
  Calendar,
  Package,
  TrendingUp,
  MoreVertical
} from 'lucide-react';
import { mockOrders } from '../../utils/mockData';
import Modal from '../../components/Modal';

const CustomerManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('all');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Extract unique customers from orders
  const customers = mockOrders.reduce((acc, order) => {
    const existingCustomer = acc.find(c => c.phone === order.shippingAddress.phone);
    
    if (!existingCustomer) {
      acc.push({
        id: order.shippingAddress.phone,
        name: order.shippingAddress.name,
        email: `${order.shippingAddress.name.toLowerCase().replace(/\s+/g, '.')}@email.com`,
        phone: order.shippingAddress.phone,
        address: order.shippingAddress.address,
        joinDate: order.date,
        totalOrders: 1,
        totalSpent: order.total,
        lastOrder: order.date,
        status: 'active'
      });
    } else {
      existingCustomer.totalOrders += 1;
      existingCustomer.totalSpent += order.total;
      if (new Date(order.date) > new Date(existingCustomer.lastOrder)) {
        existingCustomer.lastOrder = order.date;
      }
    }
    
    return acc;
  }, []);

  // Filter customers
  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.phone.includes(searchTerm);
    
    if (filterBy === 'all') return matchesSearch;
    if (filterBy === 'high-value') return matchesSearch && customer.totalSpent > 10000;
    if (filterBy === 'frequent') return matchesSearch && customer.totalOrders > 2;
    if (filterBy === 'recent') {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      return matchesSearch && new Date(customer.lastOrder) > thirtyDaysAgo;
    }
    
    return matchesSearch;
  });

  const totalCustomers = customers.length;
  const totalRevenue = customers.reduce((sum, customer) => sum + customer.totalSpent, 0);
  const averageOrderValue = totalRevenue / customers.reduce((sum, customer) => sum + customer.totalOrders, 0);

  const viewCustomerDetails = (customer) => {
    setSelectedCustomer(customer);
    setIsModalOpen(true);
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold gradient-text">
          Customer Management
        </h1>
        <p className="text-gray-600 mt-2">
          View and manage customer information
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card-gradient p-6 gradient-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Customers</p>
              <p className="text-2xl font-bold gradient-text">{totalCustomers}</p>
            </div>
            <div className="h-10 w-10 gradient-bg rounded-full flex items-center justify-center">
              <Package className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        
        <div className="card-gradient p-6 gradient-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold gradient-text">₹{Math.round(totalRevenue).toLocaleString()}</p>
            </div>
            <div className="h-10 w-10 gradient-bg-light rounded-full flex items-center justify-center">
              <span className="text-maroon-700 font-bold">₹</span>
            </div>
          </div>
        </div>
        
        <div className="card-gradient p-6 gradient-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
              <p className="text-2xl font-bold gradient-text">₹{Math.round(averageOrderValue).toLocaleString()}</p>
            </div>
            <div className="h-10 w-10 gradient-bg-light rounded-full flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-maroon-700" />
            </div>
          </div>
        </div>
        
        <div className="card-gradient p-6 gradient-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Repeat Customers</p>
              <p className="text-2xl font-bold gradient-text">
                {customers.filter(c => c.totalOrders > 1).length}
              </p>
            </div>
            <div className="h-10 w-10 gradient-bg rounded-full flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card-gradient shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500"
            />
          </div>

          {/* Filter */}
          <select
            value={filterBy}
            onChange={(e) => setFilterBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500"
          >
            <option value="all">All Customers</option>
            <option value="high-value">High Value (>₹10,000)</option>
            <option value="frequent">Frequent Buyers (>2 orders)</option>
            <option value="recent">Recent Activity</option>
          </select>

          {/* Results count */}
          <div className="flex items-center text-sm text-gray-600">
            Showing {filteredCustomers.length} customers
          </div>
        </div>
      </div>

      {/* Customers Table */}
      <div className="card-gradient shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Orders
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Spent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Order
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {customer.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        Customer since {new Date(customer.joinDate).toLocaleDateString('en-IN', { 
                          month: 'short', 
                          year: 'numeric' 
                        })}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <div className="flex items-center text-sm text-gray-900">
                        <Mail size={12} className="mr-2 text-gray-400" />
                        {customer.email}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Phone size={12} className="mr-2 text-gray-400" />
                        {customer.phone}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {customer.totalOrders} order{customer.totalOrders > 1 ? 's' : ''}
                    </span>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    ₹{customer.totalSpent.toLocaleString()}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(customer.lastOrder).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => viewCustomerDetails(customer)}
                      className="text-maroon-600 hover:text-maroon-900"
                      title="View Details"
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredCustomers.length === 0 && (
          <div className="text-center py-12">
            <Package size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No customers found</h3>
            <p className="text-gray-600">
              {searchTerm || filterBy !== 'all'
                ? 'Try adjusting your search or filter criteria'
                : 'No customers have placed orders yet'
              }
            </p>
          </div>
        )}
      </div>

      {/* Customer Details Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedCustomer(null);
        }}
        title="Customer Details"
        size="lg"
      >
        {selectedCustomer && (
          <div className="p-6">
            {/* Customer Info */}
            <div className="mb-6">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 gradient-bg rounded-full flex items-center justify-center">
                  <span className="text-white text-xl font-semibold">
                    {selectedCustomer.name.charAt(0)}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900">{selectedCustomer.name}</h3>
                  <p className="text-gray-600">Customer since {new Date(selectedCustomer.joinDate).toLocaleDateString('en-IN')}</p>
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h4>
              <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-900">{selectedCustomer.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-900">{selectedCustomer.phone}</span>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="h-5 w-5 text-gray-400 mt-0.5" />
                  <span className="text-gray-900">{selectedCustomer.address}</span>
                </div>
              </div>
            </div>

            {/* Order Statistics */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Order Statistics</h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center bg-gray-50 rounded-lg p-4">
                  <p className="text-2xl font-bold gradient-text">{selectedCustomer.totalOrders}</p>
                  <p className="text-sm text-gray-600">Total Orders</p>
                </div>
                <div className="text-center bg-gray-50 rounded-lg p-4">
                  <p className="text-2xl font-bold gradient-text">₹{selectedCustomer.totalSpent.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">Total Spent</p>
                </div>
                <div className="text-center bg-gray-50 rounded-lg p-4">
                  <p className="text-2xl font-bold gradient-text">₹{Math.round(selectedCustomer.totalSpent / selectedCustomer.totalOrders).toLocaleString()}</p>
                  <p className="text-sm text-gray-600">Avg Order</p>
                </div>
              </div>
            </div>

            {/* Recent Orders */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Recent Orders</h4>
              <div className="space-y-3">
                {mockOrders
                  .filter(order => order.shippingAddress.phone === selectedCustomer.phone)
                  .slice(0, 3)
                  .map((order) => (
                    <div key={order.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">#{order.id}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(order.date).toLocaleDateString('en-IN')} • {order.items.length} items
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">₹{order.total.toLocaleString()}</p>
                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                          order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default CustomerManagement;
