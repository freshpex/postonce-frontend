import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Bell, 
  Shield, 
  LogOut,
  Twitter,
  Facebook,
  Instagram,
  Linkedin,
  Check,
  Link as LinkIcon,
  Loader,
  ArrowLeft
} from 'lucide-react';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';
import { socialMediaService, userService } from '../services/api';
import type { SocialAccount } from '../types';

interface SettingsProps {
  onBack?: () => void;
}

export const Settings: React.FC<SettingsProps> = ({ onBack }) => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [connectedAccounts, setConnectedAccounts] = useState<SocialAccount[]>([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState<string | null>(null);
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [savingProfile, setSavingProfile] = useState(false);

  const platforms = [
    { 
      id: 'twitter', 
      name: 'Twitter', 
      icon: Twitter, 
      color: 'bg-blue-400',
      description: 'Share your thoughts in 280 characters'
    },
    { 
      id: 'facebook', 
      name: 'Facebook', 
      icon: Facebook, 
      color: 'bg-blue-600',
      description: 'Connect with friends and family'
    },
    { 
      id: 'instagram', 
      name: 'Instagram', 
      icon: Instagram, 
      color: 'bg-pink-500',
      description: 'Share photos and stories'
    },
    { 
      id: 'linkedin', 
      name: 'LinkedIn', 
      icon: Linkedin, 
      color: 'bg-blue-700',
      description: 'Professional networking'
    }
  ];

  useEffect(() => {
    fetchConnectedAccounts();
  }, []);

  useEffect(() => {
    setFullName(user?.full_name || '');
    setBio(user?.bio || '');
  }, [user]);

  const fetchConnectedAccounts = async () => {
    try {
      setLoading(true);
      const accounts = await socialMediaService.getConnectedAccounts();
      setConnectedAccounts(accounts);
    } catch (error: any) {
      console.error('Failed to fetch accounts:', error);
      toast.error('Failed to load connected accounts');
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = async (platform: string) => {
    setConnecting(platform);
    try {
      const accessToken = prompt(`Enter ${platform} access token:`);
      if (!accessToken) {
        setConnecting(null);
        return;
      }

      const platformUserId = prompt(`Enter ${platform} user ID:`);
      if (!platformUserId) {
        setConnecting(null);
        return;
      }

      const username = prompt(`Enter ${platform} username:`);
      if (!username) {
        setConnecting(null);
        return;
      }

      await socialMediaService.connectAccount(platform, {
        access_token: accessToken,
        platform_user_id: platformUserId,
        username
      });

      await fetchConnectedAccounts();
      toast.success(`${platform} connected successfully!`);
    } catch (error: any) {
      toast.error(error.response?.data?.detail || `Failed to connect ${platform}`);
    } finally {
      setConnecting(null);
    }
  };

  const handleDisconnect = async (platform: string) => {
    if (!confirm(`Are you sure you want to disconnect ${platform}?`)) return;

    try {
      await socialMediaService.disconnectAccount(platform);
      setConnectedAccounts(prev => prev.filter(acc => acc.platform !== platform));
      toast.success(`${platform} disconnected successfully`);
    } catch (error: any) {
      toast.error(error.response?.data?.detail || `Failed to disconnect ${platform}`);
    }
  };

  const handleSaveProfile = async () => {
    setSavingProfile(true);
    try {
      await userService.updateProfile({
        full_name: fullName.trim() || undefined,
        bio: bio.trim() || undefined
      });
      toast.success('Profile updated successfully');
    } catch (error: any) {
      toast.error(error.response?.data?.detail || 'Failed to update profile');
    } finally {
      setSavingProfile(false);
    }
  };

  const isConnected = (platformId: string) => {
    return connectedAccounts.some(acc => acc.platform === platformId);
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'accounts', label: 'Connected Accounts', icon: LinkIcon },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {onBack && (
                <button
                  onClick={onBack}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-all"
                  title="Back to Dashboard"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              )}
              <div>
                <h1 className="text-3xl font-bold gradient-text">Settings</h1>
                <p className="text-gray-600 mt-1">Manage your account and preferences</p>
              </div>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="card bg-white space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-postonce-1 to-postonce-10 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span className="font-medium">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="card bg-white">
                  <h2 className="text-2xl font-bold mb-6">Profile Information</h2>
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="input w-full"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        defaultValue={user?.email || ''}
                        className="input w-full"
                        disabled
                      />
                      <p className="text-sm text-gray-500 mt-1">Email cannot be changed</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bio
                      </label>
                      <textarea
                        className="input w-full"
                        rows={4}
                        placeholder="Tell us about yourself"
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                      />
                    </div>
                    <button
                      className="btn-primary"
                      onClick={handleSaveProfile}
                      disabled={savingProfile}
                    >
                      {savingProfile ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              )}

              {/* Connected Accounts Tab */}
              {activeTab === 'accounts' && (
                <div className="card bg-white">
                  <h2 className="text-2xl font-bold mb-2">Connected Accounts</h2>
                  <p className="text-gray-600 mb-6">
                    Connect your social media accounts to post everywhere at once
                  </p>

                  {loading ? (
                    <div className="flex items-center justify-center py-12">
                      <Loader className="w-8 h-8 animate-spin text-postonce-accent" />
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {platforms.map((platform) => {
                        const connected = isConnected(platform.id);
                        const isConnecting = connecting === platform.id;
                        const PlatformIcon = platform.icon;

                        return (
                          <motion.div
                            key={platform.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                              connected
                                ? 'border-green-500 bg-green-50'
                                : 'border-gray-200 bg-white hover:border-postonce-accent'
                            }`}
                          >
                            <div className="flex items-center gap-4">
                              <div className={`w-12 h-12 ${platform.color} rounded-xl flex items-center justify-center text-white`}>
                                <PlatformIcon className="w-6 h-6" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-lg">{platform.name}</h3>
                                <p className="text-sm text-gray-500">{platform.description}</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-3">
                              {connected ? (
                                <>
                                  <span className="flex items-center gap-2 text-green-600 font-medium">
                                    <Check className="w-5 h-5" />
                                    Connected
                                  </span>
                                  <button
                                    onClick={() => handleDisconnect(platform.id)}
                                    className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                  >
                                    Disconnect
                                  </button>
                                </>
                              ) : (
                                <button
                                  onClick={() => handleConnect(platform.id)}
                                  disabled={isConnecting}
                                  className="btn-primary flex items-center gap-2"
                                >
                                  {isConnecting ? (
                                    <>
                                      <Loader className="w-4 h-4 animate-spin" />
                                      Connecting...
                                    </>
                                  ) : (
                                    <>
                                      <LinkIcon className="w-4 h-4" />
                                      Connect
                                    </>
                                  )}
                                </button>
                              )}
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <div className="card bg-white">
                  <h2 className="text-2xl font-bold mb-6">Notification Preferences</h2>
                  <div className="space-y-4">
                    {[
                      { label: 'Email notifications for new posts', id: 'email_posts' },
                      { label: 'Browser notifications', id: 'browser' },
                      { label: 'Weekly summary emails', id: 'weekly' },
                      { label: 'Product updates and news', id: 'updates' }
                    ].map((option) => (
                      <label key={option.id} className="flex items-center gap-3 p-4 rounded-lg hover:bg-gray-50 cursor-pointer">
                        <input type="checkbox" className="w-5 h-5 text-postonce-accent rounded" defaultChecked />
                        <span className="font-medium">{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && (
                <div className="card bg-white">
                  <h2 className="text-2xl font-bold mb-6">Security Settings</h2>
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-4">Change Password</h3>
                      <div className="space-y-4">
                        <input
                          type="password"
                          className="input w-full"
                          placeholder="Current password"
                        />
                        <input
                          type="password"
                          className="input w-full"
                          placeholder="New password"
                        />
                        <input
                          type="password"
                          className="input w-full"
                          placeholder="Confirm new password"
                        />
                        <button className="btn-primary">
                          Update Password
                        </button>
                      </div>
                    </div>

                    <hr className="my-6" />

                    <div>
                      <h3 className="font-semibold mb-2 text-red-600">Danger Zone</h3>
                      <p className="text-gray-600 mb-4">
                        Once you delete your account, there is no going back. Please be certain.
                      </p>
                      <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all">
                        Delete Account
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
