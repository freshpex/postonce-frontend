import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  PenSquare, 
  LogOut, 
  Settings as SettingsIcon,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  Edit,
  Trash2
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { postService, socialService } from '../services/api';
import { CreatePostModal } from '../components/CreatePostModal';
import { Settings } from './Settings';
import type { Post, SocialAccount } from '../types';
import { toast } from 'react-toastify';

export const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [connectedAccounts, setConnectedAccounts] = useState<SocialAccount[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [postsData, accountsData] = await Promise.all([
        postService.getMyPosts(),
        socialService.getConnectedAccounts()
      ]);
      setPosts(postsData);
      setConnectedAccounts(accountsData);
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handlePostCreated = () => {
    setShowCreateModal(false);
    setEditingPost(null);
    loadData();
    toast.success('Post created successfully! 🎉');
  };

  const stats = [
    {
      label: 'Total Posts',
      value: posts.length,
      icon: <PenSquare className="w-6 h-6" />,
      color: 'from-blue-500 to-blue-600'
    },
    {
      label: 'Connected Accounts',
      value: connectedAccounts.length,
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'from-green-500 to-green-600'
    },
    {
      label: 'Posted Today',
      value: posts.filter(p => {
        const today = new Date().toDateString();
        return p.posted_at && new Date(p.posted_at).toDateString() === today;
      }).length,
      icon: <Clock className="w-6 h-6" />,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'posted':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold gradient-text">PostOnce</h1>
              <p className="text-sm text-gray-600">Welcome back, {user?.username}!</p>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowCreateModal(true)}
                className="btn-primary"
              >
                <PenSquare className="w-5 h-5" />
                Create Post
              </button>
              
              <button 
                onClick={() => setShowSettings(true)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Settings"
              >
                <SettingsIcon className="w-5 h-5 text-gray-600" />
              </button>
              
              <button 
                onClick={logout}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Logout"
              >
                <LogOut className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Show Settings Page if active */}
      {showSettings ? (
        <Settings onBack={() => setShowSettings(false)} />
      ) : (
        <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center text-white`}>
                  {stat.icon}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Connected Accounts */}
        <div className="card mb-8">
          <h2 className="text-xl font-bold mb-4">Connected Accounts</h2>
          {connectedAccounts.length > 0 ? (
            <div className="grid md:grid-cols-4 gap-4">
              {connectedAccounts.map((account) => (
                <div key={account.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 rounded-full bg-postonce-accent/10 flex items-center justify-center">
                    <span className="text-xs font-semibold">{account.platform[0].toUpperCase()}</span>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm capitalize">{account.platform}</p>
                    <p className="text-xs text-gray-600">@{account.username}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No accounts connected yet. Connect your social media accounts to start posting!</p>
          )}
        </div>

        {/* Recent Posts */}
        <div className="card">
          <h2 className="text-xl font-bold mb-4">Recent Posts</h2>
          
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin w-8 h-8 border-4 border-postonce-accent border-t-transparent rounded-full mx-auto"></div>
            </div>
          ) : posts.length > 0 ? (
            <div className="space-y-4">
              {posts.map((post) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border border-gray-200 rounded-lg p-4 hover:border-postonce-accent transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(post.status)}
                      <span className="text-sm font-medium capitalize">{post.status}</span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(post.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  
                  <div
                    className="text-gray-800 mb-3 whitespace-pre-wrap"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  />
                  
                  {post.image_urls && post.image_urls.length > 0 && (
                    <div className="flex gap-2 mb-3 flex-wrap">
                      {post.image_urls.slice(0, 4).map((url, index) => (
                        <img 
                          key={index}
                          src={url} 
                          alt={`Post media ${index + 1}`}
                          className="w-24 h-24 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                          onClick={() => window.open(url, '_blank')}
                        />
                      ))}
                      {post.image_urls.length > 4 && (
                        <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center">
                          <span className="text-gray-600 font-semibold">+{post.image_urls.length - 4}</span>
                        </div>
                      )}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 flex-wrap">
                      {post.platforms.map((platform) => (
                        <span 
                          key={platform}
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            post.platform_post_ids && post.platform_post_ids[platform]
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {platform}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingPost(post);
                          setShowCreateModal(true);
                        }}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit post"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={async () => {
                          if (confirm('Are you sure you want to delete this post?')) {
                            try {
                              await postService.deletePost(post.id);
                              toast.success('Post deleted successfully!');
                              loadData(); // Reload posts
                            } catch (error: any) {
                              toast.error(error.response?.data?.detail || 'Failed to delete post');
                            }
                          }
                        }}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete post"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <PenSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No posts yet</p>
              <button 
                onClick={() => setShowCreateModal(true)}
                className="btn-primary"
              >
                Create Your First Post
              </button>
            </div>
          )}
        </div>
      </div>
        </>
      )}

      {/* Create/Edit Post Modal */}
      {showCreateModal && (
        <CreatePostModal
          onClose={() => {
            setShowCreateModal(false);
            setEditingPost(null);
          }}
          onSuccess={handlePostCreated}
          connectedPlatforms={connectedAccounts}
          editMode={!!editingPost}
          existingPost={editingPost ? {
            id: editingPost.id,
            content: editingPost.content,
            image_urls: editingPost.image_urls,
            platforms: editingPost.platforms
          } : undefined}
        />
      )}
    </div>
  );
};
