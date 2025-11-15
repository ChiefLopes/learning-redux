import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, reset } from "../redux/features/counter/counterSlice";

const Counter = () => {
  // First: we read the data from the store
  const count = useSelector((state: any) => state.counter.value);
  const word = useSelector((state: any) => state.counter.name);

  const dispatch = useDispatch();

  return (
    <div>
      <h1>Counter: {count}</h1>
      <h1>Name: {word}</h1>
      <div style={{ padding: "20px", display: "flex", gap: "10px" }}>
        <button onClick={() => dispatch(decrement())} className="bg-red-500">
          decrease (-)
        </button>
        <button onClick={() => dispatch(increment())}>increase (+)</button>

        <button onClick={() => dispatch(reset())}>Reset</button>
      </div>
    </div>
  );
};

export default Counter;
