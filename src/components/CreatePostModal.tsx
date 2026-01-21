import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Image as ImageIcon, Video, Send, Loader, Trash2, Edit3, Play } from 'lucide-react';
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

const getMediaTypeFromUrl = (url: string): 'image' | 'video' => {
  const lower = url.toLowerCase();
  if (lower.endsWith('.mp4') || lower.endsWith('.mov') || lower.endsWith('.avi') || lower.endsWith('.webm')) {
    return 'video';
  }
  return 'image';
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
                <Edit3 className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                {editMode ? 'Edit Post' : 'Create Post'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <form onSubmit={handleSubmit} className="overflow-y-auto max-h-[calc(90vh-180px)]">
            <div className="p-6 space-y-6">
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
                <div className="flex items-center justify-between mt-2">
                  <p className="text-sm text-gray-500">
                    {content.length} characters
                  </p>
                  <div className="flex gap-2 text-xs text-gray-500">
                    <span className="px-2 py-1 bg-gray-100 rounded">Use formatting above</span>
                  </div>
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
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm text-gray-600">
                  {selectedPlatforms.length > 0 
                    ? `Ready to publish to ${selectedPlatforms.length} platform${selectedPlatforms.length > 1 ? 's' : ''}` 
                    : 'Select at least one platform'}
                </p>
                <button
                  type="submit"
                  disabled={loading || !content.trim() || selectedPlatforms.length === 0}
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
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
