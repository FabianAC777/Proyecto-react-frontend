import React from 'react';

const LandingIframe = () => {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <iframe
        src="/landing.html"
        title="Landing"
        style={{ width: '100%', height: '100vh', border: 'none' }}
      />
    </div>
  );
};

export default LandingIframe;
