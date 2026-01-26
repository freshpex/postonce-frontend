import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Image as ImageIcon, 
  Video, 
  Send, 
  Loader, 
  Trash2, 
  Edit3, 
  Play,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  Clock,
  Sparkles
} from 'lucide-react';
import { postService } from '../services/api';
import { RichTextEditor } from './RichTextEditor';
import type { SocialAccount } from '../types';
import { toast } from 'react-toastify';

interface CreatePostModalProps {
  onClose: () => void;
  onSuccess: () => void;
  connectedPlatforms: SocialAccount[];
  editMode?: boolean;
  existingPost?: {
    id: string;
    content: string;
    image_urls?: string[];
    platforms: string[];
  };
}

type MediaPreview = {
  url: string;
  type: 'image' | 'video';
  file?: File;
  isExisting?: boolean;
};

// Platform character limits
const PLATFORM_LIMITS: Record<string, { chars: number; name: string; color: string }> = {
  twitter: { chars: 280, name: 'Twitter', color: '#1DA1F2' },
  facebook: { chars: 63206, name: 'Facebook', color: '#1877F2' },
  instagram: { chars: 2200, name: 'Instagram', color: '#E4405F' },
  linkedin: { chars: 3000, name: 'LinkedIn', color: '#0A66C2' }
};

const getMediaTypeFromUrl = (url: string): 'image' | 'video' => {
  const lower = url.toLowerCase();
  if (lower.endsWith('.mp4') || lower.endsWith('.mov') || lower.endsWith('.avi') || lower.endsWith('.webm')) {
    return 'video';
  }
  return 'image';
};

const getPlatformIcon = (platform: string): string => {
  const icons: Record<string, string> = {
    twitter: '𝕏',
    facebook: 'f',
    instagram: '📷',
    linkedin: 'in'
  };
  return icons[platform] || platform[0].toUpperCase();
};

export const CreatePostModal: React.FC<CreatePostModalProps> = ({ 
  onClose, 
  onSuccess, 
  connectedPlatforms,
  editMode = false,
  existingPost
}) => {
  const [content, setContent] = useState(existingPost?.content || '');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(
    existingPost?.platforms || connectedPlatforms.map(p => p.platform)
  );
  const [mediaFiles, setMediaFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<MediaPreview[]>(
    existingPost?.image_urls?.map(url => ({ 
      url, 
      type: getMediaTypeFromUrl(url),
      isExisting: true
    })) || []
  );
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  // Calculate character limits status for each platform
  const platformLimitStatus = useMemo(() => {
    return selectedPlatforms.map(platform => {
      const limit = PLATFORM_LIMITS[platform];
      if (!limit) return { platform, status: 'ok' as const, remaining: 0, percentage: 0 };
      
      const remaining = limit.chars - content.length;
      const percentage = (content.length / limit.chars) * 100;
      
      let status: 'ok' | 'warning' | 'error' = 'ok';
      if (percentage >= 100) status = 'error';
      else if (percentage >= 80) status = 'warning';
      
      return { platform, status, remaining, percentage, limit: limit.chars, color: limit.color };
    });
  }, [content, selectedPlatforms]);

  const hasCharacterLimitError = platformLimitStatus.some(p => p.status === 'error');

  const handleMediaSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setMediaFiles(prev => [...prev, ...files]);
    
    files.forEach(file => {
      const reader = new FileReader();
      const isVideo = file.type.startsWith('video/');
      
      reader.onload = () => {
        setPreviews(prev => [...prev, { 
          url: reader.result as string, 
          type: isVideo ? 'video' : 'image',
          file
        }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeMedia = (index: number) => {
    setPreviews(prev => {
      const item = prev[index];
      if (item?.file) {
        setMediaFiles(files => files.filter(file => file !== item.file));
      }
      return prev.filter((_, i) => i !== index);
    });
  };

  const togglePlatform = (platform: string) => {
    setSelectedPlatforms(prev =>
      prev.includes(platform)
        ? prev.filter(p => p !== platform)
        : [...prev, platform]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim()) {
      toast.error('Please enter some content');
      return;
    }
    
    if (selectedPlatforms.length === 0) {
      toast.error('Please select at least one platform');
      return;
    }

    if (hasCharacterLimitError) {
      toast.error('Content exceeds character limit for some platforms');
      return;
    }

    setLoading(true);

    try {
      // Upload media files first
      const mediaUrls: string[] = [];
      for (const file of mediaFiles) {
        const result = await postService.uploadImage(file);
        mediaUrls.push(result.url);
      }

      // Include existing URLs if editing
      const allMediaUrls = editMode 
        ? [...previews.filter(p => p.isExisting).map(p => p.url), ...mediaUrls]
        : mediaUrls;

      if (editMode && existingPost) {
        // Update existing post
        await postService.updatePost(existingPost.id, {
          content,
          image_urls: allMediaUrls,
          platforms: selectedPlatforms
        });
        toast.success('Post updated successfully! 🎉');
      } else {
        // Create new post
        await postService.createPost({
          content,
          image_urls: allMediaUrls,
          platforms: selectedPlatforms
        });
        toast.success('Post created successfully! 🎉');
      }

      onSuccess();
    } catch (error: any) {
      toast.error(error.response?.data?.detail || `Failed to ${editMode ? 'update' : 'create'} post`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-postonce-1 to-postonce-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                {editMode ? <Edit3 className="w-5 h-5 text-white" /> : <Sparkles className="w-5 h-5 text-white" />}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">
                  {editMode ? 'Edit Post' : 'Create Post'}
                </h2>
                <p className="text-white/70 text-sm">Share with your audience</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className={`p-2 rounded-lg transition-colors ${
                  showPreview ? 'bg-white text-postonce-1' : 'hover:bg-white/10 text-white'
                }`}
                title={showPreview ? 'Hide Preview' : 'Show Preview'}
              >
                {showPreview ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Content */}
          <form onSubmit={handleSubmit} className="overflow-y-auto max-h-[calc(90vh-180px)]">
            <div className="p-6 space-y-6">
              {/* Preview Mode */}
              {showPreview ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                    <Eye className="w-4 h-4" />
                    <span>Preview Mode - See how your post will look</span>
                  </div>
                  
                  {selectedPlatforms.map(platform => {
                    const limitInfo = platformLimitStatus.find(p => p.platform === platform);
                    return (
                      <div key={platform} className="border border-gray-200 rounded-xl overflow-hidden">
                        <div 
                          className="px-4 py-2 text-white font-medium flex items-center gap-2"
                          style={{ backgroundColor: PLATFORM_LIMITS[platform]?.color || '#666' }}
                        >
                          <span className="w-6 h-6 bg-white/20 rounded flex items-center justify-center text-sm">
                            {getPlatformIcon(platform)}
                          </span>
                          {PLATFORM_LIMITS[platform]?.name || platform}
                          {limitInfo?.status === 'error' && (
                            <span className="ml-auto flex items-center gap-1 text-sm">
                              <AlertCircle className="w-4 h-4" />
                              Over limit
                            </span>
                          )}
                        </div>
                        <div className="p-4 bg-white">
                          <p className="whitespace-pre-wrap text-gray-800">{content || 'Your post content will appear here...'}</p>
                          {previews.length > 0 && (
                            <div className="flex gap-2 mt-3 flex-wrap">
                              {previews.slice(0, 4).map((preview, idx) => (
                                <div key={idx} className="relative">
                                  {preview.type === 'video' ? (
                                    <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                                      <Play className="w-6 h-6 text-gray-500" />
                                    </div>
                                  ) : (
                                    <img src={preview.url} alt="" className="w-20 h-20 object-cover rounded-lg" />
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <>
              {/* Rich Text Editor */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-postonce-accent"></span>
                  What's on your mind?
                </label>
                <RichTextEditor
                  placeholder="Share your thoughts with the world..."
                  onChange={setContent}
                  initialValue={content}
                />
                
                {/* Character Limits */}
                <div className="mt-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-500">
                      {content.length} characters
                    </p>
                  </div>
                  
                  {selectedPlatforms.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {platformLimitStatus.map(({ platform, status, remaining, color }) => (
                        <div 
                          key={platform}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                            status === 'error' ? 'bg-red-100 text-red-700' :
                            status === 'warning' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-gray-100 text-gray-600'
                          }`}
                        >
                          <span 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: color }}
                          />
                          <span className="capitalize">{platform}</span>
                          {status === 'error' ? (
                            <span className="flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              {Math.abs(remaining)} over
                            </span>
                          ) : status === 'warning' ? (
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {remaining} left
                            </span>
                          ) : (
                            <span className="flex items-center gap-1">
                              <CheckCircle2 className="w-3 h-3" />
                              {remaining} left
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Media Upload */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-postonce-accent"></span>
                  Add Media (Images & Videos)
                </label>
                
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-gray-300 rounded-xl hover:border-postonce-accent hover:bg-postonce-accent/5 cursor-pointer transition-all group">
                    <ImageIcon className="w-8 h-8 text-gray-400 group-hover:text-postonce-accent mb-2 transition-colors" />
                    <p className="text-sm text-gray-600 font-medium">Upload Images</p>
                    <p className="text-xs text-gray-400">JPG, PNG, GIF</p>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleMediaSelect}
                      className="hidden"
                    />
                  </label>

                  <label className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-gray-300 rounded-xl hover:border-postonce-accent hover:bg-postonce-accent/5 cursor-pointer transition-all group">
                    <Video className="w-8 h-8 text-gray-400 group-hover:text-postonce-accent mb-2 transition-colors" />
                    <p className="text-sm text-gray-600 font-medium">Upload Videos</p>
                    <p className="text-xs text-gray-400">MP4, MOV, AVI</p>
                    <input
                      type="file"
                      accept="video/*"
                      multiple
                      onChange={handleMediaSelect}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Media Previews */}
                {previews.length > 0 && (
                  <div className="grid grid-cols-3 gap-3 mt-4">
                    {previews.map((preview, index) => (
                      <div key={index} className="relative group">
                        {preview.type === 'video' ? (
                          <div className="relative">
                            <video
                              src={preview.url}
                              className="w-full h-32 object-cover rounded-xl"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-xl">
                              <Play className="w-8 h-8 text-white" />
                            </div>
                          </div>
                        ) : (
                          <img
                            src={preview.url}
                            alt={`Preview ${index + 1}`}
                            className="w-full h-32 object-cover rounded-xl"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => removeMedia(index)}
                          className="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:bg-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 text-white text-xs rounded-full">
                          {preview.type === 'video' ? '🎥 Video' : '🖼️ Image'}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Platform Selection */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-postonce-accent"></span>
                  Publish to ({selectedPlatforms.length} selected)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {connectedPlatforms.map((account) => {
                    const isSelected = selectedPlatforms.includes(account.platform);
                    return (
                      <button
                        key={account.id}
                        type="button"
                        onClick={() => togglePlatform(account.platform)}
                        className={`p-4 rounded-xl border-2 transition-all transform hover:scale-105 ${
                          isSelected
                            ? 'border-postonce-accent bg-gradient-to-r from-postonce-accent/10 to-postonce-accent/5 shadow-lg'
                            : 'border-gray-200 hover:border-gray-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="text-left">
                            <p className="font-bold capitalize text-lg">{account.platform}</p>
                            <p className="text-sm text-gray-600">@{account.username}</p>
                          </div>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                            isSelected 
                              ? 'bg-postonce-accent shadow-lg' 
                              : 'bg-gray-200'
                          }`}>
                            {isSelected && (
                              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
                {connectedPlatforms.length === 0 && (
                  <div className="text-center py-8 bg-gray-50 rounded-xl">
                    <p className="text-gray-600 mb-2">No accounts connected</p>
                    <p className="text-sm text-gray-500">Connect your social media accounts in Settings</p>
                  </div>
                )}
              </div>
                </>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  {hasCharacterLimitError && (
                    <div className="flex items-center gap-2 text-red-600 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      <span>Content too long for some platforms</span>
                    </div>
                  )}
                  {!hasCharacterLimitError && selectedPlatforms.length > 0 && (
                    <p className="text-sm text-gray-600">
                      Ready to publish to {selectedPlatforms.length} platform{selectedPlatforms.length > 1 ? 's' : ''}
                    </p>
                  )}
                  {selectedPlatforms.length === 0 && (
                    <p className="text-sm text-gray-500">Select at least one platform</p>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading || !content.trim() || selectedPlatforms.length === 0 || hasCharacterLimitError}
                    className="btn-primary px-8 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-lg hover:shadow-xl transition-all"
                  >
                    {loading ? (
                      <>
                        <Loader className="w-5 h-5 animate-spin" />
                        {editMode ? 'Updating...' : 'Publishing...'}
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        {editMode ? 'Update Post' : 'Publish Post'}
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
