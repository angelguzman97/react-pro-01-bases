import { useEffect, useState } from "react";

const MAXIMUN_COUNT = 10;
export const CounterEffect = () => {
    const [counter, setCounter] = useState(5);
    const handleClick = () => {
        setCounter(prev => Math.min(prev + 1, MAXIMUN_COUNT));
        // setCounter(prev => prev === MAXIMUN_COUNT ? MAXIMUN_COUNT : prev + 1);
    };

    useEffect(() => {
        if (counter < 10) return;
        /// Darle estilos al console
        console.log('%cSe llegó al máximo', 'color: blue; background-color: white;');

    }, [counter]);
    return (
        <>
            <h1>CounterEffect: {counter}</h1>
            <button onClick={handleClick}>
                +1
            </button>
        </>
    )
}
