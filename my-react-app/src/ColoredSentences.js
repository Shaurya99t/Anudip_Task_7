import React from 'react';

function ColoredSentences() {
  return (
    <div className="component-card">
      <p style={{ color: 'blue' }}>This is the first sentence.</p>
      <p style={{ color: 'green' }}>This is the second sentence.</p>
      <p style={{ color: 'red' }}>This is the third sentence.</p>
      <p style={{ color: 'purple' }}>This is the fourth sentence.</p>
    </div>
  );
}

export default ColoredSentences;