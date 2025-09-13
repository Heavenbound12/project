import React, { useState, useCallback, useRef } from 'react';
import { useEffect } from 'react';
import { GoogleMap, useLoadScript, Marker, Autocomplete } from '@react-google-maps/api';
import { MapPin, Save, X, Loader2 } from 'lucide-react';
import { lagosLGAs } from '../data/constants';
import { getDeliveryFeeByLGA } from '../lib/supabase';

interface AddressManagerProps {
  currentAddress?: string;
  onSave: (address: string, coordinates?: { lat: number; lng: number }) => void;
  onCancel: () => void;
}

const libraries: ("places")[] = ["places"];

const mapContainerStyle = {
  width: '100%',
  height: '300px',
  borderRadius: '12px'
};

const defaultCenter = {
  lat: 6.5244, // Lagos, Nigeria
  lng: 3.3792
};

const AddressManager: React.FC<AddressManagerProps> = ({ 
  currentAddress = '', 
  onSave, 
  onCancel 
}) => {
  const [address, setAddress] = useState(currentAddress);
  const [selectedLGA, setSelectedLGA] = useState('');
  const [coordinates, setCoordinates] = useState<{ lat: number; lng: number } | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [deliveryFee, setDeliveryFee] = useState<number | null>(null);
  const [loadingFee, setLoadingFee] = useState(false);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
    libraries,
  });

  // Pre-fill LGA from current address
  useEffect(() => {
    if (currentAddress) {
      // Check if current address contains any LGA
      const foundLGA = lagosLGAs.find(lga => 
        currentAddress.toLowerCase().includes(lga.toLowerCase())
      );
      
      if (foundLGA) {
        setSelectedLGA(foundLGA);
        // Remove LGA from address to show only street address
        const streetAddress = currentAddress
          .replace(new RegExp(foundLGA, 'gi'), '')
          .replace(/^,\s*/, '') // Remove leading comma and space
          .replace(/\s*,\s*$/, '') // Remove trailing comma and space
          .trim();
        setAddress(streetAddress);
      }
    }
  }, [currentAddress]);

  // Fetch delivery fee when LGA changes
  useEffect(() => {
    const fetchDeliveryFee = async () => {
      if (selectedLGA) {
        setLoadingFee(true);
        try {
          const fee = await getDeliveryFeeByLGA(selectedLGA);
          setDeliveryFee(fee);
        } catch (error) {
          console.error('Error fetching delivery fee:', error);
          setDeliveryFee(null);
        } finally {
          setLoadingFee(false);
        }
      } else {
        setDeliveryFee(null);
      }
    };

    fetchDeliveryFee();
  }, [selectedLGA]);

  const onLoad = useCallback((autocomplete: google.maps.places.Autocomplete) => {
    autocompleteRef.current = autocomplete;
    
    // Restrict to Nigeria for better local results
    autocomplete.setComponentRestrictions({ country: 'ng' });
    autocomplete.setFields(['formatted_address', 'geometry']);
  }, []);

  const onPlaceChanged = useCallback(() => {
    if (autocompleteRef.current) {
      const place = autocompleteRef.current.getPlace();
      
      if (place.formatted_address && place.geometry?.location) {
        const newAddress = place.formatted_address;
        const newCoordinates = {
          lat: place.geometry.location.lat(),
          lng: place.geometry.location.lng()
        };
        
        setAddress(newAddress);
        setCoordinates(newCoordinates);
      }
    }
  }, []);

  const handleSave = async () => {
    if (!selectedLGA) {
      alert('Please select your Local Government Area (LGA)');
      return;
    }
    
    if (!address.trim()) {
      alert('Please enter your street address');
      return;
    }

    setIsSaving(true);
    try {
      // Combine LGA with street address
      const fullAddress = `${address.trim()}, ${selectedLGA}, Lagos`;
      await onSave(fullAddress, coordinates || undefined);
    } catch (error) {
      console.error('Error saving address:', error);
      alert('Failed to save address. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleManualAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress(e.target.value);
    // Clear coordinates when manually typing
    setCoordinates(null);
  };

  const handleLGAChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedLGA(e.target.value);
    // Clear coordinates when LGA changes
    setCoordinates(null);
    // Clear street address when LGA changes to force user to re-enter
    setAddress('');
  };

  if (loadError) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <MapPin className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Address Manager</h2>
          <p className="text-red-600">Failed to load Google Maps. Please check your internet connection.</p>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Local Government Area (LGA)
            </label>
            <select
              value={selectedLGA}
              onChange={handleLGAChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">Select your LGA</option>
              {lagosLGAs.map((lga) => (
                <option key={lga} value={lga}>
                  {lga}
                </option>
              ))}
            </select>
            
            {/* Delivery Fee Display for Manual Entry */}
            {selectedLGA && (
              <div className="mt-2 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-purple-800">
                    Delivery Fee for {selectedLGA}:
                  </span>
                  <span className="text-sm font-bold text-purple-900">
                    {loadingFee ? (
                      <Loader2 className="h-4 w-4 animate-spin inline" />
                    ) : deliveryFee !== null ? (
                      `₦${deliveryFee.toLocaleString()}`
                    ) : (
                      'Standard rate applies'
                    )}
                  </span>
                </div>
              </div>
            )}
            
            {/* Delivery Fee Display */}
            {selectedLGA && (
              <div className="mt-2 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-purple-800">
                    Delivery Fee for {selectedLGA}:
                  </span>
                  <span className="text-sm font-bold text-purple-900">
                    {loadingFee ? (
                      <Loader2 className="h-4 w-4 animate-spin inline" />
                    ) : deliveryFee !== null ? (
                      `₦${deliveryFee.toLocaleString()}`
                    ) : (
                      'Standard rate applies'
                    )}
                  </span>
                </div>
              </div>
            )}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Street Address (Manual Entry)
            </label>
            <input
              type="text"
              value={address}
              onChange={handleManualAddressChange}
              placeholder="Enter your street address"
              disabled={!selectedLGA}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
            {!selectedLGA && (
              <p className="text-xs text-gray-500 mt-1">
                Please select your LGA first
              </p>
            )}
          </div>
          
          {/* Address Preview */}
          {selectedLGA && address.trim() && (
            <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">
                Full Address Preview:
              </p>
              <p className="text-sm text-gray-900">
                {address.trim()}, {selectedLGA}, Lagos
              </p>
            </div>
          )}
          
          <div className="flex space-x-4">
            <button
              onClick={handleSave}
              disabled={isSaving || !selectedLGA || !address.trim()}
              className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 px-6 rounded-lg font-medium hover:from-purple-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
            >
              {isSaving ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save className="h-5 w-5" />
                  <span>Save Address</span>
                </>
              )}
            </button>
            
            <button
              onClick={onCancel}
              disabled={isSaving}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center space-x-2"
            >
              <X className="h-5 w-5" />
              <span>Cancel</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-purple-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading Google Maps...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <MapPin className="h-12 w-12 text-purple-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Update Your Address</h2>
        <p className="text-gray-600">Search and select your address for accurate delivery</p>
      </div>

      <div className="space-y-6">
        {/* Address Input with Autocomplete */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Local Government Area (LGA)
          </label>
          <select
            value={selectedLGA}
            onChange={handleLGAChange}
            disabled={isSaving}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed mb-4"
          >
            <option value="">Select your LGA</option>
            {lagosLGAs.map((lga) => (
              <option key={lga} value={lga}>
                {lga}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Street Address
          </label>
          <Autocomplete
            onLoad={onLoad}
            onPlaceChanged={onPlaceChanged}
          >
            <input
              type="text"
              value={address}
              onChange={handleManualAddressChange}
              placeholder={selectedLGA ? "Start typing your street address..." : "Please select your LGA first"}
              disabled={!selectedLGA || isSaving}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-colors disabled:bg-gray-100 disabled:cursor-not-allowed"
            />
          </Autocomplete>
          <p className="text-xs text-gray-500 mt-1">
            {!selectedLGA ? 
              'Please select your LGA first, then enter your street address' :
              'Start typing to see address suggestions, or enter manually'
            }
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <button
            onClick={handleSave}
            disabled={isSaving || !selectedLGA || !address.trim()}
            className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 px-6 rounded-lg font-medium hover:from-purple-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center space-x-2"
          >
            {isSaving ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Save className="h-5 w-5" />
                <span>Save Address</span>
              </>
            )}
          </button>
          
          <button
            onClick={onCancel}
            disabled={isSaving}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center space-x-2"
          >
            <X className="h-5 w-5" />
            <span>Cancel</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddressManager;