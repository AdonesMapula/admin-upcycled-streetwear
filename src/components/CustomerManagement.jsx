import { useState, useEffect } from 'react';
import { 
  Users, 
  Search, 
  Filter,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  Calendar,
  Star,
  Eye,
  Edit,
  X,
  Send,
  Package
} from 'lucide-react';

const CustomerManagement = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showOrdersModal, setShowOrdersModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [emailData, setEmailData] = useState({ subject: '', message: '' });

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      // Mock customer data for demo purposes
      const mockCustomers = [
        {
          id: '1',
          name: 'John Doe',
          email: 'john.doe@email.com',
          phone: '+63 912 345 6789',
          address: 'Manila, Philippines',
          totalOrders: 5,
          totalSpent: 8500,
          lastOrder: '2024-01-15',
          status: 'active',
          preferences: ['Jackets', 'T-Shirts'],
          joinDate: '2023-06-15'
        },
        {
          id: '2',
          name: 'Jane Smith',
          email: 'jane.smith@email.com',
          phone: '+63 923 456 7890',
          address: 'Quezon City, Philippines',
          totalOrders: 3,
          totalSpent: 3200,
          lastOrder: '2024-01-14',
          status: 'active',
          preferences: ['Hoodies', 'Sweaters'],
          joinDate: '2023-08-20'
        },
        {
          id: '3',
          name: 'Mike Johnson',
          email: 'mike.johnson@email.com',
          phone: '+63 934 567 8901',
          address: 'Cebu City, Philippines',
          totalOrders: 2,
          totalSpent: 1800,
          lastOrder: '2024-01-13',
          status: 'inactive',
          preferences: ['Pants', 'Accessories'],
          joinDate: '2023-09-10'
        },
        {
          id: '4',
          name: 'Sarah Wilson',
          email: 'sarah.wilson@email.com',
          phone: '+63 945 678 9012',
          address: 'Davao City, Philippines',
          totalOrders: 7,
          totalSpent: 12500,
          lastOrder: '2024-01-12',
          status: 'active',
          preferences: ['Jackets', 'Hoodies', 'T-Shirts'],
          joinDate: '2023-05-05'
        },
        {
          id: '5',
          name: 'David Brown',
          email: 'david.brown@email.com',
          phone: '+63 956 789 0123',
          address: 'Baguio City, Philippines',
          totalOrders: 1,
          totalSpent: 1800,
          lastOrder: '2024-01-11',
          status: 'new',
          preferences: ['Sweaters'],
          joinDate: '2024-01-11'
        }
      ];
      setCustomers(mockCustomers);
    } catch (error) {
      console.error('Error fetching customers:', error);
    } finally {
      setLoading(false);
    }
  };

  // Mock order data for customers
  const getCustomerOrders = (customerId) => {
    const mockOrders = {
      '1': [
        { id: '1', product: 'Vintage Denim Jacket', price: 2500, status: 'mine', date: '2024-01-15' },
        { id: '2', product: 'Upcycled T-Shirt', price: 800, status: 'grab', date: '2024-01-10' },
        { id: '3', product: 'Recycled Hoodie', price: 1200, status: 'steal', date: '2024-01-05' },
        { id: '4', product: 'Vintage Sweater', price: 1500, status: 'mine', date: '2023-12-20' },
        { id: '5', product: 'Upcycled Jeans', price: 2500, status: 'grab', date: '2023-12-15' }
      ],
      '2': [
        { id: '6', product: 'Vintage Hoodie', price: 1800, status: 'mine', date: '2024-01-14' },
        { id: '7', product: 'Recycled Sweater', price: 900, status: 'grab', date: '2024-01-08' },
        { id: '8', product: 'Upcycled T-Shirt', price: 500, status: 'steal', date: '2024-01-02' }
      ],
      '3': [
        { id: '9', product: 'Vintage Pants', price: 1200, status: 'mine', date: '2024-01-13' },
        { id: '10', product: 'Recycled Accessories', price: 600, status: 'grab', date: '2024-01-07' }
      ],
      '4': [
        { id: '11', product: 'Vintage Jacket', price: 2800, status: 'mine', date: '2024-01-12' },
        { id: '12', product: 'Upcycled Hoodie', price: 1600, status: 'grab', date: '2024-01-09' },
        { id: '13', product: 'Recycled T-Shirt', price: 700, status: 'steal', date: '2024-01-06' },
        { id: '14', product: 'Vintage Sweater', price: 1400, status: 'mine', date: '2024-01-03' },
        { id: '15', product: 'Upcycled Jacket', price: 2200, status: 'grab', date: '2023-12-28' },
        { id: '16', product: 'Recycled Hoodie', price: 1300, status: 'steal', date: '2023-12-25' },
        { id: '17', product: 'Vintage T-Shirt', price: 600, status: 'mine', date: '2023-12-20' }
      ],
      '5': [
        { id: '18', product: 'Vintage Sweater', price: 1800, status: 'mine', date: '2024-01-11' }
      ]
    };
    return mockOrders[customerId] || [];
  };

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || customer.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const formatPrice = (price) => {
    return `₱${price.toLocaleString()}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
        return 'bg-gray-100 text-gray-800';
      case 'new':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getOrderStatusColor = (status) => {
    switch (status) {
      case 'mine':
        return 'bg-blue-100 text-blue-800';
      case 'grab':
        return 'bg-yellow-100 text-yellow-800';
      case 'steal':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCustomerValue = (totalSpent) => {
    if (totalSpent >= 10000) return { level: 'VIP', color: 'text-purple-600' };
    if (totalSpent >= 5000) return { level: 'Regular', color: 'text-green-600' };
    if (totalSpent >= 2000) return { level: 'Casual', color: 'text-blue-600' };
    return { level: 'New', color: 'text-gray-600' };
  };

  const handleViewCustomer = (customer) => {
    setSelectedCustomer(customer);
    setShowCustomerModal(true);
  };

  const handleViewOrders = (customer) => {
    setSelectedCustomer(customer);
    setShowOrdersModal(true);
  };

  const handleEditProfile = (customer) => {
    setEditingCustomer({ ...customer });
    setShowEditModal(true);
  };

  const handleSendEmail = (customer) => {
    setSelectedCustomer(customer);
    setEmailData({ subject: '', message: '' });
    setShowEmailModal(true);
  };

  const handleSaveEdit = () => {
    if (editingCustomer) {
      setCustomers(prev => prev.map(c => 
        c.id === editingCustomer.id ? editingCustomer : c
      ));
      setShowEditModal(false);
      setEditingCustomer(null);
      alert('Customer profile updated successfully!');
    }
  };

  const handleSendEmailSubmit = () => {
    if (emailData.subject && emailData.message) {
      setShowEmailModal(false);
      setEmailData({ subject: '', message: '' });
      alert(`Email sent to ${selectedCustomer.email} successfully!`);
    } else {
      alert('Please fill in both subject and message.');
    }
  };

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-64 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary mb-2">Customer Management</h1>
        <p className="text-gray-600">Manage your customer profiles and track their activity</p>
      </div>

      {/* Search and Filter */}
      <div className="card mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search customers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input-field md:w-48"
          >
            <option value="all">All Customers</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="new">New</option>
          </select>
        </div>
      </div>

      {/* Customer Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Customers</p>
              <p className="text-2xl font-bold text-secondary">{customers.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <Users className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Customers</p>
              <p className="text-2xl font-bold text-secondary">
                {customers.filter(c => c.status === 'active').length}
              </p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">New This Month</p>
              <p className="text-2xl font-bold text-secondary">
                {customers.filter(c => c.status === 'new').length}
              </p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <Calendar className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
              <p className="text-2xl font-bold text-secondary">
                {formatPrice(Math.round(customers.reduce((sum, c) => sum + c.totalSpent, 0) / customers.length))}
              </p>
            </div>
            <div className="bg-orange-100 p-3 rounded-full">
              <ShoppingBag className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Customers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCustomers.map((customer) => {
          const customerValue = getCustomerValue(customer.totalSpent);
          return (
            <div key={customer.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary-light rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold text-lg">
                      {customer.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-secondary">{customer.name}</h3>
                    <p className="text-sm text-gray-600">{customer.email}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(customer.status)}`}>
                  {customer.status.toUpperCase()}
                </span>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Phone className="h-4 w-4" />
                  <span>{customer.phone}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{customer.address}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Total Orders:</span>
                  <span className="font-medium">{customer.totalOrders}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Total Spent:</span>
                  <span className="font-medium text-primary">{formatPrice(customer.totalSpent)}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Customer Level:</span>
                  <span className={`font-medium ${customerValue.color}`}>{customerValue.level}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Last Order:</span>
                  <span className="font-medium">{customer.lastOrder}</span>
                </div>
                
                <div className="pt-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Preferences:</span>
                    <div className="flex space-x-1">
                      {customer.preferences.slice(0, 2).map((pref, index) => (
                        <span key={index} className="px-2 py-1 bg-primary-light text-primary text-xs rounded">
                          {pref}
                        </span>
                      ))}
                      {customer.preferences.length > 2 && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                          +{customer.preferences.length - 2}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => handleViewCustomer(customer)}
                  className="w-full btn-secondary flex items-center justify-center space-x-2 mt-4"
                >
                  <Eye className="h-4 w-4" />
                  <span>View Details</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Customer Detail Modal */}
      {showCustomerModal && selectedCustomer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-secondary">Customer Details</h2>
                <button
                  onClick={() => setShowCustomerModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Customer Info */}
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center">
                    <span className="text-primary font-semibold text-xl">
                      {selectedCustomer.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-secondary">{selectedCustomer.name}</h3>
                    <p className="text-gray-600">{selectedCustomer.email}</p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedCustomer.status)}`}>
                      {selectedCustomer.status.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                {/* Contact Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                    <p className="text-secondary">{selectedCustomer.phone}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                    <p className="text-secondary">{selectedCustomer.address}</p>
                  </div>
                </div>
                
                {/* Order History */}
                <div>
                  <h4 className="text-lg font-semibold text-secondary mb-3">Order History</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Total Orders</p>
                      <p className="text-2xl font-bold text-secondary">{selectedCustomer.totalOrders}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Total Spent</p>
                      <p className="text-2xl font-bold text-primary">{formatPrice(selectedCustomer.totalSpent)}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600">Last Order</p>
                      <p className="text-2xl font-bold text-secondary">{selectedCustomer.lastOrder}</p>
                    </div>
                  </div>
                </div>
                
                {/* Preferences */}
                <div>
                  <h4 className="text-lg font-semibold text-secondary mb-3">Preferences</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCustomer.preferences.map((pref, index) => (
                      <span key={index} className="px-3 py-1 bg-primary-light text-primary rounded-full text-sm">
                        {pref}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex space-x-3 pt-4">
                  <button 
                    onClick={() => handleSendEmail(selectedCustomer)}
                    className="flex-1 btn-primary flex items-center justify-center space-x-2"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Email</span>
                  </button>
                  <button 
                    onClick={() => handleViewOrders(selectedCustomer)}
                    className="flex-1 btn-secondary flex items-center justify-center space-x-2"
                  >
                    <Package className="h-4 w-4" />
                    <span>View Orders</span>
                  </button>
                  <button 
                    onClick={() => handleEditProfile(selectedCustomer)}
                    className="flex-1 btn-secondary flex items-center justify-center space-x-2"
                  >
                    <Edit className="h-4 w-4" />
                    <span>Edit Profile</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Orders Modal */}
      {showOrdersModal && selectedCustomer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-secondary">
                  Order History - {selectedCustomer.name}
                </h2>
                <button
                  onClick={() => setShowOrdersModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <div className="space-y-4">
                {getCustomerOrders(selectedCustomer.id).map((order) => (
                  <div key={order.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-secondary">{order.product}</h4>
                        <p className="text-sm text-gray-600">Order #{order.id}</p>
                        <p className="text-sm text-gray-600">Date: {order.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-primary">{formatPrice(order.price)}</p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getOrderStatusColor(order.status)}`}>
                          {order.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      {showEditModal && editingCustomer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-secondary">Edit Customer Profile</h2>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={editingCustomer.name}
                    onChange={(e) => setEditingCustomer({...editingCustomer, name: e.target.value})}
                    className="input-field"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={editingCustomer.email}
                    onChange={(e) => setEditingCustomer({...editingCustomer, email: e.target.value})}
                    className="input-field"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="text"
                    value={editingCustomer.phone}
                    onChange={(e) => setEditingCustomer({...editingCustomer, phone: e.target.value})}
                    className="input-field"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                  <input
                    type="text"
                    value={editingCustomer.address}
                    onChange={(e) => setEditingCustomer({...editingCustomer, address: e.target.value})}
                    className="input-field"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={editingCustomer.status}
                    onChange={(e) => setEditingCustomer({...editingCustomer, status: e.target.value})}
                    className="input-field"
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="new">New</option>
                  </select>
                </div>
              </div>
              
              <div className="flex space-x-3 pt-6">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 btn-primary"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Send Email Modal */}
      {showEmailModal && selectedCustomer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-secondary">Send Email to {selectedCustomer.name}</h2>
                <button
                  onClick={() => setShowEmailModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">To</label>
                  <input
                    type="email"
                    value={selectedCustomer.email}
                    disabled
                    className="input-field bg-gray-50"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                  <input
                    type="text"
                    value={emailData.subject}
                    onChange={(e) => setEmailData({...emailData, subject: e.target.value})}
                    className="input-field"
                    placeholder="Enter email subject..."
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                  <textarea
                    value={emailData.message}
                    onChange={(e) => setEmailData({...emailData, message: e.target.value})}
                    className="input-field h-32 resize-none"
                    placeholder="Enter your message..."
                  />
                </div>
              </div>
              
              <div className="flex space-x-3 pt-6">
                <button
                  onClick={() => setShowEmailModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendEmailSubmit}
                  className="flex-1 btn-primary flex items-center justify-center space-x-2"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Email</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerManagement;
