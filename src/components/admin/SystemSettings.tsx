import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, Save, ShieldAlert, Bell, Globe, Layout, Lock } from 'lucide-react';
import { SystemSettings as SystemSettingsType } from '../../types';

export const SystemSettings: React.FC = () => {
  const { settings, updateSettings } = useApp();
  
  const [formData, setFormData] = useState<SystemSettingsType>(settings);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.maintenanceMode && !window.confirm('WARNING: Enabling maintenance mode will block all non-admin access. Are you sure you want to proceed?')) {
      return;
    }
    
    setIsSaving(true);
    // Simulate network delay
    setTimeout(() => {
      updateSettings(formData);
      setIsSaving(false);
    }, 600);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden font-sans">
      <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Settings className="w-6 h-6 text-slate-700 dark:text-slate-300" />
            <span>System Configuration</span>
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Manage global application settings and security policies.</p>
        </div>
      </div>
      
      <form onSubmit={handleSave} className="p-6 space-y-8">
        
        {/* General Settings */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center space-x-2 border-b border-slate-100 pb-2">
            <Layout className="w-4 h-4 text-blue-600" />
            <span>General Application Settings</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Application Name</label>
              <input 
                required
                type="text"
                value={formData.appName}
                onChange={e => setFormData({...formData, appName: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Organization Name</label>
              <input 
                required
                type="text"
                value={formData.organizationName}
                onChange={e => setFormData({...formData, organizationName: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Support Email</label>
              <input 
                required
                type="email"
                value={formData.supportEmail}
                onChange={e => setFormData({...formData, supportEmail: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Default Language</label>
              <select 
                value={formData.defaultLanguage}
                onChange={e => setFormData({...formData, defaultLanguage: e.target.value as 'EN' | 'HI'})}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none"
              >
                <option value="EN">English</option>
                <option value="HI">Hindi (हिंदी)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Security & Access */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center space-x-2 border-b border-slate-100 pb-2">
            <ShieldAlert className="w-4 h-4 text-amber-600" />
            <span>Security & Access Control</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Session Timeout (Minutes)</label>
              <input 
                required
                type="number"
                min={5}
                max={1440}
                value={formData.sessionTimeoutMinutes}
                onChange={e => setFormData({...formData, sessionTimeoutMinutes: parseInt(e.target.value)})}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-amber-600 outline-none"
              />
              <p className="text-[11px] text-slate-500 dark:text-slate-400">Automatically log users out after inactivity.</p>
            </div>
            <div className="flex flex-col space-y-4 justify-center">
              <label className="flex items-center space-x-3 cursor-pointer p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:bg-slate-800 transition-colors">
                <input 
                  type="checkbox"
                  checked={formData.twoFactorAuthRequired}
                  onChange={e => setFormData({...formData, twoFactorAuthRequired: e.target.checked})}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <div>
                  <div className="text-sm font-bold text-slate-800 dark:text-slate-200">Enforce Two-Factor Authentication</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Require 2FA for all administrative officers.</div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Advanced / Global */}
        <div className="space-y-4">
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center space-x-2 border-b border-slate-100 pb-2">
            <Globe className="w-4 h-4 text-emerald-600" />
            <span>Global Preferences</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="flex items-center space-x-3 cursor-pointer p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:bg-slate-800 transition-colors">
              <input 
                type="checkbox"
                checked={formData.notificationsEnabled}
                onChange={e => setFormData({...formData, notificationsEnabled: e.target.checked})}
                className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-500"
              />
              <div>
                <div className="text-sm font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1">
                  <Bell className="w-3.5 h-3.5" />
                  <span>System Notifications</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Enable email and portal alerts for important events.</div>
              </div>
            </label>

            <label className={`flex items-center space-x-3 cursor-pointer p-3 rounded-xl border transition-colors ${formData.maintenanceMode ? 'bg-rose-50 border-rose-200' : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:bg-slate-800'}`}>
              <input 
                type="checkbox"
                checked={formData.maintenanceMode}
                onChange={e => setFormData({...formData, maintenanceMode: e.target.checked})}
                className="w-5 h-5 text-rose-600 rounded focus:ring-rose-500"
              />
              <div>
                <div className={`text-sm font-bold flex items-center space-x-1 ${formData.maintenanceMode ? 'text-rose-800' : 'text-slate-800 dark:text-slate-200'}`}>
                  <Lock className="w-3.5 h-3.5" />
                  <span>Maintenance Mode</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Suspend all non-admin access for system upgrades.</div>
              </div>
            </label>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200 dark:border-slate-700 flex justify-end">
          <button 
            type="submit"
            disabled={isSaving}
            className={`px-8 py-3 rounded-xl shadow-md font-bold text-sm flex items-center space-x-2 transition-all ${
              isSaving ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-700 hover:bg-blue-800 cursor-pointer'
            } text-white`}
          >
            {isSaving ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Save className="w-5 h-5" />
            )}
            <span>{isSaving ? 'Saving Configurations...' : 'Save Configuration'}</span>
          </button>
        </div>

      </form>
    </div>
  );
};
