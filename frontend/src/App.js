import React, { useState } from 'react';
import Login from './components/Login';
import Profile from './components/Profile';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('accessToken'));

  const handleLogin = (accessToken, refreshToken) => {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    setToken(accessToken);
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    setToken(null);
  };

  return (
    <div className="App">
      <h1>JWT Auth Demo</h1>
      {!token ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Profile token={token} onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;