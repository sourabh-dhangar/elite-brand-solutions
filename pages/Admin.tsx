
import React, { useState, useEffect } from 'react';
import { SERVICES } from '../constants';
import { Service } from '../types';
import { Save, Lock, Edit3, Trash2, Plus, LogOut, RefreshCcw, XCircle } from 'lucide-react';

const Admin: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [services, setServices] = useState<Service[]>(SERVICES);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Form State
  const [editForm, setEditForm] = useState<Service | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  // Initialize
  useEffect(() => {
    // Check if logged in session exists
    const session = sessionStorage.getItem('elite_admin_session');
    if (session === 'active') setIsAuthenticated(true);

    // Load custom services from local storage
    const storedServices = localStorage.getItem('elite_services');
    if (storedServices) {
      try {
        setServices(JSON.parse(storedServices));
      } catch (e) {
        console.error("Error loading services", e);
      }
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsAuthenticated(true);
      sessionStorage.setItem('elite_admin_session', 'active');
    } else {
      alert('Invalid Password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('elite_admin_session');
  };

  const handleEditClick = (service: Service) => {
    setEditingId(service.id);
    setEditForm({ ...service });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditForm(null);
  };

  const handleSave = () => {
    if (!editForm) return;

    const updatedServices = services.map(s => s.id === editForm.id ? editForm : s);
    setServices(updatedServices);
    localStorage.setItem('elite_services', JSON.stringify(updatedServices));
    
    setEditingId(null);
    setEditForm(null);
    showNotification("Changes Saved Successfully!");
  };

  const handleFeatureChange = (index: number, value: string) => {
    if (!editForm || !editForm.features) return;
    const newFeatures = [...editForm.features];
    newFeatures[index] = value;
    setEditForm({ ...editForm, features: newFeatures });
  };

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const resetToDefault = () => {
    if(window.confirm("Are you sure? This will delete all your custom changes and restore original content.")) {
      setServices(SERVICES);
      localStorage.removeItem('elite_services');
      showNotification("Reset to Default Content");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#030014] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-2xl">
          <div className="w-16 h-16 bg-[#2e3192] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-500/30">
            <Lock size={32} />
          </div>
          <h1 className="text-3xl font-heading font-black mb-2 text-gray-900">ADMIN ACCESS</h1>
          <p className="text-gray-500 mb-8">Please verify your identity.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password" 
              placeholder="Enter Password" 
              className="w-full p-4 border border-gray-200 rounded-xl bg-gray-50 text-gray-900 outline-none focus:ring-2 focus:ring-[#ed1e79] focus:bg-white transition-all"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="w-full bg-[#2e3192] text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#ed1e79] transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Unlock Dashboard
            </button>
          </form>
          <p className="mt-4 text-xs text-gray-400">Hint: admin123</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 text-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="bg-white rounded-3xl p-8 shadow-sm mb-10 flex flex-col md:flex-row justify-between items-center border border-gray-100">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center gap-3 mb-2">
               <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
               <span className="text-xs font-bold uppercase tracking-widest text-gray-400">System Active</span>
            </div>
            <h1 className="text-4xl font-heading font-black text-gray-900 tracking-tight">CONTENT DASHBOARD</h1>
            <p className="text-gray-500 mt-1">Manage your service portfolios and details.</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={resetToDefault} 
              className="flex items-center gap-2 px-5 py-3 border border-red-100 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition-all text-xs uppercase tracking-wider"
            >
              <RefreshCcw size={16} /> Reset Defaults
            </button>
            <button 
              onClick={handleLogout} 
              className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-all text-xs uppercase tracking-wider shadow-lg"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>

        {notification && (
          <div className="fixed top-24 right-8 bg-green-600 text-white px-8 py-4 rounded-2xl shadow-2xl animate-in slide-in-from-right z-50 font-bold flex items-center gap-3">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            {notification}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8">
          {services.map((service) => (
            <div key={service.id} className={`bg-white rounded-3xl shadow-sm border transition-all duration-300 overflow-hidden ${editingId === service.id ? 'border-[#2e3192] ring-4 ring-[#2e3192]/10 scale-[1.01] shadow-2xl z-10' : 'border-gray-100 hover:border-gray-300'}`}>
              
              {editingId === service.id && editForm ? (
                // EDIT MODE
                <div className="animate-in fade-in duration-300">
                  <div className="bg-gray-50 px-8 py-6 border-b border-gray-100 flex justify-between items-center sticky top-0 z-20">
                    <h3 className="text-lg font-black text-[#2e3192] flex items-center gap-2">
                      <Edit3 size={18} /> EDITING: {service.title}
                    </h3>
                    <div className="flex gap-3">
                       <button 
                         onClick={handleCancelEdit} 
                         className="px-4 py-2 rounded-lg text-gray-500 font-bold hover:bg-gray-200 text-sm transition-colors"
                       >
                         Cancel
                       </button>
                       <button 
                         onClick={handleSave} 
                         className="flex items-center gap-2 bg-[#2e3192] text-white px-6 py-2 rounded-lg font-bold hover:bg-[#ed1e79] transition-all text-sm shadow-md"
                       >
                         <Save size={16} /> Save Changes
                       </button>
                    </div>
                  </div>

                  <div className="p-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-wider mb-3">Service Title</label>
                        <input 
                          className="w-full p-4 border border-gray-200 rounded-xl font-bold text-gray-900 bg-white focus:ring-2 focus:ring-[#2e3192] outline-none transition-all"
                          value={editForm.title}
                          onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-wider mb-3">Card Description (Short)</label>
                        <input 
                          className="w-full p-4 border border-gray-200 rounded-xl text-gray-700 bg-white focus:ring-2 focus:ring-[#2e3192] outline-none transition-all"
                          value={editForm.description}
                          onChange={(e) => setEditForm({...editForm, description: e.target.value})}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-black text-gray-400 uppercase tracking-wider mb-3">Portfolio Details (Popup Content)</label>
                      <textarea 
                        rows={6}
                        className="w-full p-4 border border-gray-200 rounded-xl text-gray-700 bg-white focus:ring-2 focus:ring-[#2e3192] outline-none transition-all leading-relaxed"
                        value={editForm.details || ''}
                        onChange={(e) => setEditForm({...editForm, details: e.target.value})}
                        placeholder="Enter the detailed description that appears in the popup..."
                      />
                    </div>

                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                      <label className="block text-xs font-black text-gray-400 uppercase tracking-wider mb-4">Key Features / Bullet Points</label>
                      <div className="space-y-3">
                        {editForm.features?.map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-3 group">
                            <div className="w-6 h-6 rounded-full bg-white border border-gray-200 text-gray-400 flex items-center justify-center text-xs font-bold shadow-sm">
                              {idx + 1}
                            </div>
                            <input 
                              className="w-full p-3 border border-gray-200 rounded-lg bg-white text-sm text-gray-800 focus:ring-2 focus:ring-[#2e3192] outline-none transition-all"
                              value={feat}
                              onChange={(e) => handleFeatureChange(idx, e.target.value)}
                            />
                          </div>
                        ))}
                      </div>
                      <p className="text-xs text-gray-400 mt-4 italic text-right">* These appear as checked items in the popup</p>
                    </div>
                  </div>
                </div>
              ) : (
                // VIEW MODE
                <div className="p-8 flex flex-col md:flex-row justify-between gap-8 items-start group">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-[10px] font-black uppercase tracking-widest">ID: {service.id}</span>
                    </div>
                    <h2 className="text-2xl font-black text-gray-900 mb-3 uppercase tracking-tight group-hover:text-[#2e3192] transition-colors">{service.title}</h2>
                    <p className="text-gray-500 mb-6 font-medium">{service.description}</p>
                    
                    <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100">
                      <span className="text-[10px] font-black text-[#ed1e79] uppercase tracking-widest block mb-3">Portfolio Content Preview</span>
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-3">
                        {service.details || "No detailed description set."}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {service.features?.slice(0, 3).map((f, i) => (
                          <span key={i} className="text-[10px] bg-white border border-gray-200 px-2 py-1 rounded-md text-gray-500 font-bold">
                            • {f}
                          </span>
                        ))}
                        {(service.features?.length || 0) > 3 && (
                          <span className="text-[10px] text-gray-400 py-1">+{(service.features?.length || 0) - 3} more</span>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-start pt-2">
                    <button 
                      onClick={() => handleEditClick(service)}
                      className="flex items-center gap-2 border-2 border-gray-100 px-6 py-3 rounded-xl hover:bg-[#2e3192] hover:text-white hover:border-[#2e3192] transition-all font-bold text-sm whitespace-nowrap group-hover:shadow-lg"
                    >
                      <Edit3 size={16} /> Edit Details
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;
