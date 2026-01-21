import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Twitter, 
  Facebook, 
  Instagram, 
  Linkedin,
  Check, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { onboardingService, socialMediaService } from '../services/api';
import { toast } from 'react-toastify';

interface OnboardingProps {
  onComplete: () => void;
}

export const OnboardingFlow: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [platforms, setPlatforms] = useState<any[]>([]);
  const [connectedPlatforms, setConnectedPlatforms] = useState<string[]>([]);
  const [connectingPlatform, setConnectingPlatform] = useState<string | null>(null);

  useEffect(() => {
    loadPlatforms();
    loadConnectedAccounts();
  }, []);

  const loadPlatforms = async () => {
    try {
      const data = await socialMediaService.getSupportedPlatforms();
      setPlatforms(data.platforms);
    } catch (error) {
      console.error('Failed to load platforms:', error);
    }
  };

  const loadConnectedAccounts = async () => {
    try {
      const accounts = await socialMediaService.getConnectedAccounts();
      setConnectedPlatforms(accounts.map((acc: any) => acc.platform));
    } catch (error) {
      console.error('Failed to load connected accounts:', error);
    }
  };

  const handleConnectPlatform = async (platform: string) => {
    setConnectingPlatform(platform);
    
    try {
      const accessToken = prompt(`Enter ${platform} access token:`);
      if (!accessToken) {
        setConnectingPlatform(null);
        return;
      }

      const platformUserId = prompt(`Enter ${platform} user ID:`);
      if (!platformUserId) {
        setConnectingPlatform(null);
        return;
      }

      const username = prompt(`Enter ${platform} username:`);
      if (!username) {
        setConnectingPlatform(null);
        return;
      }

      await socialMediaService.connectAccount(platform, {
        access_token: accessToken,
        platform_user_id: platformUserId,
        username
      });

      await loadConnectedAccounts();
      toast.success(`${platform} connected successfully! 🎉`);
    } catch (error: any) {
      toast.error(error.message || `Failed to connect ${platform}`);
    } finally {
      setConnectingPlatform(null);
    }
  };

  const handleComplete = async () => {
    try {
      await onboardingService.completeOnboarding();
      toast.success('Onboarding completed! 🎉');
      onComplete();
    } catch (error) {
      toast.error('Failed to complete onboarding');
    }
  };

  const steps = [
    {
      title: 'Welcome to PostOnce!',
      description: "Let's get you set up in just a few steps",
      component: (
        <div className="text-center py-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="inline-block mb-6"
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-postonce-1 to-postonce-accent flex items-center justify-center">
              <Sparkles className="w-12 h-12 text-white" />
            </div>
          </motion.div>
          
          <h2 className="text-3xl font-bold mb-4">Welcome aboard!</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            We're excited to help you save time and reach more people with your content.
            Let's start by connecting your social media accounts.
          </p>
          
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80"
            alt="Team collaboration"
            className="rounded-xl shadow-lg mx-auto max-w-lg"
          />
        </div>
      )
    },
    {
      title: 'Connect Your Accounts',
      description: 'Link the platforms where you want to publish',
      component: (
        <div className="py-8">
          <p className="text-center text-gray-600 mb-8">
            Connect at least one platform to continue
          </p>
          
          <div className="grid md:grid-cols-2 gap-4">
            {platforms.map((platform) => {
              const isConnected = connectedPlatforms.includes(platform.id);
              const Icon = platform.id === 'twitter' ? Twitter :
                          platform.id === 'facebook' ? Facebook :
                          platform.id === 'instagram' ? Instagram : Linkedin;
              
              return (
                <motion.button
                  key={platform.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => !isConnected && handleConnectPlatform(platform.id)}
                  disabled={isConnected || connectingPlatform === platform.id}
                  className={`p-6 rounded-xl border-2 transition-all text-left ${
                    isConnected
                      ? 'border-green-500 bg-green-50'
                      : connectingPlatform === platform.id
                      ? 'border-postonce-accent bg-postonce-accent/5 cursor-wait'
                      : 'border-gray-200 hover:border-postonce-accent bg-white'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div 
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: platform.color + '20', color: platform.color }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    {isConnected && (
                      <div className="bg-green-500 rounded-full p-1">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </div>
                  
                  <h3 className="font-semibold text-lg mb-1">{platform.name}</h3>
                  <p className="text-sm text-gray-600">{platform.description}</p>
                  
                  {connectingPlatform === platform.id ? (
                    <div className="mt-4 text-sm text-postonce-accent font-medium">
                      Connecting... Please complete authentication in popup
                    </div>
                  ) : !isConnected && (
                    <div className="mt-4 text-sm text-postonce-accent font-medium">
                      Click to connect →
                    </div>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      )
    },
    {
      title: 'You\'re All Set!',
      description: 'Ready to create your first post',
      component: (
        <div className="text-center py-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="inline-block mb-6"
          >
            <div className="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center">
              <Check className="w-12 h-12 text-white" />
            </div>
          </motion.div>
          
          <h2 className="text-3xl font-bold mb-4">Perfect! 🎉</h2>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            You've connected {connectedPlatforms.length} platform{connectedPlatforms.length !== 1 ? 's' : ''}.
            You're ready to start posting!
          </p>
          
          <img 
            src="https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?w=600&q=80"
            alt="Success celebration"
            className="rounded-xl shadow-lg mx-auto max-w-lg"
          />
        </div>
      )
    }
  ];

  const canProceed = currentStep === 0 || (currentStep === 1 && connectedPlatforms.length > 0) || currentStep === 2;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Step {currentStep + 1} of {steps.length}
            </span>
            <span className="text-sm font-medium text-postonce-accent">
              {Math.round(((currentStep + 1) / steps.length) * 100)}%
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-postonce-1 to-postonce-accent"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="mb-8">
            <h1 className="text-2xl font-bold mb-2">{steps[currentStep].title}</h1>
            <p className="text-gray-600">{steps[currentStep].description}</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {steps[currentStep].component}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <button
              onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
              disabled={currentStep === 0}
              className="px-6 py-3 rounded-lg font-semibold text-gray-600 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Back
            </button>

            {currentStep < steps.length - 1 ? (
              <button
                onClick={() => setCurrentStep(prev => prev + 1)}
                disabled={!canProceed}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
                <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleComplete}
                className="btn-primary"
              >
                Get Started
                <Sparkles className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
