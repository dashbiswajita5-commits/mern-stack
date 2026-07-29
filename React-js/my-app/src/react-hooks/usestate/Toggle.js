import React from 'react'
import { useState } from 'react'

const Togglebtn = () => {
    const [isOn, setIsOn] = useState(false);
  return (
    <div style={{textAlign: 'center', background:"orange"}}>
      <h2> Status: {isOn ? "ON" : "OFF"}</h2>
      <button onClick={() => setIsOn(!isOn)}>
        {isOn ? 'Turn OFF' : 'Turn On'}

      </button>
      {/* <p>result:{toggle}</p>
      <button onClick={()=>setToggle("ON")}>on</button>
      <button onClick={()=>setToggle("OFF")}>off</button> */}
    </div>
  )
}

export default Togglebtn