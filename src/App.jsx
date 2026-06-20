import { useState } from 'react';
import LoginPage from './components/LoginPage';
import DashboardPage from './components/DashboardPage';

function App() {
  const [user, setUser] = useState(null); // null = not logged in

  const handleLoginSuccess = ({ email, displayName }) => {
    setUser({ email, displayName });
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (user) {
    return <DashboardPage onLogout={handleLogout} userName={user.displayName} />;
  }

  return <LoginPage onLoginSuccess={handleLoginSuccess} />;
}

export default App;
