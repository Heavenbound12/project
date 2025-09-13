import React, { useState, useRef, useEffect } from 'react';
import { User, Mail, Calendar, LogOut, Settings, Loader2, MapPin, Edit3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AddressManager from './AddressManager';

interface UserProfileDropdownProps {
  onClose: () => void;
}

const UserProfileDropdown: React.FC<UserProfileDropdownProps> = ({ onClose }) => {
  const { user, signOut, loading, updateUserProfile } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [showAddressManager, setShowAddressManager] = useState(false);
  const [isUpdatingAddress, setIsUpdatingAddress] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onClose]);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut();
      onClose();
    } catch (error) {
      console.error('Error signing out:', error);
    } finally {
      setIsSigningOut(false);
    }
  };

  const handleAddressSave = async (address: string, coordinates?: { lat: number; lng: number }) => {
    setIsUpdatingAddress(true);
    try {
      await updateUserProfile({
        address,
        coordinates
      });
      setShowAddressManager(false);
    } catch (error) {
      console.error('Error updating address:', error);
      throw error;
    } finally {
      setIsUpdatingAddress(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (!user) {
    return null;
  }

  return (
    <>
      <div 
        ref={dropdownRef}
        className="absolute top-full right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-50 animate-slide-up"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-4 text-white">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <User className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">
                {user.user_metadata?.full_name || 'User'}
              </h3>
              <p className="text-purple-100 text-sm">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          {/* Account Info */}
          <div className="space-y-2">
            <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <Mail className="h-4 w-4 text-gray-400" />
              <div className="flex-1">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Email</p>
                <p className="text-sm text-gray-900">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <Calendar className="h-4 w-4 text-gray-400" />
              <div className="flex-1">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Member Since</p>
                <p className="text-sm text-gray-900">{formatDate(user.created_at)}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <Settings className="h-4 w-4 text-gray-400" />
              <div className="flex-1">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Status</p>
                <p className="text-sm text-green-600">
                  {user.email_confirmed_at ? 'Verified' : 'Pending Verification'}
                </p>
              </div>
            </div>

            {/* Address Section */}
            <div className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-3 flex-1">
                <MapPin className="h-4 w-4 text-gray-400" />
                <div className="flex-1">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Delivery Address</p>
                  <p className="text-sm text-gray-900 truncate">
                    {user.user_metadata?.address || 'Select LGA and add address'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowAddressManager(true)}
                disabled={isUpdatingAddress}
                className="p-1 text-purple-600 hover:text-purple-700 hover:bg-purple-50 rounded transition-colors duration-200"
                title="Select LGA and update address"
              >
                <Edit3 className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-3"></div>

          {/* Sign Out Button */}
          <button
            onClick={handleSignOut}
            disabled={isSigningOut || loading}
            className="w-full flex items-center justify-center space-x-2 bg-red-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {isSigningOut ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Signing Out...</span>
              </>
            ) : (
              <>
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Address Manager Modal */}
      {showAddressManager && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center p-4 py-8 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowAddressManager(false);
            }
          }}
        >
          <div 
            className="relative w-full max-w-2xl"
          >
            <AddressManager
              currentAddress={user.user_metadata?.address || ''}
              onSave={handleAddressSave}
              onCancel={() => setShowAddressManager(false)}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default UserProfileDropdown;