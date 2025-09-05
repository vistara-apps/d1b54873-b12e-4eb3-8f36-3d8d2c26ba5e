'use client';

import { useEffect } from 'react';
import { usePrivy } from '@privy-io/react-auth';
import { useAppStore } from '../store';
import { toast } from 'react-hot-toast';

export function useAuth() {
  const { 
    ready, 
    authenticated, 
    user, 
    login, 
    logout: privyLogout,
    linkFarcaster,
    unlinkFarcaster,
  } = usePrivy();

  const {
    currentUser,
    isAuthenticated,
    setCurrentUser,
    setAuthenticated,
    setLoading,
    setError,
    clearError,
  } = useAppStore();

  // Sync authentication state
  useEffect(() => {
    if (ready) {
      setAuthenticated(authenticated);
      
      if (authenticated && user) {
        // Create or update user profile
        const syncUser = async () => {
          try {
            setLoading(true);
            
            // Extract user data from Privy
            const userData = {
              username: user.farcaster?.username || user.wallet?.address?.slice(0, 8) || 'Anonymous',
              bio: user.farcaster?.bio || '',
              learningInterests: [],
              farcasterId: user.farcaster?.fid?.toString() || null,
              avatar: user.farcaster?.pfp || null,
            };

            // Call our API to create/update user
            const response = await fetch('/api/auth', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(userData),
            });

            if (response.ok) {
              const { user: dbUser } = await response.json();
              setCurrentUser(dbUser);
              clearError();
            } else {
              throw new Error('Failed to sync user data');
            }
          } catch (error) {
            console.error('User sync error:', error);
            setError('Failed to sync user data');
            toast.error('Failed to sync user data');
          } finally {
            setLoading(false);
          }
        };

        syncUser();
      } else {
        setCurrentUser(null);
      }
    }
  }, [ready, authenticated, user, setCurrentUser, setAuthenticated, setLoading, setError, clearError]);

  const handleLogin = async () => {
    try {
      setLoading(true);
      clearError();
      await login();
      toast.success('Successfully logged in!');
    } catch (error) {
      console.error('Login error:', error);
      setError('Failed to log in');
      toast.error('Failed to log in');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      setLoading(true);
      await privyLogout();
      setCurrentUser(null);
      setAuthenticated(false);
      toast.success('Successfully logged out!');
    } catch (error) {
      console.error('Logout error:', error);
      setError('Failed to log out');
      toast.error('Failed to log out');
    } finally {
      setLoading(false);
    }
  };

  const handleLinkFarcaster = async () => {
    try {
      setLoading(true);
      clearError();
      await linkFarcaster();
      toast.success('Farcaster account linked!');
    } catch (error) {
      console.error('Link Farcaster error:', error);
      setError('Failed to link Farcaster account');
      toast.error('Failed to link Farcaster account');
    } finally {
      setLoading(false);
    }
  };

  const handleUnlinkFarcaster = async () => {
    try {
      setLoading(true);
      clearError();
      await unlinkFarcaster();
      toast.success('Farcaster account unlinked!');
    } catch (error) {
      console.error('Unlink Farcaster error:', error);
      setError('Failed to unlink Farcaster account');
      toast.error('Failed to unlink Farcaster account');
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async (updates: Partial<typeof currentUser>) => {
    if (!currentUser) return;

    try {
      setLoading(true);
      clearError();

      const response = await fetch('/api/auth', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: currentUser.userId,
          ...updates,
        }),
      });

      if (response.ok) {
        const { user: updatedUser } = await response.json();
        setCurrentUser(updatedUser);
        toast.success('Profile updated successfully!');
        return updatedUser;
      } else {
        throw new Error('Failed to update profile');
      }
    } catch (error) {
      console.error('Update profile error:', error);
      setError('Failed to update profile');
      toast.error('Failed to update profile');
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    // State
    ready,
    isAuthenticated: authenticated,
    user: currentUser,
    privyUser: user,
    
    // Actions
    login: handleLogin,
    logout: handleLogout,
    linkFarcaster: handleLinkFarcaster,
    unlinkFarcaster: handleUnlinkFarcaster,
    updateProfile,
    
    // Computed
    hasWallet: !!user?.wallet,
    hasFarcaster: !!user?.farcaster,
    isLoading: useAppStore(state => state.isLoading),
    error: useAppStore(state => state.error),
  };
}
