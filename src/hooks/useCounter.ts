import { gsap } from 'gsap'
import { useEffect, useLayoutEffect, useRef, useState } from "react";

export const useCounter = ({ maxCount = 10 }) => {
    const [counter, setCounter] = useState(5);
    const elementToAnimate = useRef<HTMLHeadingElement>(null);
    const tl = useRef(gsap.timeline());

    const handleClick = () => {
        setCounter(prev => Math.min(prev + 1, maxCount));
    };

    /// La diferencia entre el useEffect y useLayoutEffect es que useLayoutEffect
    // se asegura que ya se tenga construido las estructuras html y que las dimensiones estan correctamente
    // establecidas
    useLayoutEffect(() => {
        if (!elementToAnimate.current) return;

        tl.current.to(elementToAnimate.current, { y: -10, duration: 0.2, ease: 'ease.out' })
            .to(elementToAnimate.current, { y: 0, duration: 1, ease: 'bounce.out' })
            .pause();
    }, []);

    useEffect(() => {
        // como es una referencia se le pone current
        // tl.current.to(counterElement.current, { y: -10, duration: 0.2, ease: 'ease.out' })
        //     .to(counterElement.current, { y: 0, duration: 1, ease: 'bounce.out' });

        tl.current.play(0);
    }, [counter]);
    return {
        counter,
        elementToAnimate,
        handleClick
    };
};