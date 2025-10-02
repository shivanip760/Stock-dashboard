import { useEffect, useState } from 'react';

const Dashboards = () => {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('http://localhost:3000/api/dashboard', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => setMessage(data.message));
  }, []);

  return <h2>{message}</h2>;
};

export default Dashboards;