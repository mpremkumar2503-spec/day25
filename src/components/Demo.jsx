import useCounter from "../hooks/useCounter";

function Demo(){

  const {count,increment,decrement} = useCounter();

  return(

    <div>

      <h2>{count}</h2>

      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>

    </div>

  )

}

export default Demo;