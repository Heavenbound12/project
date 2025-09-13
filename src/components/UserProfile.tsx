import React, { useState } from 'react';
import { User, Mail, Calendar, LogOut, Settings, Loader2, MapPin, Edit3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import AddressManager from './AddressManager';

const UserProfile: React.FC = () => {
  const { user, signOut, loading, updateUserProfile } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [showAddressManager, setShowAddressManager] = useState(false);
  const [isUpdatingAddress, setIsUpdatingAddress] = useState(false);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await signOut();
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
      throw error; // Re-throw to let AddressManager handle the error display
    } finally {
      setIsUpdatingAddress(false);
    }
  };

  if (!user) {
    return null;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-lg p-6 max-w-md mx-auto">
        <div className="text-center mb-6">
          <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-purple-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <User className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">
            {user.user_metadata?.full_name || 'User'}
          </h2>
          <p className="text-gray-600">{user.email}</p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <Mail className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-900">Email</p>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <Calendar className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-900">Member Since</p>
              <p className="text-sm text-gray-600">{formatDate(user.created_at)}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <Settings className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-sm font-medium text-gray-900">Account Status</p>
              <p className="text-sm text-green-600">
                {user.email_confirmed_at ? 'Verified' : 'Pending Verification'}
              </p>
            </div>
          </div>

          {/* Address Section */}
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-gray-400" />
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">Delivery Address</p>
                <p className="text-sm text-gray-600">
                  {user.user_metadata?.address || 'No address added'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowAddressManager(true)}
              disabled={isUpdatingAddress}
              className="p-2 text-purple-600 hover:text-purple-700 hover:bg-purple-50 rounded-full transition-colors duration-200"
              title="Update address"
            >
              <Edit3 className="h-4 w-4" />
            </button>
          </div>
        </div>

        <button
          onClick={handleSignOut}
          disabled={isSigningOut || loading}
          className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
        >
          {isSigningOut ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              <span>Signing Out...</span>
            </>
          ) : (
            <>
              <LogOut className="h-5 w-5" />
              <span>Sign Out</span>
            </>
          )}
        </button>
      </div>

      {/* Address Manager Modal */}
      {showAddressManager && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-start justify-center p-4 py-8 overflow-y-auto"
          onClick={() => setShowAddressManager(false)}
        >
          <div 
            className="relative w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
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

export default UserProfile;