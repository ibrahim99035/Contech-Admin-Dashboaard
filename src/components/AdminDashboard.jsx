import React, { useState } from 'react';
import { 
  Home, 
  Users, 
  Building, 
  DoorOpen, 
  Lightbulb, 
  CheckSquare, 
  Settings, 
  TrendingUp, 
  AlertCircle,
  Activity,
  Calendar,
  Clock,
  Search,
  Filter,
  MoreVertical,
  ChevronRight,
  Eye,
  Edit,
  Trash2,
  Plus,
  RefreshCw,
  Download,
  BarChart3,
  PieChart,
  Shield,
  Wifi,
  WifiOff,
  Power,
  PowerOff,
  Bell,
  User,
  LogOut,
  Image,
  CreditCard,
  X
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeModal, setActiveModal] = useState(null);

  // Mock data for demonstration
  const stats = {
    totalUsers: 1247,
    totalApartments: 89,
    totalRooms: 456,
    totalDevices: 2134,
    activeTasks: 78,
    overdueTasks: 12,
    onlineDevices: 1987,
    offlineDevices: 147
  };

  const recentActivity = [
    { id: 1, type: 'user', action: 'New user registered', user: 'John Doe', time: '2 minutes ago' },
    { id: 2, type: 'device', action: 'Device went offline', device: 'Living Room Light', time: '5 minutes ago' },
    { id: 3, type: 'task', action: 'Task completed', task: 'Turn off bedroom lights', time: '10 minutes ago' },
    { id: 4, type: 'apartment', action: 'New apartment created', apartment: 'Sunset Complex', time: '15 minutes ago' },
  ];

  const settingsWindows = [
    { id: 'images', title: 'Image Management', icon: Image, description: 'Manage system images and media' },
    { id: 'subscriptions', title: 'Subscription Plans', icon: CreditCard, description: 'Manage subscription tiers and pricing' },
    { id: 'placeholder1', title: 'Feature One', icon: Settings, description: 'Placeholder for future feature' },
    { id: 'placeholder2', title: 'Feature Two', icon: Shield, description: 'Placeholder for future feature' },
  ];

  const sidebarItems = [
    { id: 'overview', icon: Home, label: 'Overview', active: true },
    { id: 'users', icon: Users, label: 'Users', count: stats.totalUsers },
    { id: 'apartments', icon: Building, label: 'Apartments', count: stats.totalApartments },
    { id: 'rooms', icon: DoorOpen, label: 'Rooms', count: stats.totalRooms },
    { id: 'devices', icon: Lightbulb, label: 'Devices', count: stats.totalDevices },
    { id: 'tasks', icon: CheckSquare, label: 'Tasks', count: stats.activeTasks },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  const StatCard = ({ title, value, change, icon: Icon, color = 'blue' }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <p className={`text-sm mt-1 ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change > 0 ? '+' : ''}{change}% from last month
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg bg-${color}-50`}>
          <Icon className={`w-6 h-6 text-${color}-600`} />
        </div>
      </div>
    </div>
  );

  const DeviceStatus = ({ name, status, type, room, lastActive }) => (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-100 hover:shadow-sm transition-shadow">
      <div className="flex items-center space-x-3">
        <div className={`p-2 rounded-lg ${status === 'online' ? 'bg-green-50' : 'bg-red-50'}`}>
          <Lightbulb className={`w-5 h-5 ${status === 'online' ? 'text-green-600' : 'text-red-600'}`} />
        </div>
        <div>
          <p className="font-medium text-gray-900">{name}</p>
          <p className="text-sm text-gray-500">{type} • {room}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
          status === 'online' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {status}
        </span>
        <button className="p-1 hover:bg-gray-100 rounded">
          <MoreVertical className="w-4 h-4 text-gray-400" />
        </button>
      </div>
    </div>
  );

  const TaskItem = ({ title, status, device, scheduledTime, type }) => (
    <div className="flex items-center justify-between p-4 bg-white rounded-lg border border-gray-100 hover:shadow-sm transition-shadow">
      <div className="flex items-center space-x-3">
        <div className={`p-2 rounded-lg ${
          status === 'completed' ? 'bg-green-50' : 
          status === 'pending' ? 'bg-yellow-50' : 'bg-red-50'
        }`}>
          <CheckSquare className={`w-5 h-5 ${
            status === 'completed' ? 'text-green-600' : 
            status === 'pending' ? 'text-yellow-600' : 'text-red-600'
          }`} />
        </div>
        <div>
          <p className="font-medium text-gray-900">{title}</p>
          <p className="text-sm text-gray-500">{device} • {type}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <span className="text-sm text-gray-500">{scheduledTime}</span>
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
          status === 'completed' ? 'bg-green-100 text-green-800' : 
          status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
        }`}>
          {status}
        </span>
      </div>
    </div>
  );

  const SettingsWindow = ({ id, title, icon: Icon, description, onClick }) => (
    <button
      onClick={onClick}
      className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-lg bg-blue-50 group-hover:bg-blue-100 transition-colors">
          <Icon className="w-6 h-6 text-blue-600" />
        </div>
        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 text-left">{title}</h3>
      <p className="text-sm text-gray-500 text-left mt-2">{description}</p>
    </button>
  );

  const Modal = ({ title, onClose }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="p-6">
          <p className="text-gray-600 text-center">
            This component will be managed in a different module.
          </p>
          <p className="text-sm text-gray-500 text-center mt-4">
            Feature ID: <span className="font-mono text-gray-700">{activeModal}</span>
          </p>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Total Users" value={stats.totalUsers} change={12} icon={Users} color="blue" />
              <StatCard title="Total Apartments" value={stats.totalApartments} change={8} icon={Building} color="green" />
              <StatCard title="Active Devices" value={stats.onlineDevices} change={-3} icon={Lightbulb} color="yellow" />
              <StatCard title="Active Tasks" value={stats.activeTasks} change={15} icon={CheckSquare} color="purple" />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Device Status Overview</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Online Devices</span>
                    <span className="text-sm font-medium text-green-600">{stats.onlineDevices}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: `${(stats.onlineDevices / stats.totalDevices) * 100}%` }}></div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Offline Devices</span>
                    <span className="text-sm font-medium text-red-600">{stats.offlineDevices}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-red-600 h-2 rounded-full" style={{ width: `${(stats.offlineDevices / stats.totalDevices) * 100}%` }}></div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Task Status</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Completed Today</span>
                    <span className="text-sm font-medium text-green-600">145</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Active Tasks</span>
                    <span className="text-sm font-medium text-blue-600">{stats.activeTasks}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Overdue Tasks</span>
                    <span className="text-sm font-medium text-red-600">{stats.overdueTasks}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
                <button className="text-sm text-blue-600 hover:text-blue-700">View all</button>
              </div>
              <div className="space-y-3">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg">
                    <Activity className="w-5 h-5 text-gray-400" />
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      
      case 'devices':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Device Management</h2>
                <p className="text-gray-600">Monitor and control all connected devices</p>
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Add Device</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <StatCard title="Total Devices" value={stats.totalDevices} icon={Lightbulb} color="blue" />
              <StatCard title="Online" value={stats.onlineDevices} icon={Wifi} color="green" />
              <StatCard title="Offline" value={stats.offlineDevices} icon={WifiOff} color="red" />
              <StatCard title="Automated" value="1,456" icon={Settings} color="purple" />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">All Devices</h3>
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search devices..."
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <Filter className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-3">
                <DeviceStatus name="Living Room Light" status="online" type="Smart Light" room="Living Room" />
                <DeviceStatus name="Bedroom Fan" status="offline" type="Smart Fan" room="Bedroom" />
                <DeviceStatus name="Kitchen Thermostat" status="online" type="Thermostat" room="Kitchen" />
                <DeviceStatus name="Garage Door" status="online" type="Smart Lock" room="Garage" />
                <DeviceStatus name="Bathroom Heater" status="offline" type="Smart Heater" room="Bathroom" />
              </div>
            </div>
          </div>
        );

      case 'tasks':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Task Management</h2>
                <p className="text-gray-600">Manage automation tasks and schedules</p>
              </div>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2">
                <Plus className="w-4 h-4" />
                <span>Create Task</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <StatCard title="Active Tasks" value={stats.activeTasks} icon={CheckSquare} color="blue" />
              <StatCard title="Completed Today" value="145" icon={Activity} color="green" />
              <StatCard title="Overdue" value={stats.overdueTasks} icon={AlertCircle} color="red" />
              <StatCard title="Scheduled" value="234" icon={Calendar} color="purple" />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Tasks</h3>
                  <div className="flex items-center space-x-2">
                    <button className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50">All</button>
                    <button className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50">Active</button>
                    <button className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50">Overdue</button>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-3">
                <TaskItem title="Turn off all lights" status="completed" device="Living Room Light" scheduledTime="2 hours ago" type="One-time" />
                <TaskItem title="Morning routine" status="pending" device="Multiple devices" scheduledTime="6:00 AM" type="Daily" />
                <TaskItem title="Lock all doors" status="overdue" device="Front Door Lock" scheduledTime="10:00 PM" type="Daily" />
                <TaskItem title="Adjust thermostat" status="completed" device="Main Thermostat" scheduledTime="1 hour ago" type="Scheduled" />
              </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
              <p className="text-gray-600 mt-1">Manage system configuration and preferences</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {settingsWindows.map((window) => (
                <SettingsWindow
                  key={window.id}
                  id={window.id}
                  title={window.title}
                  icon={window.icon}
                  description={window.description}
                  onClick={() => setActiveModal(window.id)}
                />
              ))}
            </div>
          </div>
        );
      
      default:
        return (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <Settings className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">Feature coming soon...</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarCollapsed ? 'w-16' : 'w-64'} bg-white shadow-lg border-r border-gray-200 transition-all duration-300 flex flex-col`}>
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Home className="w-5 h-5 text-white" />
            </div>
            {!sidebarCollapsed && (
              <div>
                <h1 className="text-xl font-bold text-gray-900">HomeAuto</h1>
                <p className="text-sm text-gray-500">Admin Panel</p>
              </div>
            )}
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                activeTab === item.id
                  ? 'bg-blue-50 text-blue-600 border-r-2 border-blue-600'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {!sidebarCollapsed && (
                <>
                  <span className="flex-1 text-left">{item.label}</span>
                  {item.count && (
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {item.count}
                    </span>
                  )}
                </>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-gray-600" />
            </div>
            {!sidebarCollapsed && (
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Admin User</p>
                <p className="text-xs text-gray-500">admin@homeauto.com</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
              <div>
                <h1 className="text-xl font-semibold text-gray-900 capitalize">{activeTab}</h1>
                <p className="text-sm text-gray-500">Welcome to your admin dashboard</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg">
                <LogOut className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {renderContent()}
        </main>
      </div>

      {/* Modal */}
      {activeModal && (
        <Modal
          title={settingsWindows.find(w => w.id === activeModal)?.title}
          onClose={() => setActiveModal(null)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;