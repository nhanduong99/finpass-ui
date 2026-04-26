import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../shared/state/root-reducer";
import { AppDispatch } from "../../shared/state/store";
import { decrement, increment, incrementByAmount } from "../state/simple-slice";
import { testCallService } from "../state/simple-thunk";

function SampleView() {
    
    const counter = useSelector(
        (state: RootState) => state.counter.value
    );

    const text = useSelector(
        (state: RootState) => state.counter.text
    );

    const dispatch = useDispatch<AppDispatch>();
    function incrementValue() {
        dispatch(increment());
    }

    function decrementValue() {
        dispatch(decrement());
    }

    function incrementByAmountValue() {
        dispatch(incrementByAmount(3));
    }

    function callService() {
        dispatch(testCallService("123"));
    }

  return (
      <div>
        <p>Sample View:</p>
          <div>counter: {counter}</div>
          <div>text: {text}</div>
          <div>
              <button onClick={incrementValue}>increment</button>
              <button onClick={decrementValue}>increment</button>
              <button onClick={incrementByAmountValue}>increment by amount</button>
              <button onClick={callService}>Test Call Service</button>
          </div>
      </div>
  );
}

export default SampleView;