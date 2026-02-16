import React, { useState, useEffect } from 'react';
import API from '../api';

function Profile({ token, onLogout }) {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await API.get('/me');
      setUserData(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch profile');
      // If token is invalid, logout
      if (err.response?.status === 401 || err.response?.status === 403) {
        onLogout();
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [token]);

  return (
    <div className="profile-container">
      <h2>Profile</h2>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {userData && (
        <div>
          <p><strong>User ID:</strong> {userData.userId}</p>
          <p><strong>Username:</strong> {userData.username}</p>
          <p><strong>Role:</strong> {userData.role}</p>
          <button onClick={onLogout}>Logout</button>
          <button onClick={fetchProfile}>Refresh Profile</button>
        </div>
      )}
    </div>
  );
}

export default Profile;