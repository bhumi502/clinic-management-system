import React, { useEffect, useRef, useState } from 'react';
import Footer from './Footer';

const LazyFooter = () => {
    const footerRef = useRef(null);
    const mainRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Get the main scrollable element (parent)
        const mainElement = document.querySelector('main');
        
        if (!mainElement || !footerRef.current) return;

        const handleScroll = () => {
            // Check if scrolled to the bottom
            const scrollTop = mainElement.scrollTop;
            const scrollHeight = mainElement.scrollHeight;
            const clientHeight = mainElement.clientHeight;
            
            // Show footer only when at the very bottom (within 100px threshold)
            const isAtBottom = scrollHeight - scrollTop - clientHeight < 100;
            setIsVisible(isAtBottom);
        };

        mainElement.addEventListener('scroll', handleScroll);
        
        return () => {
            mainElement.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div ref={footerRef} className={`transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            {isVisible && <Footer />}
        </div>
    );
};

export default LazyFooter;
