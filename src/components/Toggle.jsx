import { useState } from 'react';

export default function Toggle() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div style={{ margin: '20px', textAlign: 'center' }}>
      <button 
        onClick={() => setIsVisible(!isVisible)}
        style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}
      >
        {isVisible ? 'Hide Content' : 'Show Content'}
      </button>
      {isVisible && (
        <p style={{ marginTop: '20px', padding: '15px', backgroundColor: '#e9ecef', borderRadius: '4px' }}>
          Hello there
        </p>
      )}
    </div>
  );
}