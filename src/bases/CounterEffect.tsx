import gsap from "gsap";
import { useEffect, useRef, useState } from "react";

const MAXIMUN_COUNT = 10;
export const CounterEffect = () => {
    const [counter, setCounter] = useState(5);
    const counterElement = useRef<HTMLHeadingElement>(null);

    const handleClick = () => {
        setCounter(prev => Math.min(prev + 1, MAXIMUN_COUNT));
        // setCounter(prev => prev === MAXIMUN_COUNT ? MAXIMUN_COUNT : prev + 1);
    };

    useEffect(() => {
        if (counter < 10) return;
        /// Darle estilos al console
        console.log('%cSe llegó al máximo', 'color: blue; background-color: white;');
        // gsap.to('selector de html (#id, .class, div)',{accion});
        // gsap.to('.mi-objeto', { y: -10, duration: 0.2, ease: 'ease.out' }).then(() => {
        //     gsap.to('.mi-objeto', { y: 0, duration: 1, ease: 'bounce.out' })
        // });

        const tl = gsap.timeline();

        // timeline es un controlador de tiempo -> como la barra de reproduccion de yt
        tl.to(counterElement.current, { y: -10, duration: 0.2, ease: 'ease.out' })
            .to(counterElement.current, { y: 0, duration: 1, ease: 'bounce.out' });

    }, [counter]);
    return (
        <>
            <h1>CounterEffect:</h1>
            <h2 ref={counterElement}>{counter}</h2>
            <button onClick={handleClick}>
                +1
            </button>
        </>
    )
}
