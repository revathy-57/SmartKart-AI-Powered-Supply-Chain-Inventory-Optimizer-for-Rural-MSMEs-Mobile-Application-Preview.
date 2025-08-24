import React, { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Package, TrendingUp, AlertTriangle, Truck, DollarSign, Users, ShoppingCart, Bell, Settings, Home, BarChart3, Calendar, Plus, Minus, RefreshCw, MapPin, Wifi, WifiOff, Phone, MessageCircle } from 'lucide-react';

const SmartKart = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isOnline, setIsOnline] = useState(true);
  const [notifications, setNotifications] = useState(3);
  const [inventory, setInventory] = useState([
    { id: 1, name: 'Rice (50kg)', current: 45, optimal: 60, reorderPoint: 20, category: 'Grains', supplier: 'Local Farmers Co-op', price: 2500, lastUpdated: '2 hours ago' },
    { id: 2, name: 'Wheat Flour (25kg)', current: 12, optimal: 30, reorderPoint: 15, category: 'Grains', supplier: 'Regional Mill', price: 1200, lastUpdated: '1 hour ago' },
    { id: 3, name: 'Sugar (10kg)', current: 8, optimal: 20, reorderPoint: 10, category: 'Sweeteners', supplier: 'Sugar Mill Ltd', price: 600, lastUpdated: '3 hours ago' },
    { id: 4, name: 'Cooking Oil (5L)', current: 25, optimal: 40, reorderPoint: 15, category: 'Oils', supplier: 'Oil Distributors', price: 450, lastUpdated: '30 mins ago' },
    { id: 5, name: 'Onions (50kg)', current: 5, optimal: 25, reorderPoint: 12, category: 'Vegetables', supplier: 'Vegetable Market', price: 800, lastUpdated: '45 mins ago' }
  ]);

  const [demandForecast] = useState([
    { month: 'Jan', rice: 40, wheat: 25, sugar: 15, oil: 35 },
    { month: 'Feb', rice: 45, wheat: 28, sugar: 18, oil: 38 },
    { month: 'Mar', rice: 50, wheat: 32, sugar: 20, oil: 42 },
    { month: 'Apr', rice: 48, wheat: 30, sugar: 22, oil: 40 },
    { month: 'May', rice: 52, wheat: 35, sugar: 25, oil: 45 },
    { month: 'Jun', rice: 55, wheat: 38, sugar: 28, oil: 48 }
  ]);

  const [supplierPerformance] = useState([
    { name: 'Local Farmers Co-op', reliability: 95, cost: 85, quality: 92, deliveryTime: 2 },
    { name: 'Regional Mill', reliability: 88, cost: 78, quality: 90, deliveryTime: 3 },
    { name: 'Sugar Mill Ltd', reliability: 92, cost: 82, quality: 88, deliveryTime: 2.5 },
    { name: 'Oil Distributors', reliability: 85, cost: 75, quality: 85, deliveryTime: 4 },
    { name: 'Vegetable Market', reliability: 70, cost: 90, quality: 80, deliveryTime: 1 }
  ]);

  const [recentOrders] = useState([
    { id: 'ORD001', item: 'Rice (50kg)', quantity: 15, status: 'Delivered', date: '2024-08-22', supplier: 'Local Farmers Co-op' },
    { id: 'ORD002', item: 'Wheat Flour (25kg)', quantity: 18, status: 'In Transit', date: '2024-08-23', supplier: 'Regional Mill' },
    { id: 'ORD003', item: 'Cooking Oil (5L)', quantity: 15, status: 'Processing', date: '2024-08-24', supplier: 'Oil Distributors' }
  ]);

  const updateInventory = (id, change) => {
    setInventory(prev => prev.map(item => 
      item.id === id ? { ...item, current: Math.max(0, item.current + change) } : item
    ));
  };

  const getStockStatus = (current, reorderPoint, optimal) => {
    if (current <= reorderPoint) return { status: 'Critical', color: 'text-red-600', bg: 'bg-red-100' };
    if (current < optimal * 0.7) return { status: 'Low', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { status: 'Good', color: 'text-green-600', bg: 'bg-green-100' };
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  const categoryData = inventory.reduce((acc, item) => {
    const category = item.category;
    if (!acc[category]) acc[category] = 0;
    acc[category] += item.current * item.price;
    return acc;
  }, {});

  const pieData = Object.entries(categoryData).map(([name, value]) => ({ name, value }));

  const renderDashboard = () => (
    <div className="p-6 space-y-6">
      {/* Key Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Inventory Value</p>
              <p className="text-2xl font-bold text-gray-900">₹{inventory.reduce((sum, item) => sum + (item.current * item.price), 0).toLocaleString()}</p>
            </div>
            <DollarSign className="h-8 w-8 text-blue-500" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Items in Stock</p>
              <p className="text-2xl font-bold text-gray-900">{inventory.reduce((sum, item) => sum + item.current, 0)}</p>
            </div>
            <Package className="h-8 w-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Low Stock Alerts</p>
              <p className="text-2xl font-bold text-gray-900">{inventory.filter(item => item.current <= item.reorderPoint).length}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-500" />
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Suppliers</p>
              <p className="text-2xl font-bold text-gray-900">{supplierPerformance.length}</p>
            </div>
            <Truck className="h-8 w-8 text-purple-500" />
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <TrendingUp className="mr-2 h-5 w-5" />
            Demand Forecast (AI Prediction)
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={demandForecast}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="rice" stroke="#8884d8" strokeWidth={2} />
              <Line type="monotone" dataKey="wheat" stroke="#82ca9d" strokeWidth={2} />
              <Line type="monotone" dataKey="sugar" stroke="#ffc658" strokeWidth={2} />
              <Line type="monotone" dataKey="oil" stroke="#ff7300" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4">Inventory by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4">Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Order ID</th>
                <th className="text-left py-2">Item</th>
                <th className="text-left py-2">Quantity</th>
                <th className="text-left py-2">Status</th>
                <th className="text-left py-2">Supplier</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b">
                  <td className="py-2">{order.id}</td>
                  <td className="py-2">{order.item}</td>
                  <td className="py-2">{order.quantity}</td>
                  <td className="py-2">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'In Transit' ? 'bg-blue-100 text-blue-800' :
                      'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-2">{order.supplier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderInventory = () => (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Inventory Management</h2>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700">
          <RefreshCw className="mr-2 h-4 w-4" />
          Sync Inventory
        </button>
      </div>
      
      <div className="grid gap-4">
        {inventory.map((item) => {
          const stockStatus = getStockStatus(item.current, item.reorderPoint, item.optimal);
          return (
            <div key={item.id} className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-gray-600">Supplier: {item.supplier}</p>
                  <p className="text-gray-600">Price: ₹{item.price}</p>
                  <p className="text-sm text-gray-500">Last updated: {item.lastUpdated}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${stockStatus.bg} ${stockStatus.color}`}>
                  {stockStatus.status}
                </span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">{item.current}</p>
                  <p className="text-sm text-gray-600">Current Stock</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{item.optimal}</p>
                  <p className="text-sm text-gray-600">Optimal Level</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-red-600">{item.reorderPoint}</p>
                  <p className="text-sm text-gray-600">Reorder Point</p>
                </div>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                <div 
                  className={`h-3 rounded-full ${
                    item.current <= item.reorderPoint ? 'bg-red-500' :
                    item.current < item.optimal * 0.7 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${Math.min((item.current / item.optimal) * 100, 100)}%` }}
                ></div>
              </div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2">
                  <button 
                    onClick={() => updateInventory(item.id, -1)}
                    className="bg-red-100 text-red-600 p-2 rounded-lg hover:bg-red-200"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => updateInventory(item.id, 1)}
                    className="bg-green-100 text-green-600 p-2 rounded-lg hover:bg-green-200"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                
                {item.current <= item.reorderPoint && (
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    Auto-Reorder
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderSuppliers = () => (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Supplier Performance</h2>
      
      <div className="grid gap-6">
        {supplierPerformance.map((supplier, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold">{supplier.name}</h3>
                <p className="text-gray-600">Average Delivery: {supplier.deliveryTime} days</p>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-gray-500" />
                <MessageCircle className="h-4 w-4 text-gray-500" />
                <MapPin className="h-4 w-4 text-gray-500" />
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">Reliability</span>
                  <span className="text-sm font-medium">{supplier.reliability}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full" 
                    style={{ width: `${supplier.reliability}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">Cost Efficiency</span>
                  <span className="text-sm font-medium">{supplier.cost}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full" 
                    style={{ width: `${supplier.cost}%` }}
                  ></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-gray-600">Quality Score</span>
                  <span className="text-sm font-medium">{supplier.quality}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-purple-500 h-2 rounded-full" 
                    style={{ width: `${supplier.quality}%` }}
                  ></div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex justify-end">
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Contact Supplier
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return renderDashboard();
      case 'inventory': return renderInventory();
      case 'suppliers': return renderSuppliers();
      case 'analytics':
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-6">Analytics & Reports</h2>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-semibold mb-4">Supplier Performance Comparison</h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={supplierPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="reliability" fill="#8884d8" name="Reliability %" />
                  <Bar dataKey="cost" fill="#82ca9d" name="Cost Efficiency %" />
                  <Bar dataKey="quality" fill="#ffc658" name="Quality Score %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        );
      default: return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <ShoppingCart className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">SmartKart</h1>
              <span className="text-sm text-gray-500">AI-Powered Supply Chain Optimizer</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                {isOnline ? (
                  <Wifi className="h-5 w-5 text-green-500" />
                ) : (
                  <WifiOff className="h-5 w-5 text-red-500" />
                )}
                <span className={`text-sm ${isOnline ? 'text-green-600' : 'text-red-600'}`}>
                  {isOnline ? 'Online' : 'Offline'}
                </span>
              </div>
              
              <div className="relative">
                <Bell className="h-6 w-6 text-gray-600" />
                {notifications > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </div>
              
              <div className="bg-gray-200 rounded-full p-2">
                <Users className="h-6 w-6 text-gray-600" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white shadow-sm min-h-screen">
          <nav className="p-4">
            <ul className="space-y-2">
              {[
                { id: 'dashboard', label: 'Dashboard', icon: Home },
                { id: 'inventory', label: 'Inventory', icon: Package },
                { id: 'suppliers', label: 'Suppliers', icon: Truck },
                { id: 'analytics', label: 'Analytics', icon: BarChart3 },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                        activeTab === item.id
                          ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                          : 'text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default SmartKart;