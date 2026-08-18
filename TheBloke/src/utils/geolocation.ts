import { useState, useEffect, useCallback } from 'react';
import { Address } from '../types';

export interface LiveLocationData {
  latitude: number;
  longitude: number;
  accuracy: number;
  addressName: string;
  city: string;
  state: string;
  pincode: string;
  isRealGPS: boolean;
  timestamp: number;
  error?: string;
  isDetecting: boolean;
}

// Default Nagpur Central Fallback (Dharampeth)
export const DEFAULT_NAGPUR_COORDS = {
  latitude: 21.1458,
  longitude: 79.0882,
  addressName: 'Coffee House Square, West High Court Rd, Dharampeth',
  city: 'Nagpur',
  state: 'Maharashtra',
  pincode: '440012',
};

// Known Local Landmark Clusters for Instant High-Precision Reverse Geocoding
const KNOWN_LANDMARKS = [
  { name: 'Dharampeth, Nagpur', lat: 21.1458, lng: 79.0882, road: 'West High Court Rd, Dharampeth', pincode: '440012' },
  { name: 'Ramdaspeth, Nagpur', lat: 21.1500, lng: 79.0950, road: 'Central Bazaar Road, Ramdaspeth', pincode: '440010' },
  { name: 'Sitabuldi Interchange, Nagpur', lat: 21.1465, lng: 79.0845, road: 'Wardha Road / Variety Square', pincode: '440012' },
  { name: 'Sadar / North Nagpur', lat: 21.1600, lng: 79.0800, road: 'Mount Road Extension, Sadar', pincode: '440001' },
  { name: 'Pratap Nagar / South Nagpur', lat: 21.1400, lng: 79.1000, road: 'Ring Road, Pratap Nagar', pincode: '440022' },
  { name: 'IT Park / Gayatri Nagar', lat: 21.1250, lng: 79.0520, road: 'VNIT Ring Road, Gayatri Nagar', pincode: '440022' },
  { name: 'Itwari Sarafa Market', lat: 21.1300, lng: 79.0750, road: 'Sarafa Bazar, Itwari', pincode: '440002' },
];

/**
 * High-accuracy Haversine Distance formula (in km)
 */
export function calculateHaversineDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return Math.max(0.4, Math.round(distance * 10) / 10);
}

/**
 * Estimate door arrival travel time in minutes based on distance
 */
export function estimateTravelTimeMinutes(distanceKm: number): number {
  // Urban scooter/bike travel in Indian cities (~20 km/h avg with signals + 3 min buffer)
  const travelMinutes = (distanceKm / 22) * 60 + 3;
  return Math.max(8, Math.round(travelMinutes));
}

/**
 * Reverse geocode latitude and longitude using OpenStreetMap Nominatim API
 */
export async function reverseGeocodeCoords(
  latitude: number,
  longitude: number
): Promise<{ addressName: string; city: string; state: string; pincode: string }> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`;
    const response = await fetch(url, {
      headers: {
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });

    if (response.ok) {
      const data = await response.json();
      const addr = data.address || {};
      const street = addr.road || addr.suburb || addr.neighbourhood || addr.quarter || 'Doorstep Area';
      const city = addr.city || addr.town || addr.county || addr.state_district || 'Nagpur';
      const state = addr.state || 'Maharashtra';
      const pincode = addr.postcode || '440012';
      const fullDisplay = data.display_name
        ? data.display_name.split(',').slice(0, 3).join(', ')
        : `${street}, ${city}`;

      return {
        addressName: fullDisplay,
        city,
        state,
        pincode,
      };
    }
  } catch (err) {
    console.warn('Nominatim reverse geocode lookup failed, applying local fallback matching:', err);
  }

  // Fallback to nearest landmark match in Nagpur
  let closest = KNOWN_LANDMARKS[0];
  let minDistance = 999999;
  for (const lm of KNOWN_LANDMARKS) {
    const d = calculateHaversineDistance(latitude, longitude, lm.lat, lm.lng);
    if (d < minDistance) {
      minDistance = d;
      closest = lm;
    }
  }

  return {
    addressName: `${closest.road} (Approx ${minDistance < 2 ? 'Near' : minDistance.toFixed(1) + 'km from'} ${closest.name})`,
    city: 'Nagpur',
    state: 'Maharashtra',
    pincode: closest.pincode,
  };
}

/**
 * Hook for Live Geolocation detection with 1-click trigger & continuous watch
 */
export function useLiveLocation() {
  const [location, setLocation] = useState<LiveLocationData>(() => {
    // Check if previously saved in session
    const saved = sessionStorage.getItem('fixright-live-gps');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {}
    }
    return {
      latitude: DEFAULT_NAGPUR_COORDS.latitude,
      longitude: DEFAULT_NAGPUR_COORDS.longitude,
      accuracy: 15,
      addressName: DEFAULT_NAGPUR_COORDS.addressName,
      city: DEFAULT_NAGPUR_COORDS.city,
      state: DEFAULT_NAGPUR_COORDS.state,
      pincode: DEFAULT_NAGPUR_COORDS.pincode,
      isRealGPS: false,
      timestamp: Date.now(),
      isDetecting: false,
    };
  });

  const detectLiveLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      setLocation((prev) => ({
        ...prev,
        isDetecting: false,
        error: 'Geolocation is not supported by your browser.',
      }));
      return;
    }

    setLocation((prev) => ({ ...prev, isDetecting: true, error: undefined }));

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        const geocoded = await reverseGeocodeCoords(latitude, longitude);

        const newLoc: LiveLocationData = {
          latitude,
          longitude,
          accuracy: Math.round(accuracy),
          addressName: geocoded.addressName,
          city: geocoded.city,
          state: geocoded.state,
          pincode: geocoded.pincode,
          isRealGPS: true,
          timestamp: Date.now(),
          isDetecting: false,
        };

        setLocation(newLoc);
        sessionStorage.setItem('fixright-live-gps', JSON.stringify(newLoc));
      },
      (err) => {
        console.warn('Geolocation access error:', err.message);
        setLocation((prev) => ({
          ...prev,
          isDetecting: false,
          error: 'GPS permission denied or timed out. Defaulting to Nagpur Central.',
        }));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000,
      }
    );
  }, []);

  return {
    location,
    detectLiveLocation,
  };
}
