import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { auth } from "../lib/firebase";
import { useTheme } from "../context/ThemeContext";
import { LiquidButton } from "../components/buttons/LiquidButton";
import LoginPage from "./LoginPage";

const API_BASE = import.meta.env.VITE_BACKEND_URL || "http://localhost:8000";

export default function ProfilePage() {
  const { user, loading: authLoading, logout } = useAuth();
  const { isDarkMode } = useTheme();
  const navigate = useNavigate();
  
  const [profileData, setProfileData] = useState(null);
  const [history, setHistory] = useState([]);
  const [profileLoading, setProfileLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState("");
  
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!authLoading) {
      if (user) {
        fetchProfile();
      } else {
        setProfileLoading(false);
      }
    }
  }, [user, authLoading]);

  const fetchProfile = async () => {
    try {
      const token = await auth.currentUser.getIdToken();
      const res = await fetch(`${API_BASE}/api/profile`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setProfileData(data);
        setHistory(data.history || []);
        setEditName(data.display_name || "");
      }
    } catch (e) {
      console.error("Failed to fetch profile", e);
    } finally {
      setProfileLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      const token = await auth.currentUser.getIdToken();
      await fetch(`${API_BASE}/api/profile/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` }
      });
      await logout();
      navigate("/login");
    } catch (e) {
      console.error(e);
      await logout();
      navigate("/login");
    }
  };

  const handleEditSubmit = async () => {
    try {
      const token = await auth.currentUser.getIdToken();
      const res = await fetch(`${API_BASE}/api/profile`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ display_name: editName })
      });
      if (res.ok) {
        setProfileData(prev => ({ ...prev, display_name: editName }));
        setIsEditing(false);
      }
    } catch (e) {
      console.error("Failed to update profile", e);
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const token = await auth.currentUser.getIdToken();
        const base64String = reader.result;
        
        const res = await fetch(`${API_BASE}/api/profile/photo`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ photo_base64: base64String })
        });
        
        if (res.ok) {
          const data = await res.json();
          setProfileData(prev => ({ ...prev, photo_url: data.photoUrl }));
        }
      } catch (err) {
        console.error("Failed to upload photo", err);
      }
    };
    reader.readAsDataURL(file);
  };

  if (authLoading) {
    return <div className="p-8 flex justify-center items-center h-full">Connecting to server...</div>;
  }

  if (!user) {
    return (
      <div className="w-full h-full animate-in fade-in duration-300">
        <LoginPage />
      </div>
    );
  }

  if (profileLoading) {
    return <div className="p-8 flex justify-center items-center h-full">Loading profile...</div>;
  }

  return (
    <div className="p-8 w-full">
      <div className="max-w-4xl mx-auto space-y-8">
        <section className="glass-card rounded-[2rem] p-8 md:p-12 relative overflow-hidden flex flex-col md:flex-row items-center gap-8 shadow-sm">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-primary/20 to-purple-500/20"></div>

          <div 
            className="relative z-10 size-32 md:size-40 rounded-full border-4 border-white dark:border-neutral-800 shadow-xl overflow-hidden group cursor-pointer"
            onClick={() => fileInputRef.current.click()}
          >
            <img
              src={profileData?.photo_url || "https://via.placeholder.com/400x400/1a6aff/ffffff?text=User"}
              alt="Profile"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
              <span className="material-symbols-outlined text-white text-3xl">photo_camera</span>
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handlePhotoUpload} 
            />
          </div>

          <div className="relative z-10 flex-1 text-center md:text-left mt-8 md:mt-0">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                {isEditing ? (
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      value={editName}
                      onChange={e => setEditName(e.target.value)}
                      className="px-3 py-1 rounded bg-white/50 dark:bg-black/20 border border-slate-200 dark:border-neutral-700 text-slate-900 dark:text-white"
                      autoFocus
                    />
                    <button onClick={handleEditSubmit} className="text-sm font-bold text-primary">Save</button>
                    <button onClick={() => setIsEditing(false)} className="text-sm text-slate-500">Cancel</button>
                  </div>
                ) : (
                  <>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                      {profileData?.display_name || user.email.split('@')[0]}
                    </h2>
                    <p className="text-slate-500 text-lg mt-1">alithea.AI Member</p>
                  </>
                )}
              </div>
              <div className="flex gap-2">
                {!isEditing && (
                  <LiquidButton
                    onClick={() => setIsEditing(true)}
                    className={`px-5 py-2 rounded-full font-bold shadow-md flex items-center gap-2 ${
                      isDarkMode ? "text-white" : "text-slate-900"
                    }`}
                  >
                    <span className="material-symbols-outlined text-xs">edit</span>
                    Edit Profile
                  </LiquidButton>
                )}
                <button
                  onClick={handleLogout}
                  className="px-5 py-2 rounded-full font-bold shadow-md flex items-center gap-2 text-red-500 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 transition-colors"
                >
                  <span className="material-symbols-outlined text-xs">logout</span>
                  Logout
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-6 justify-center md:justify-start">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Company</p>
                <p className="font-semibold text-slate-900 dark:text-white">Independent</p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Member Since</p>
                <p className="font-semibold text-slate-900 dark:text-white">
                  {profileData?.created_at ? new Date(parseInt(profileData.created_at)).toLocaleDateString() : "Present"}
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section className="glass-card rounded-[2rem] p-8">
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-primary">contact_mail</span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Contact Info</h3>
            </div>
            <div className="space-y-6">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5 block">Email Address</label>
                <div className="w-full bg-white/50 dark:bg-black/20 border border-slate-200 dark:border-white/10 p-3 rounded-xl text-slate-900 dark:text-white flex justify-between items-center">
                  <span>{user.email}</span>
                </div>
              </div>
            </div>
          </section>

          <section className="glass-card rounded-[2rem] p-8 overflow-y-auto max-h-[300px]">
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-primary">history</span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Detection History</h3>
            </div>
            
            <div className="space-y-4">
              {history.length > 0 ? (
                history.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-200 dark:border-white/10 hover:border-primary/50 transition-colors">
                    <p className="font-bold text-sm text-slate-900 dark:text-white uppercase mb-1">{item.type} Analysis</p>
                    <p className="text-xs text-slate-500 mb-2">{new Date(item.timestamp).toLocaleString()}</p>
                    <div className="text-sm font-semibold text-primary">
                      {item.result?.aiPercentage !== undefined ? `AI: ${item.result.aiPercentage}%` : `AI: ${item.result.overallAIProbability}%`}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-slate-500 text-sm">No detection history available.</p>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
