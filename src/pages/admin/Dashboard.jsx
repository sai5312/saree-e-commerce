import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart3, 
  TrendingUp, 
  Package, 
  ShoppingCart, 
  Users, 
  DollarSign,
  Eye,
  Plus,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { sarees, mockOrders } from '../../utils/mockData';

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('7days');

  // Calculate dashboard stats
  const totalProducts = sarees.length;
  const totalOrders = mockOrders.length;
  const pendingOrders = mockOrders.filter(order => order.status === 'Processing').length;
  const deliveredOrders = mockOrders.filter(order => order.status === 'Delivered').length;
  const totalRevenue = mockOrders.reduce((sum, order) => sum + order.total, 0);
  const lowStockProducts = sarees.filter(product => product.stock <= 5).length;
  const outOfStockProducts = sarees.filter(product => product.stock === 0).length;

  // Mock data for charts
  const salesData = [
    { name: 'Mon', sales: 4200, orders: 12 },
    { name: 'Tue', sales: 3800, orders: 10 },
    { name: 'Wed', sales: 5200, orders: 15 },
    { name: 'Thu', sales: 4800, orders: 13 },
    { name: 'Fri', sales: 6200, orders: 18 },
    { name: 'Sat', sales: 7800, orders: 22 },
    { name: 'Sun', sales: 5600, orders: 16 }
  ];

  const topProducts = sarees
    .sort((a, b) => b.ratings - a.ratings)
    .slice(0, 5);

  const recentOrders = mockOrders.slice(0, 5);

  const getColorClasses = (color) => {
    const colorMap = {
      blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
      green: { bg: 'bg-green-100', text: 'text-green-600' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
      yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600' },
      red: { bg: 'bg-red-100', text: 'text-red-600' }
    };
    return colorMap[color] || colorMap.blue;
  };

  const StatCard = ({ title, value, change, icon: Icon, color = 'blue', trend = 'up' }) => {
    const colorClasses = getColorClasses(color);
    
    return (
      <div className="card-gradient p-6 gradient-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-3xl font-bold gradient-text mt-2">{value}</p>
            {change && (
              <div className={`flex items-center mt-2 text-sm ${
                trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {trend === 'up' ? (
                  <ArrowUpRight size={16} className="mr-1" />
                ) : (
                  <ArrowDownRight size={16} className="mr-1" />
                )}
                <span>{change}</span>
              </div>
            )}
          </div>
          <div className={`p-3 rounded-full ${colorClasses.bg}`}>
            <Icon size={24} className={colorClasses.text} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold gradient-text">
            Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Welcome back! Here's what's happening with your store.
          </p>
        </div>
        
        <div className="mt-4 md:mt-0 flex items-center space-x-4">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-maroon-500 focus:border-maroon-500"
          >
            <option value="7days">Last 7 days</option>
            <option value="30days">Last 30 days</option>
            <option value="90days">Last 90 days</option>
          </select>
          
          <Link
            to="/admin/products"
            className="btn-primary inline-flex items-center px-4 py-2 rounded-lg"
          >
            <Plus size={16} className="mr-2" />
            Add Product
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Revenue"
          value={`₹${totalRevenue.toLocaleString()}`}
          change="+12.5% from last week"
          icon={DollarSign}
          color="green"
          trend="up"
        />
        
        <StatCard
          title="Total Orders"
          value={totalOrders}
          change="+8.2% from last week"
          icon={ShoppingCart}
          color="blue"
          trend="up"
        />
        
        <StatCard
          title="Total Products"
          value={totalProducts}
          change={`${lowStockProducts} low stock`}
          icon={Package}
          color="purple"
          trend="down"
        />
        
        <StatCard
          title="Conversion Rate"
          value="3.2%"
          change="+0.4% from last week"
          icon={TrendingUp}
          color="yellow"
          trend="up"
        />
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Sales Chart */}
        <div className="card-gradient shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold gradient-text">Sales Overview</h2>
            <BarChart3 size={20} className="text-gray-400" />
          </div>
          
          <div className="space-y-4">
            {salesData.map((day, index) => (
              <div key={index} className="flex items-center justify-between py-2">
                <div className="flex items-center space-x-4 flex-1">
                  <span className="text-sm font-medium text-gray-600 w-10 text-center">{day.name}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-3 min-w-0">
                    <div 
                      className="gradient-bg h-3 rounded-full transition-all duration-300" 
                      style={{ width: `${(day.sales / 8000) * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="text-right ml-4 min-w-0">
                  <p className="text-sm font-semibold text-gray-900">₹{day.sales.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">{day.orders} orders</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="card-gradient shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold gradient-text">Recent Orders</h2>
            <Link 
              to="/admin/orders"
              className="text-maroon-700 hover:text-maroon-800 text-sm font-medium flex items-center transition-colors duration-200"
            >
              View all
              <ArrowUpRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between py-3 px-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">#{order.id}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(order.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900 mb-1">
                    ₹{order.total.toLocaleString()}
                  </p>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                    order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions and Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Quick Actions */}
        <div className="card-gradient shadow-md p-6">
          <h2 className="text-xl font-semibold gradient-text mb-6">Quick Actions</h2>
          
          <div className="grid grid-cols-2 gap-4">
            <Link
              to="/admin/products"
              className="p-6 border border-gray-200 rounded-lg hover:border-maroon-300 hover:bg-gradient-to-r hover:from-maroon-50 hover:to-gold-50 transition-all duration-300 group transform hover:-translate-y-1 hover:shadow-md"
            >
              <Package className="text-maroon-600 mb-3 group-hover:text-maroon-700 transition-colors duration-200" size={28} />
              <p className="text-sm font-semibold text-gray-900 mb-1">Manage Products</p>
              <p className="text-xs text-gray-500">{totalProducts} total</p>
            </Link>
            
            <Link
              to="/admin/orders"
              className="p-6 border border-gray-200 rounded-lg hover:border-maroon-300 hover:bg-gradient-to-r hover:from-maroon-50 hover:to-gold-50 transition-all duration-300 group transform hover:-translate-y-1 hover:shadow-md"
            >
              <ShoppingCart className="text-maroon-600 mb-3 group-hover:text-maroon-700 transition-colors duration-200" size={28} />
              <p className="text-sm font-semibold text-gray-900 mb-1">View Orders</p>
              <p className="text-xs text-gray-500">{pendingOrders} pending</p>
            </Link>
            
            <Link
              to="/admin/customers"
              className="p-6 border border-gray-200 rounded-lg hover:border-maroon-300 hover:bg-gradient-to-r hover:from-maroon-50 hover:to-gold-50 transition-all duration-300 group transform hover:-translate-y-1 hover:shadow-md"
            >
              <Users className="text-maroon-600 mb-3 group-hover:text-maroon-700 transition-colors duration-200" size={28} />
              <p className="text-sm font-semibold text-gray-900 mb-1">Customers</p>
              <p className="text-xs text-gray-500">View all</p>
            </Link>
            
            <Link
              to="/admin/settings"
              className="p-6 border border-gray-200 rounded-lg hover:border-maroon-300 hover:bg-gradient-to-r hover:from-maroon-50 hover:to-gold-50 transition-all duration-300 group transform hover:-translate-y-1 hover:shadow-md"
            >
              <BarChart3 className="text-maroon-600 mb-3 group-hover:text-maroon-700 transition-colors duration-200" size={28} />
              <p className="text-sm font-semibold text-gray-900 mb-1">Analytics</p>
              <p className="text-xs text-gray-500">View reports</p>
            </Link>
          </div>
        </div>

        {/* Top Products */}
        <div className="card-gradient shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold gradient-text">Top Products</h2>
            <Link 
              to="/admin/products"
              className="text-maroon-700 hover:text-maroon-800 text-sm font-medium flex items-center"
            >
              View all
              <ArrowUpRight size={16} className="ml-1" />
            </Link>
          </div>
          
          <div className="space-y-3">
            {topProducts.map((product, index) => (
              <div key={product.id} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                <div className="w-8 h-8 gradient-bg rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">#{index + 1}</span>
                </div>
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-12 h-12 object-cover rounded-lg shadow-sm"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate mb-1">
                    {product.name}
                  </p>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <span className="text-xs text-yellow-500">⭐</span>
                      <span className="text-xs text-gray-600">{product.ratings}</span>
                    </div>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-600">{product.stock} in stock</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold gradient-text">
                    ₹{product.price.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Stock Alerts */}
        <div className="card-gradient shadow-md p-6">
          <h2 className="text-xl font-semibold gradient-text mb-4">Stock Alerts</h2>
          
          {lowStockProducts === 0 && outOfStockProducts === 0 ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 gradient-bg-light rounded-full flex items-center justify-center mx-auto mb-3">
                <Package className="text-maroon-700" size={24} />
              </div>
              <p className="text-gray-600 font-medium">All products are well stocked!</p>
              <p className="text-gray-500 text-sm mt-1">No alerts at this time</p>
            </div>
          ) : (
            <div className="space-y-3">
              {lowStockProducts > 0 && (
                <div className="flex items-center justify-between p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg shadow-sm">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Package className="text-yellow-600" size={16} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-yellow-800">Low Stock Alert</p>
                      <p className="text-xs text-yellow-600">{lowStockProducts} products below 5 units</p>
                    </div>
                  </div>
                  <Link 
                    to="/admin/products?filter=low-stock"
                    className="p-2 text-yellow-700 hover:text-yellow-800 hover:bg-yellow-100 rounded-full transition-colors duration-200"
                  >
                    <Eye size={16} />
                  </Link>
                </div>
              )}
              
              {outOfStockProducts > 0 && (
                <div className="flex items-center justify-between p-4 bg-red-50 border-l-4 border-red-400 rounded-lg shadow-sm">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                      <Package className="text-red-600" size={16} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-red-800">Out of Stock</p>
                      <p className="text-xs text-red-600">{outOfStockProducts} products out of stock</p>
                    </div>
                  </div>
                  <Link 
                    to="/admin/products?filter=out-of-stock"
                    className="p-2 text-red-700 hover:text-red-800 hover:bg-red-100 rounded-full transition-colors duration-200"
                  >
                    <Eye size={16} />
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Order Status */}
        <div className="card-gradient shadow-md p-6">
          <h2 className="text-xl font-semibold gradient-text mb-4">Order Status Overview</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">Processing</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-32 bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-yellow-500 h-3 rounded-full transition-all duration-300" 
                    style={{ width: `${(pendingOrders / totalOrders) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-bold text-gray-900 w-8 text-right">{pendingOrders}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">Delivered</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-32 bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-green-500 h-3 rounded-full transition-all duration-300" 
                    style={{ width: `${(deliveredOrders / totalOrders) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-bold text-gray-900 w-8 text-right">{deliveredOrders}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">Shipped</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-32 bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-blue-500 h-3 rounded-full transition-all duration-300" 
                    style={{ width: `${(mockOrders.filter(o => o.status === 'Shipped').length / totalOrders) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-bold text-gray-900 w-8 text-right">{mockOrders.filter(o => o.status === 'Shipped').length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
