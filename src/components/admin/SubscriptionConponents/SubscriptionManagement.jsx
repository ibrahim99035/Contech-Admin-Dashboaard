import React, { useState, useEffect } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  Save,
  X,
  DollarSign,
  Users,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Package
} from 'lucide-react';

const SubscriptionManagement = () => {
  const [activeTab, setActiveTab] = useState('list');
  const [subscriptions, setSubscriptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [editingPlan, setEditingPlan] = useState(null);

  const [formData, setFormData] = useState({
    planName: '',
    description: '',
    limits: {
      apartments: { owned: 0, memberships: 0 },
      rooms: { perApartment: 0 },
      devices: { perRoom: 0 },
      tasks: { perDevice: 0, totalPerUser: 0 }
    }
  });

  // Fetch subscription limits
  const fetchSubscriptions = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/admin/dashboard/subscription-limits/get-limits', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });
      const data = await response.json();
      if (data.success) {
        setSubscriptions(data.data);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to fetch subscription plans');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubscriptions();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLimitChange = (category, field, value) => {
    setFormData(prev => ({
      ...prev,
      limits: {
        ...prev.limits,
        [category]: {
          ...prev.limits[category],
          [field]: parseInt(value) || 0
        }
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch('/admin/dashboard/subscription-limits/upsert-limits', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
      
      if (data.success) {
        setSuccess(editingPlan ? 'Plan updated successfully!' : 'Plan created successfully!');
        fetchSubscriptions();
        resetForm();
        setActiveTab('list');
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to save subscription plan');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (plan) => {
    setEditingPlan(plan._id);
    setFormData({
      planName: plan.planName,
      description: plan.description || '',
      limits: plan.limits
    });
    setActiveTab('create');
  };

  const handleDelete = async (planName) => {
    if (!confirm(`Are you sure you want to delete the ${planName} plan?`)) return;

    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(`/admin/dashboard/subscription-limits/delete-limits/${planName}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      const data = await response.json();
      
      if (data.success) {
        setSuccess('Plan deleted successfully!');
        fetchSubscriptions();
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to delete subscription plan');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      planName: '',
      description: '',
      limits: {
        apartments: { owned: 0, memberships: 0 },
        rooms: { perApartment: 0 },
        devices: { perRoom: 0 },
        tasks: { perDevice: 0, totalPerUser: 0 }
      }
    });
    setEditingPlan(null);
  };

  const TabButton = ({ label, isActive, onClick }) => (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
        isActive
          ? 'bg-blue-100 text-blue-700 border-b-2 border-blue-700 dark:bg-blue-900 dark:text-blue-300'
          : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
      }`}
    >
      {label}
    </button>
  );

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className={`bg-gradient-to-br ${color} p-4 rounded-lg`}>
      <div className="flex items-center justify-between mb-2">
        <Icon className="w-5 h-5 opacity-80" />
        <span className="text-2xl font-bold">{value}</span>
      </div>
      <p className="text-sm opacity-90">{label}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Alert Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg flex items-center space-x-2 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300">
          <AlertCircle className="w-5 h-5" />
          <span>{error}</span>
          <button onClick={() => setError(null)} className="ml-auto">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {success && (
        <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg flex items-center space-x-2 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300">
          <CheckCircle className="w-5 h-5" />
          <span>{success}</span>
          <button onClick={() => setSuccess(null)} className="ml-auto">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-gray-200 bg-gray-50 px-6 py-3 rounded-t-lg dark:border-gray-800 dark:bg-gray-800">
        <TabButton 
          label="All Plans" 
          isActive={activeTab === 'list'} 
          onClick={() => { setActiveTab('list'); resetForm(); }} 
        />
        <TabButton 
          label={editingPlan ? "Edit Plan" : "Create Plan"}
          isActive={activeTab === 'create'} 
          onClick={() => setActiveTab('create')} 
        />
        <TabButton 
          label="Analytics" 
          isActive={activeTab === 'analytics'} 
          onClick={() => setActiveTab('analytics')} 
        />
      </div>

      {/* Content */}
      <div className="bg-white p-6 rounded-b-lg shadow-sm border border-gray-100 dark:bg-gray-900 dark:border-gray-800">
        {loading && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-t-transparent"></div>
            <p className="mt-2 text-gray-600 dark:text-gray-400">Loading...</p>
          </div>
        )}

        {/* List View */}
        {activeTab === 'list' && !loading && (
          <div className="space-y-4">
            {subscriptions.length === 0 ? (
              <div className="text-center py-12">
                <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 dark:text-gray-400">No subscription plans found</p>
                <button
                  onClick={() => setActiveTab('create')}
                  className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  Create First Plan
                </button>
              </div>
            ) : (
              subscriptions.map((plan) => (
                <div key={plan._id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow dark:border-gray-700">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 capitalize">
                          {plan.planName}
                        </h3>
                        <span className="px-3 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full dark:bg-green-900 dark:text-green-100">
                          Active
                        </span>
                      </div>
                      {plan.description && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">{plan.description}</p>
                      )}
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(plan)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors dark:text-blue-400 dark:hover:bg-blue-900/20"
                      >
                        <Edit2 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(plan.planName)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors dark:text-red-400 dark:hover:bg-red-900/20"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-gray-50 p-3 rounded-lg dark:bg-gray-800">
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Apartments</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {plan.limits.apartments.owned} owned
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {plan.limits.apartments.memberships} memberships
                      </p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg dark:bg-gray-800">
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Rooms</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {plan.limits.rooms.perApartment}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">per apartment</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg dark:bg-gray-800">
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Devices</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {plan.limits.devices.perRoom}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">per room</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-lg dark:bg-gray-800">
                      <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">Tasks</p>
                      <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {plan.limits.tasks.totalPerUser}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">total per user</p>
                    </div>
                  </div>

                  <div className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                    Last updated: {new Date(plan.lastUpdated).toLocaleDateString()}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Create/Edit Form */}
        {activeTab === 'create' && !loading && (
          <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2 dark:text-gray-100">
                Plan Name *
              </label>
              <select
                name="planName"
                value={formData.planName}
                onChange={handleInputChange}
                required
                disabled={editingPlan}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700 disabled:opacity-50"
              >
                <option value="">Select plan type</option>
                <option value="free">Free</option>
                <option value="gold">Gold</option>
                <option value="platinum">Platinum</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-900 mb-2 dark:text-gray-100">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="3"
                placeholder="Brief description of this plan..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700"
              />
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Limits Configuration</h3>
              
              {/* Apartments */}
              <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800">
                <h4 className="font-medium text-gray-900 mb-3 dark:text-gray-100">Apartments</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1 dark:text-gray-300">Owned</label>
                    <input
                      type="number"
                      min="0"
                      value={formData.limits.apartments.owned}
                      onChange={(e) => handleLimitChange('apartments', 'owned', e.target.value)}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1 dark:text-gray-300">Memberships</label>
                    <input
                      type="number"
                      min="0"
                      value={formData.limits.apartments.memberships}
                      onChange={(e) => handleLimitChange('apartments', 'memberships', e.target.value)}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
                    />
                  </div>
                </div>
              </div>

              {/* Rooms */}
              <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800">
                <h4 className="font-medium text-gray-900 mb-3 dark:text-gray-100">Rooms</h4>
                <div>
                  <label className="block text-sm text-gray-700 mb-1 dark:text-gray-300">Per Apartment</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.limits.rooms.perApartment}
                    onChange={(e) => handleLimitChange('rooms', 'perApartment', e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
                  />
                </div>
              </div>

              {/* Devices */}
              <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800">
                <h4 className="font-medium text-gray-900 mb-3 dark:text-gray-100">Devices</h4>
                <div>
                  <label className="block text-sm text-gray-700 mb-1 dark:text-gray-300">Per Room</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.limits.devices.perRoom}
                    onChange={(e) => handleLimitChange('devices', 'perRoom', e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
                  />
                </div>
              </div>

              {/* Tasks */}
              <div className="bg-gray-50 p-4 rounded-lg dark:bg-gray-800">
                <h4 className="font-medium text-gray-900 mb-3 dark:text-gray-100">Tasks</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-1 dark:text-gray-300">Per Device</label>
                    <input
                      type="number"
                      min="0"
                      value={formData.limits.tasks.perDevice}
                      onChange={(e) => handleLimitChange('tasks', 'perDevice', e.target.value)}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-700 mb-1 dark:text-gray-300">Total Per User</label>
                    <input
                      type="number"
                      min="0"
                      value={formData.limits.tasks.totalPerUser}
                      onChange={(e) => handleLimitChange('tasks', 'totalPerUser', e.target.value)}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg dark:bg-gray-700 dark:text-gray-100 dark:border-gray-600"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                type="submit"
                disabled={loading}
                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{editingPlan ? 'Update Plan' : 'Create Plan'}</span>
              </button>
              <button
                type="button"
                onClick={() => { resetForm(); setActiveTab('list'); }}
                className="flex items-center space-x-2 border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 transition-colors dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                <X className="w-4 h-4" />
                <span>Cancel</span>
              </button>
            </div>
          </form>
        )}

        {/* Analytics View */}
        {activeTab === 'analytics' && !loading && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <StatCard
                icon={Package}
                label="Active Plans"
                value={subscriptions.length}
                color="from-blue-500 to-blue-600 text-white"
              />
              <StatCard
                icon={Users}
                label="Total Limits Set"
                value={subscriptions.reduce((acc, plan) => 
                  acc + plan.limits.apartments.owned + plan.limits.rooms.perApartment, 0
                )}
                color="from-green-500 to-green-600 text-white"
              />
              <StatCard
                icon={TrendingUp}
                label="Last Updated"
                value={subscriptions.length > 0 
                  ? new Date(Math.max(...subscriptions.map(p => new Date(p.lastUpdated)))).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                  : 'N/A'
                }
                color="from-purple-500 to-purple-600 text-white"
              />
            </div>

            <div className="bg-gray-50 p-6 rounded-lg dark:bg-gray-800">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 dark:text-gray-100">Plan Comparison</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-900 dark:text-gray-100">Plan</th>
                      <th className="text-center py-3 px-4 text-sm font-medium text-gray-900 dark:text-gray-100">Apartments</th>
                      <th className="text-center py-3 px-4 text-sm font-medium text-gray-900 dark:text-gray-100">Rooms</th>
                      <th className="text-center py-3 px-4 text-sm font-medium text-gray-900 dark:text-gray-100">Devices</th>
                      <th className="text-center py-3 px-4 text-sm font-medium text-gray-900 dark:text-gray-100">Tasks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscriptions.map((plan) => (
                      <tr key={plan._id} className="border-b border-gray-100 dark:border-gray-700">
                        <td className="py-3 px-4 font-medium text-gray-900 dark:text-gray-100 capitalize">{plan.planName}</td>
                        <td className="py-3 px-4 text-center text-gray-700 dark:text-gray-300">{plan.limits.apartments.owned}</td>
                        <td className="py-3 px-4 text-center text-gray-700 dark:text-gray-300">{plan.limits.rooms.perApartment}</td>
                        <td className="py-3 px-4 text-center text-gray-700 dark:text-gray-300">{plan.limits.devices.perRoom}</td>
                        <td className="py-3 px-4 text-center text-gray-700 dark:text-gray-300">{plan.limits.tasks.totalPerUser}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SubscriptionManagement;