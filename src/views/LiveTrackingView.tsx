import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, MapPin } from 'lucide-react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { GoogleMap, useJsApiLoader, Marker, DirectionsRenderer } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '1.5rem'
};

// Default center: Karachi, Pakistan
const defaultCenter = {
  lat: 24.8607,
  lng: 67.0011
};

const LiveTrackingView: React.FC<{ userRole?: 'admin' | 'user' | null, onUserClick: (user: any) => void }> = ({ userRole, onUserClick }) => {
  const [alerts, setAlerts] = useState<any[]>([]);

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  });

  const [browserLocation, setBrowserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [directionsResponse, setDirectionsResponse] = useState<any>(null);
  const [selectedDestination, setSelectedDestination] = useState<{lat: number, lng: number} | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setBrowserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error("Error getting browser location:", error);
        }
      );
    }
  }, []);

  const calculateRoute = async (destination: {lat: number, lng: number}) => {
    setSelectedDestination(destination);
    if (!browserLocation || !window.google) {
      console.warn("Browser location not found or Google Maps not loaded yet.");
      return;
    }
    
    const directionsService = new window.google.maps.DirectionsService();
    try {
      const results = await directionsService.route({
        origin: browserLocation,
        destination: destination,
        travelMode: window.google.maps.TravelMode.DRIVING,
      });
      setDirectionsResponse(results);
    } catch (error) {
      console.error("Error fetching directions:", error);
    }
  };

  useEffect(() => {
    const alertsCol = collection(db, 'emergency_alerts');
    const unsubscribe = onSnapshot(alertsCol, (snapshot) => {
      const fetchedAlerts = snapshot.docs.map(doc => {
        const data = doc.data();
        let dateObj = new Date();
        if (data.timestamp?.toDate) {
          dateObj = data.timestamp.toDate();
        } else if (data.timestamp) {
          dateObj = new Date(data.timestamp);
        }

        const diffMs = new Date().getTime() - dateObj.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        let timeAgo = `${diffMins} min ago`;
        if (diffMins > 60) timeAgo = `${Math.floor(diffMins / 60)} hours ago`;
        if (diffMins < 0 || isNaN(diffMins)) timeAgo = 'Just now';

        return {
          id: doc.id,
          name: data.userName || data.userEmail || 'Unknown User',
          location: data.location || 'Unknown Location',
          time: timeAgo,
          active: data.status?.toLowerCase() !== 'resolved',
          lat: data.latitude,
          lng: data.longitude,
          rawDate: dateObj
        };
      }).filter(a => a.lat && a.lng); // Only keep alerts with coordinates

      fetchedAlerts.sort((a, b) => b.rawDate.getTime() - a.rawDate.getTime());
      setAlerts(fetchedAlerts);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: userRole === 'user' ? '1fr' : '1fr 310px', gap: '1.25rem', height: 'calc(100vh - 145px)', overflow: 'hidden' }}>
      {/* Map View */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', overflow: 'hidden' }}>
        <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '1.5rem', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '800' }}>Live User Tracking</h2>
            <p style={{ color: '#64748b', fontSize: '0.875rem' }}>{alerts.filter(a => a.active).length} active alerts • Last updated: just now</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', fontWeight: '600' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ef4444' }} /> Active Alert</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} /> Resolved</div>
          </div>
        </div>

        <div style={{ flex: 1, backgroundColor: '#f1f5f9', borderRadius: '1.5rem', border: '1px solid #e2e8f0', position: 'relative', overflow: 'hidden' }}>
          {isLoaded ? (
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={alerts.length > 0 ? { lat: alerts[0].lat, lng: alerts[0].lng } : defaultCenter}
              zoom={13}
            >
              {alerts.map((alert) => (
                <Marker
                  key={alert.id}
                  position={{ lat: alert.lat, lng: alert.lng }}
                  onClick={() => {
                    onUserClick({...alert, userLocation: browserLocation});
                    calculateRoute({ lat: alert.lat, lng: alert.lng });
                  }}
                  icon={{
                    url: alert.active ? 'http://maps.google.com/mapfiles/ms/icons/red-dot.png' : 'http://maps.google.com/mapfiles/ms/icons/green-dot.png'
                  }}
                />
              ))}

              {browserLocation && (
                <Marker
                  position={browserLocation}
                  icon={{
                    url: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png'
                  }}
                  title="Your Location"
                />
              )}

              {directionsResponse && (
                <DirectionsRenderer 
                  directions={directionsResponse} 
                  options={{ suppressMarkers: true }}
                />
              )}
            </GoogleMap>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              <p style={{ color: '#64748b' }}>Loading Map...</p>
            </div>
          )}
        </div>
      </div>

      {/* Sidebar List */}
      {userRole !== 'user' && (
        <div style={{ backgroundColor: 'white', borderRadius: '1.5rem', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
            <h2 style={{ fontSize: '1.125rem', fontWeight: '700' }}>Monitored Users</h2>
            <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Click on map marker or user</p>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '0.5rem' }}>
            {alerts.map((alert) => (
              <div 
                key={alert.id} 
                onClick={() => {
                  onUserClick({...alert, userLocation: browserLocation});
                  calculateRoute({ lat: alert.lat, lng: alert.lng });
                }} 
                style={{ display: 'flex', gap: '0.75rem', padding: '1rem', borderRadius: '1rem', cursor: 'pointer', transition: 'all 0.2s', backgroundColor: selectedDestination?.lat === alert.lat ? '#eff6ff' : 'transparent' }} 
                className="nav-item"
              >
                <div style={{ backgroundColor: alert.active ? '#ef4444' : '#10b981', color: 'white', padding: '0.6rem', borderRadius: '0.75rem', height: 'fit-content' }}>
                  <Users size={18} />
                </div>
                <div style={{ overflow: 'hidden' }}>
                  <h4 style={{ fontSize: '0.9rem', fontWeight: '700', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{alert.name}</h4>
                  <p style={{ fontSize: '0.75rem', color: '#64748b' }}>{alert.time}</p>
                  <p style={{ fontSize: '0.7rem', color: '#94a3b8' }}>{alert.lat.toFixed(4)}, {alert.lng.toFixed(4)}</p>
                </div>
              </div>
            ))}
            {alerts.length === 0 && (
              <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>No locations found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveTrackingView;
