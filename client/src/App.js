import React, { useEffect, useState } from 'react';

export default function App() {
  const [msg, setMsg] = useState('Loading...');
  useEffect(() => {
    fetch('/api/ping')
      .then((r) => r.json())
      .then((d) => setMsg(d.message))
      .catch(() => setMsg('API error'));
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 20 }}>
      <h1>React Client</h1>
      <p>API: {msg}</p>
    </div>
  );
}
