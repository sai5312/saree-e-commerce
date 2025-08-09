import React, { useState } from 'react';
import { 
  Save, 
  Bell, 
  Shield, 
  Globe, 
  Mail, 
  Phone, 
  MapPin,
  Palette,
  Database,
  Download,
  Upload,
  AlertTriangle,
  Check
} from 'lucide-react';
import FormInput, { FormSelect, FormTextarea } from '../../components/FormInput';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form states
  const [generalSettings, setGeneralSettings] = useState({
    storeName: 'SareeStore',
    storeDescription: 'Your destination for authentic, beautiful sarees',
    contactEmail: 'hello@sareestore.com',
    contactPhone: '+91 9876543210',
    address: '123 Fashion Street, Mumbai, Maharashtra 400001',
    website: 'www.sareestore.com',
    currency: 'INR',
    timezone: 'Asia/Kolkata'
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    orderAlerts: true,
    lowStockAlerts: true,
    customerMessages: true,
    marketingEmails: false
  });

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    sessionTimeout: '30',
    passwordExpiry: '90',
    loginAttempts: '5'
  });

  const [shippingSettings, setShippingSettings] = useState({
    freeShippingThreshold: '2999',
    standardShippingRate: '99',
    expressShippingRate: '199',
    internationalShipping: false,
    processingTime: '1-2',
    shippingRegions: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata']
  });

  const handleGeneralChange = (e) => {
    const { name, value } = e.target;
    setGeneralSettings(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;
    setNotificationSettings(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const handleSecurityChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSecuritySettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleShippingChange = (e) => {
    const { name, value, type, checked } = e.target;
    setShippingSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const tabs = [
    { id: 'general', name: 'General', icon: Globe },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'shipping', name: 'Shipping', icon: Mail },
    { id: 'appearance', name: 'Appearance', icon: Palette },
    { id: 'data', name: 'Data', icon: Database }
  ];

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold gradient-text">
          Settings
        </h1>
        <p className="text-gray-600 mt-2">
          Configure your store settings and preferences
        </p>
      </div>

      {/* Save Status */}
      {saveSuccess && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center">
            <Check className="h-5 w-5 text-green-600 mr-2" />
            <span className="text-green-800">Settings saved successfully!</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <nav className="space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                    activeTab === tab.id
                      ? 'gradient-bg-light text-maroon-700 border-r-4 border-maroon-700'
                      : 'text-gray-700 hover:text-maroon-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon size={18} className="mr-3" />
                  {tab.name}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <div className="card-gradient shadow-md p-6">
            {/* General Settings */}
            {activeTab === 'general' && (
              <div>
                <h2 className="text-xl font-semibold gradient-text mb-6">General Settings</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormInput
                      label="Store Name"
                      name="storeName"
                      value={generalSettings.storeName}
                      onChange={handleGeneralChange}
                      required
                    />
                    
                    <FormInput
                      label="Website URL"
                      name="website"
                      value={generalSettings.website}
                      onChange={handleGeneralChange}
                      icon={Globe}
                    />
                  </div>
                  
                  <FormTextarea
                    label="Store Description"
                    name="storeDescription"
                    value={generalSettings.storeDescription}
                    onChange={handleGeneralChange}
                    rows={3}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormInput
                      label="Contact Email"
                      type="email"
                      name="contactEmail"
                      value={generalSettings.contactEmail}
                      onChange={handleGeneralChange}
                      icon={Mail}
                      required
                    />
                    
                    <FormInput
                      label="Contact Phone"
                      name="contactPhone"
                      value={generalSettings.contactPhone}
                      onChange={handleGeneralChange}
                      icon={Phone}
                      required
                    />
                  </div>
                  
                  <FormTextarea
                    label="Store Address"
                    name="address"
                    value={generalSettings.address}
                    onChange={handleGeneralChange}
                    rows={2}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormSelect
                      label="Currency"
                      name="currency"
                      value={generalSettings.currency}
                      onChange={handleGeneralChange}
                      options={['INR', 'USD', 'EUR', 'GBP']}
                    />
                    
                    <FormSelect
                      label="Timezone"
                      name="timezone"
                      value={generalSettings.timezone}
                      onChange={handleGeneralChange}
                      options={[
                        'Asia/Kolkata',
                        'Asia/Dubai',
                        'Europe/London',
                        'America/New_York'
                      ]}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === 'notifications' && (
              <div>
                <h2 className="text-xl font-semibold gradient-text mb-6">Notification Settings</h2>
                
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-4">General Notifications</h3>
                    <div className="space-y-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          name="emailNotifications"
                          checked={notificationSettings.emailNotifications}
                          onChange={handleNotificationChange}
                          className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
                        />
                        <span className="ml-3 text-sm text-gray-700">Email notifications</span>
                      </label>
                      
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          name="smsNotifications"
                          checked={notificationSettings.smsNotifications}
                          onChange={handleNotificationChange}
                          className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
                        />
                        <span className="ml-3 text-sm text-gray-700">SMS notifications</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-4">Order & Inventory Alerts</h3>
                    <div className="space-y-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          name="orderAlerts"
                          checked={notificationSettings.orderAlerts}
                          onChange={handleNotificationChange}
                          className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
                        />
                        <span className="ml-3 text-sm text-gray-700">New order alerts</span>
                      </label>
                      
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          name="lowStockAlerts"
                          checked={notificationSettings.lowStockAlerts}
                          onChange={handleNotificationChange}
                          className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
                        />
                        <span className="ml-3 text-sm text-gray-700">Low stock alerts</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-4">Customer Communication</h3>
                    <div className="space-y-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          name="customerMessages"
                          checked={notificationSettings.customerMessages}
                          onChange={handleNotificationChange}
                          className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
                        />
                        <span className="ml-3 text-sm text-gray-700">Customer messages</span>
                      </label>
                      
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          name="marketingEmails"
                          checked={notificationSettings.marketingEmails}
                          onChange={handleNotificationChange}
                          className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
                        />
                        <span className="ml-3 text-sm text-gray-700">Marketing email updates</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div>
                <h2 className="text-xl font-semibold gradient-text mb-6">Security Settings</h2>
                
                <div className="space-y-6">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <AlertTriangle className="h-5 w-5 text-yellow-600 mr-2" />
                      <span className="text-yellow-800 text-sm">
                        Security settings affect all admin users. Changes take effect immediately.
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <label className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Two-Factor Authentication</span>
                      <input
                        type="checkbox"
                        name="twoFactorAuth"
                        checked={securitySettings.twoFactorAuth}
                        onChange={handleSecurityChange}
                        className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
                      />
                    </label>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormSelect
                        label="Session Timeout (minutes)"
                        name="sessionTimeout"
                        value={securitySettings.sessionTimeout}
                        onChange={handleSecurityChange}
                        options={['15', '30', '60', '120', '240']}
                      />
                      
                      <FormSelect
                        label="Password Expiry (days)"
                        name="passwordExpiry"
                        value={securitySettings.passwordExpiry}
                        onChange={handleSecurityChange}
                        options={['30', '60', '90', '180', 'Never']}
                      />
                    </div>
                    
                    <FormSelect
                      label="Max Login Attempts"
                      name="loginAttempts"
                      value={securitySettings.loginAttempts}
                      onChange={handleSecurityChange}
                      options={['3', '5', '10', 'Unlimited']}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Shipping Settings */}
            {activeTab === 'shipping' && (
              <div>
                <h2 className="text-xl font-semibold gradient-text mb-6">Shipping Settings</h2>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <FormInput
                      label="Free Shipping Threshold (₹)"
                      type="number"
                      name="freeShippingThreshold"
                      value={shippingSettings.freeShippingThreshold}
                      onChange={handleShippingChange}
                      min="0"
                    />
                    
                    <FormInput
                      label="Standard Shipping Rate (₹)"
                      type="number"
                      name="standardShippingRate"
                      value={shippingSettings.standardShippingRate}
                      onChange={handleShippingChange}
                      min="0"
                    />
                    
                    <FormInput
                      label="Express Shipping Rate (₹)"
                      type="number"
                      name="expressShippingRate"
                      value={shippingSettings.expressShippingRate}
                      onChange={handleShippingChange}
                      min="0"
                    />
                  </div>
                  
                  <FormInput
                    label="Processing Time (business days)"
                    name="processingTime"
                    value={shippingSettings.processingTime}
                    onChange={handleShippingChange}
                    placeholder="e.g., 1-2"
                  />
                  
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="internationalShipping"
                      checked={shippingSettings.internationalShipping}
                      onChange={handleShippingChange}
                      className="rounded border-gray-300 text-maroon-600 focus:ring-maroon-500"
                    />
                    <span className="ml-3 text-sm text-gray-700">Enable international shipping</span>
                  </label>
                </div>
              </div>
            )}

            {/* Appearance Settings */}
            {activeTab === 'appearance' && (
              <div>
                <h2 className="text-xl font-semibold gradient-text mb-6">Appearance Settings</h2>
                
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-4">Current Theme</h3>
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-16 gradient-bg rounded-lg"></div>
                      <div>
                        <p className="font-medium text-gray-900">Saree Store Gradient Theme</p>
                        <p className="text-sm text-gray-600">Maroon to Gold gradient theme</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-blue-800 text-sm">
                      Theme customization features will be available in a future update.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Data Settings */}
            {activeTab === 'data' && (
              <div>
                <h2 className="text-xl font-semibold gradient-text mb-6">Data Management</h2>
                
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-4">Backup & Export</h3>
                    <div className="space-y-4">
                      <button className="btn-outline flex items-center px-4 py-2 rounded-lg">
                        <Download size={16} className="mr-2" />
                        Export All Data
                      </button>
                      
                      <button className="btn-outline flex items-center px-4 py-2 rounded-lg">
                        <Download size={16} className="mr-2" />
                        Export Products Only
                      </button>
                      
                      <button className="btn-outline flex items-center px-4 py-2 rounded-lg">
                        <Download size={16} className="mr-2" />
                        Export Orders Only
                      </button>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <h3 className="font-medium text-gray-900 mb-4">Import Data</h3>
                    <div className="space-y-4">
                      <button className="btn-outline flex items-center px-4 py-2 rounded-lg">
                        <Upload size={16} className="mr-2" />
                        Import Products
                      </button>
                      
                      <p className="text-sm text-gray-600">
                        Upload a CSV file with product data. 
                        <a href="#" className="text-maroon-600 hover:text-maroon-700 ml-1">
                          Download template
                        </a>
                      </p>
                    </div>
                  </div>
                  
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <h3 className="font-medium text-red-800 mb-2">Danger Zone</h3>
                    <p className="text-sm text-red-600 mb-4">
                      These actions cannot be undone. Please proceed with caution.
                    </p>
                    <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm">
                      Reset All Data
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="flex justify-end">
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="btn-primary flex items-center px-6 py-2 rounded-lg disabled:opacity-50"
                >
                  {isSaving ? (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  ) : (
                    <Save size={16} className="mr-2" />
                  )}
                  {isSaving ? 'Saving...' : 'Save Settings'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
