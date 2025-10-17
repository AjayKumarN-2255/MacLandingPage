import { PresentationControls } from '@react-three/drei';
import React from 'react'
import { useRef } from 'react'
import Macbook14 from '../models/Macbook-14';
import Macbook16 from '../models/Macbook-16';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';


const ANIMAION_DURATION = 1;
const OFFSET_DISTANCE = 5;

const fadeMesh = (modelRef, opacity) => {
    if (!modelRef) {
        return;
    }
    modelRef.traverse((child) => {
        if (child.isMesh) {
            child.material.transparent = true;
            gsap.to(child.material, { opacity, duration: ANIMAION_DURATION })
        }
    })
}

const moveGroup = (modelRef, x) => {
    if (!modelRef) {
        return;
    }
    gsap.to(modelRef.position, { x, duration: ANIMAION_DURATION })
}



function ModelSwitcher({ scale, isMobile }) {

    const smallMacRef = useRef();
    const largeMacRef = useRef();

    const showLargeMac = scale === 0.08 || scale === 0.05;

    const controlConfig = {
        snap: true,
        speed: 1,
        zoom: 1,
        azimuth: [-Infinity, Infinity],
        config: {
            mass: 1, tenstion: 0, friction: 26
        }
    }
    useGSAP(() => {
        if (showLargeMac) {
            moveGroup(smallMacRef.current, 0);
            moveGroup(largeMacRef.current, 0);

            fadeMesh(smallMacRef.current, 0);
            fadeMesh(largeMacRef.current, 1);
        } else {
            moveGroup(smallMacRef.current, OFFSET_DISTANCE);
            moveGroup(largeMacRef.current, OFFSET_DISTANCE);

            fadeMesh(smallMacRef.current, 1);
            fadeMesh(largeMacRef.current, 0);
        }

    }, [scale]);

    return (
        <>
            <PresentationControls {...controlConfig}>
                <group ref={largeMacRef}>
                    <Macbook16 scale={isMobile ? 0.05 : 0.08} />
                </group>
            </PresentationControls>
            <PresentationControls {...controlConfig}>
                <group ref={smallMacRef} >
                    <Macbook14 position={[-5, 0, 0]} scale={isMobile ? 0.03 : 0.06} />
                </group>
            </PresentationControls>
        </>
    )
}

export default ModelSwitcher
