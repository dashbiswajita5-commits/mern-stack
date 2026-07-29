import React, { useState } from 'react';

const Hide = ()  => {
  const [visible, setVisible] = useState(false);
  const [pass, setPass] = useState('');

  return (
    <div style={{textAlign:'center'}}>
      <h3>Password</h3>
      
      <input 
        type={visible ? 'text' : 'password'} 
        value={pass}
        onChange={(e) => setPass(e.target.value)}
        placeholder="Enter password"
      />
      
      <button onClick={() => setVisible(!visible)}>
        {visible ? 'Hide' : 'Show'}
      </button>
    </div>
  );
}

export default Hide