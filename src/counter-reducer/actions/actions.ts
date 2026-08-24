export type CounterAction =
    | { type: 'increaseBy', payload: { value: number; } }
    | { type: 'reset' };

// export const doReset = (): CounterAction => {
//     return {
//         type: 'reset'
//     }
// };

// retorna lo mismo que el de arriba return explicito -> ()
export const doReset = (): CounterAction => ({
    type: 'reset'
});

export const doIncreaseBy = (value: number): CounterAction => ({
    type: 'increaseBy',
    payload: { value }
});