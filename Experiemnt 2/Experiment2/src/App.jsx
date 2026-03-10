import { useState, useEffect } from 'react';

// ES6 module pattern: default imports for components
import Header from './components/Header';
import UserCard from './components/UserCard';

// ES6 module pattern: named import for service
import { fetchUsers } from './services/userService';

import './App.css';

// ES6+ features: arrow function for the main component
const App = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Simulating a service call to get data
    const data = fetchUsers();
    setUsers(data);
  }, []);

  return (
    <div className="app-container">
      <Header />
      <main className="user-list">
        {users.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </main>
    </div>
  );
};

export default App;
