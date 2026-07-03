import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { API_BASE_URL } from '../config/api';
import { useAuth } from './AuthContext';

const DeviceContext = createContext();

export function DeviceProvider({ children }) {
  const { token, isAuthenticated } = useAuth();
  const [devices, setDevices] = useState([]);
  const [activeDevice, setActiveDevice] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchDevices = useCallback(async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/api/devices/mine`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setDevices(data);
        if (data.length > 0 && !activeDevice) {
          setActiveDevice(data[0].serialNumber);
        }
      }
    } catch (e) {
      console.error('Failed to fetch devices:', e);
    } finally {
      setLoading(false);
    }
  }, [token, activeDevice]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchDevices();
    } else {
      setDevices([]);
      setActiveDevice(null);
    }
  }, [isAuthenticated, fetchDevices]);

  const claimDevice = async (serialNumber, label, location) => {
    const res = await fetch(`${API_BASE_URL}/api/devices/claim`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}` 
      },
      body: JSON.stringify({ serialNumber, label, location })
    });
    
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to claim device');
    
    await fetchDevices();
    setActiveDevice(serialNumber);
    return data;
  };

  const getDeviceLabel = (serialNumber) => {
    const d = devices.find(device => device.serialNumber === serialNumber);
    return d ? d.label : serialNumber;
  };

  return (
    <DeviceContext.Provider value={{
      devices,
      activeDevice,
      setActiveDevice,
      loading,
      claimDevice,
      fetchDevices,
      getDeviceLabel
    }}>
      {children}
    </DeviceContext.Provider>
  );
}

export function useDevices() {
  const ctx = useContext(DeviceContext);
  if (!ctx) throw new Error('useDevices must be used within DeviceProvider');
  return ctx;
}
