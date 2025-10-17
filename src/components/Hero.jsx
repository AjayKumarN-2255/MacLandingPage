import React from 'react'
import { useEffect, useRef } from 'react'

function Hero() {

    const videoRef = useRef();
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 2;
        }
    }, []);

    return (
        <section id='hero'>
            <div>
                <h1>Macbook Pro</h1>
                <img src='/title.png' alt='mac-book-title' />
            </div>
            <video ref={videoRef} src="/videos/hero.mp4" autoPlay muted playsInline />
            <button>buy</button>
            <p>From $1599 or $133/mon for 12 month</p>
        </section>
    )
}

export default Hero
