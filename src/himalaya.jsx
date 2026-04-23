import { useCallback, useState } from "react";

function Himalaya() {
  function Child({ onclick }) {
    console.log("Child rerender");
    return <button onClick={onclick}>Click </button>;
  }

  const [count, setCount] = useState(0);

  const handelClick = useCallback(() => {
    console.log("Clicked the function for callback");
  }, []);

  return (
    <>

    <h1>Counter {count}</h1>
      <Child onclick={handelClick} />

      <button onClick={() => setCount(count + 1)}>ADD</button>
    </>
  );
}

export default Himalaya;
