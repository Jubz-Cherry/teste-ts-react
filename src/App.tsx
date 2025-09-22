import React, { useEffect, useState } from 'react';
import API from './services/API';
import './App.css.d.ts';

import User from './components/User';

interface IUser {
    name: string;
    email: string;
}


function App() {

  const [users, setUsers] = useState<IUser[]>([]);

  useEffect(() => {
    API.get<IUser[]>('/users').then(response => {
      setUsers(response.data);
    })
  }, []);

  return (
   <div className="App">
    { users.map(users => <User key={users.email} user={users} /> )}
    <h1>Teste pra ver se esta rodando</h1>
    </div>
  );
}

export default App;
