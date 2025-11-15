import { useDispatch, useSelector } from "react-redux";
import { increment, decrement } from "../redux/features/counter/counterSlice";

const Counter = () => {
  // First: we read the data from the store
  const count = useSelector((state: any) => state.counter.value);
  const word = useSelector((state: any) => state.counter.name);

  const dispatch = useDispatch();

  return (
    <div>
      <h1>Counter: {count}</h1>
      <h1>Name: {word}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
    </div>
  );
};

export default Counter;
