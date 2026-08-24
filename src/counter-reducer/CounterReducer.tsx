import { useReducer } from "react";
import type { CounterState } from "./interfaces/interfaces";
import { counterReducer } from "./state/counterReducer";
import * as actions from "./actions/actions";

const INITIAL_STATE: CounterState = {
    counter: 0,
    previous: 0,
    changes: 0
}

export const CounterReducerComponent = () => {

    // El useReducer es utilizado cuando el estado es bastante complejo o 
    // hay muchos cambios de manera secuencial o estructurada
    // const [state, dispatch] = useReducer(counterRducer, INITIAL_STATE);
    const [counterState, dispatch] = useReducer(counterReducer, INITIAL_STATE);

    const handleReset = () => {
        dispatch(actions.doReset());
    };

    const increaseBy = (value: number) => {
        dispatch(actions.doIncreaseBy(value));
    };


    return (
        <>
            <h1>Counter Reducer Segmentado:</h1>
            <pre>
                {JSON.stringify(counterState, null, 2)}
            </pre>
            <button onClick={() => increaseBy(1)}>
                +1
            </button>
            <button onClick={() => increaseBy(5)}>
                +5
            </button>
            <button onClick={() => increaseBy(10)}>
                +10
            </button>
            <button onClick={handleReset}>
                reset
            </button>
        </>
    )
}
