import { useState, useEffect } from "react";

import DisplayCount from './DisplayCount'
import Card from './Card'

export default function UserProfile(props) {
  const [count, setCount] = useState(0)

  // function updateCount() {
  //   setCount(count + 1)
  // }

  const updateCount = () => {setCount(count + 1)}

  useEffect(() => {
    console.log("Componenet rendered!")
  }, [count])

  return (
    <div>
      <Card userDetails={props.userDetails}/>
      <button onClick={updateCount}>Click Me to update the value</button>
      <DisplayCount count={count}/>
    </div>
  );
}
