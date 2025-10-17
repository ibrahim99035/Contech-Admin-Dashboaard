import React, { useState } from 'react';
import {
  X,
  Image,
  CreditCard,
  Upload,
  Trash2,
  Plus,
  Edit2,
  Check,
  AlertCircle,
  ChevronRight,
  Settings
} from 'lucide-react';

import ImageManagement from './ImageComponents/ImageManagement';
import SubscriptionManagement from  './SubscriptionConponents/SubscriptionManagement';

const SettingsContent = () => {
  const [activeWindow, setActiveWindow] = useState(null);
  const [activeSubTab, setActiveSubTab] = useState('list');
  
  const [images, setImages] = useState([
    { id: 1, name: 'Hero Banner', url: 'https://via.placeholder.com/400x200', size: '2.4 MB', uploadDate: '2024-01-15' },
    { id: 2, name: 'Logo', url: 'https://via.placeholder.com/100x100', size: '0.5 MB', uploadDate: '2024-01-10' },
    { id: 3, name: 'Background', url: 'https://via.placeholder.com/600x400', size: '3.1 MB', uploadDate: '2024-01-08' },
  ]);

  const [subscriptions, setSubscriptions] = useState([
    { id: 1, name: 'Basic', price: '$9.99', duration: 'Monthly', features: 5, status: 'active', users: 1234 },
    { id: 2, name: 'Pro', price: '$19.99', duration: 'Monthly', features: 15, status: 'active', users: 856 },
    { id: 3, name: 'Enterprise', price: '$49.99', duration: 'Monthly', features: 'Unlimited', status: 'active', users: 342 },
  ]);

  const settingsWindows = [
    { id: 'images', title: 'Image Management', icon: Image, description: 'Manage system images and media' },
    { id: 'subscriptions', title: 'Subscription Plans', icon: CreditCard, description: 'Manage subscription tiers and pricing' },
    { id: 'placeholder1', title: 'Feature One', icon: Settings, description: 'Placeholder for future feature' },
    { id: 'placeholder2', title: 'Feature Two', icon: AlertCircle, description: 'Placeholder for future feature' },
  ];

  const handleDeleteImage = (id) => {
    setImages(images.filter(img => img.id !== id));
  };

  const handleDeleteSubscription = (id) => {
    setSubscriptions(subscriptions.filter(sub => sub.id !== id));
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

  const SettingsWindow = ({ id, title, icon: Icon, description }) => (
    <button
      onClick={() => {
        setActiveWindow(id);
        setActiveSubTab(id === 'images' ? 'list' : id === 'subscriptions' ? 'all' : 'tab1');
      }}
      className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all cursor-pointer group text-left dark:bg-gray-900 dark:border-gray-800 dark:hover:border-blue-700"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-lg bg-blue-50 group-hover:bg-blue-100 transition-colors dark:bg-blue-900 dark:group-hover:bg-blue-800">
          <Icon className="w-6 h-6 text-blue-600 dark:text-blue-300" />
        </div>
        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors dark:text-gray-400 dark:group-hover:text-blue-300" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
      <p className="text-sm text-gray-500 mt-2 dark:text-gray-400">{description}</p>
    </button>
  );

  // IMAGE MANAGEMENT CONTENT
  const renderImageManagement = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Image Management</h2>
        <p className="text-gray-600 mt-1 dark:text-gray-400">Manage system images and media assets</p>
      </div>

      <ImageManagement />
    </div>
  );

  // SUBSCRIPTION PLANS CONTENT
  const renderSubscriptionPlans = () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Subscription Plans</h2>
        <p className="text-gray-600 mt-1 dark:text-gray-400">Manage subscription tiers and pricing</p>
      </div>

      <SubscriptionManagement/>
      
    </div>
  );

  // PLACEHOLDER CONTENT
  const renderPlaceholder = (featureName) => (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{featureName}</h2>
        <p className="text-gray-600 mt-1 dark:text-gray-400">This feature is under development</p>
      </div>

      {/* Inner Tabs */}
      <div className="flex border-b border-gray-200 bg-gray-50 px-6 py-3 rounded-t-lg dark:border-gray-800 dark:bg-gray-800">
        <TabButton 
          label="Tab 1" 
          isActive={activeSubTab === 'tab1'} 
          onClick={() => setActiveSubTab('tab1')} 
        />
        <TabButton 
          label="Tab 2" 
          isActive={activeSubTab === 'tab2'} 
          onClick={() => setActiveSubTab('tab2')} 
        />
        <TabButton 
          label="Tab 3" 
          isActive={activeSubTab === 'tab3'} 
          onClick={() => setActiveSubTab('tab3')} 
        />
      </div>

      {/* Content */}
      <div className="bg-white p-12 rounded-b-lg shadow-sm border border-gray-100 flex items-center justify-center min-h-[300px] dark:bg-gray-900 dark:border-gray-800">
        <div className="text-center">
          <div className="p-3 rounded-full bg-yellow-100 inline-block mb-4 dark:bg-yellow-900">
            <AlertCircle className="w-8 h-8 text-yellow-600 dark:text-yellow-300" />
          </div>
          <p className="text-gray-900 font-medium mb-2 dark:text-gray-100">Feature Under Development</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            This feature is currently being developed and will be available soon.
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {!activeWindow ? (
        <>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Settings</h2>
            <p className="text-gray-600 mt-1 dark:text-gray-400">Manage system configuration and preferences</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {settingsWindows.map((window) => (
              <SettingsWindow
                key={window.id}
                id={window.id}
                title={window.title}
                icon={window.icon}
                description={window.description}
              />
            ))}
          </div>
        </>
      ) : (
        <>
          <button
            onClick={() => setActiveWindow(null)}
            className="text-blue-600 hover:text-blue-700 flex items-center space-x-1 mb-4 dark:text-blue-400 dark:hover:text-blue-300"
          >
            <span>← Back to Settings</span>
          </button>

          {activeWindow === 'images' && renderImageManagement()}
          {activeWindow === 'subscriptions' && renderSubscriptionPlans()}
          {activeWindow === 'placeholder1' && renderPlaceholder('Feature One')}
          {activeWindow === 'placeholder2' && renderPlaceholder('Feature Two')}
        </>
      )}
    </div>
  );
};

export default SettingsContent;