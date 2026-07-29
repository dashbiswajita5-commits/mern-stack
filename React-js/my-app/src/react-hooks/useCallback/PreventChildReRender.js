import React from 'react'
import { useCallback, useState } from 'react'

const Child = React.memo(({ handleClick }) => {
  console.log('child re-render')
  return <button onClick={handleClick}>Click</button>
})

const PreventChildReRender = () => {
  const [count, setCount] = useState(0)

  const handleClick = useCallback(() => {
    console.log('clicked')
  }, [])

  return (
    <div>
      <Child handleClick={handleClick} />
      <button onClick={() => setCount(count + 1)}>Count {count}</button>
    </div>
  )
}

export default PreventChildReRender