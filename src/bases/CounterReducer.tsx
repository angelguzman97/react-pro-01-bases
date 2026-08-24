import { useReducer } from "react";

interface CounterState {
    counter: number;
    previous: number;
    changes: number;
}

const INITIAL_STATE: CounterState = {
    counter: 0,
    previous: 0,
    changes: 0
}

type CounterAction =
    | { type: 'increaseBy', payload: { value: number; } }
    | { type: 'reset' };

const counterReducer = (state: CounterState, action: CounterAction): CounterState => {

    switch (action.type) {
        case 'reset':

            return {
                counter: 0,
                previous: 0,
                changes: 0
            };
        case 'increaseBy':
            return {
                counter: state.counter + action.payload.value,
                previous: state.counter,
                changes: state.changes + 1,
            }

        default:
            return state;
    }
}

export const CounterReducerComponent = () => {

    // El useReducer es utilizado cuando el estado es bastante complejo o 
    // hay muchos cambios de manera secuencial o estructurada
    // const [state, dispatch] = useReducer(counterRducer, INITIAL_STATE);
    const [counterState, dispatch] = useReducer(counterReducer, INITIAL_STATE);

    const increaseBy = (value: number) => {
        dispatch({ type: 'increaseBy', payload: { value } })
    }

    const handleReset = () => {
        dispatch({ type: "reset" })
    }
    return (
        <>
            <h1>Counter Reducer:</h1>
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
