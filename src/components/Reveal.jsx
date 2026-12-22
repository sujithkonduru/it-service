import { useEffect, useRef, useState } from "react";

// Shows its children when they enter the screen (on refresh and on every scroll back).
export default function Reveal({ children, delay = 0, className = "" }) {
    const ref = useRef(null);
    const [show, setShow] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setShow(entry.isIntersecting),
            { threshold: 0.15 }
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            style={{ transitionDelay: show ? `${delay}ms` : "0ms" }}
            className={`transition-all duration-700 ease-out motion-reduce:transition-none ${show ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
                } ${className}`}
        >
            {children}
        </div>
    );
}