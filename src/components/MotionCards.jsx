"use client"

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { InertiaPlugin } from 'gsap/InertiaPlugin'


gsap.registerPlugin(InertiaPlugin)


const MotionCards = () => {

    const containerRef = useRef(null)
    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = document.querySelectorAll('.card')
            cards.forEach((card) => {
                let lastX = 0
                let lastY = 0
                let speedX = 0
                let speedY = 0

                //getting the initial position of the card
                const startRotation = gsap.getProperty(card, "rotation");
                const startX = gsap.getProperty(card, "x");
                const startY = gsap.getProperty(card, "y");

                const onMove = (e) => {
                    speedX = e.clientX - lastX
                    // console.log("x", Math.round(speedX));
                    speedY = e.clientY - lastY
                    // update the last position
                    lastX = e.clientX
                    lastY = e.clientY
                }

                const onEnter = (e) => {
                    speedX = 0
                    speedY = 0
                    lastX = e.clientX
                    lastY = e.clientY
                }

                const onLeave = (e) => {
                    gsap.to(card, {
                        inertia: {
                            x: { velocity: speedX * 40, end: startX },
                            y: { velocity: speedY * 40, end: startY },
                            rotatio: { velocity: speedX * 2, end: startRotation }
                        }
                    })
                    console.log("x", Math.round(speedX));
                    console.log("y", Math.round(speedY));
                }

                card.addEventListener("pointermove", onMove)
                card.addEventListener("pointerenter", onEnter)
                card.addEventListener("pointerleave", onLeave)
            })

        }, containerRef)
        return () => ctx.revert()   //to cleanup the animation porperly
    })

    return (
        <section ref={containerRef} className='main h-screen w-full flex items-center justify-center bg-[#f0ebe6] overflow-hidden text-white'>
            <div className="card w-[20vw] h-[25vw] bg-red-500 relative overflow-clip rounded-md -rotate-6 -mr-[2vw]">
                <img className='w-full h-full object-cover' src="https://i.pinimg.com/736x/ef/0f/2a/ef0f2a631a4e17b0bf796dc7bafd6d46.jpg" alt="" />
            </div>
            <div className="card w-[20vw] h-[25vw] bg-red-500 relative overflow-clip rounded-md rotate-6 -mr-[2vw]">
                <img className='w-full h-full object-cover' src="https://i.pinimg.com/736x/a5/0f/52/a50f5247b34e411bc6f8a413d696d9c2.jpg" alt="" />
            </div>
            <div className="card w-[20vw] h-[25vw] bg-red-500 relative overflow-clip rounded-md -rotate-6 -mr-[2vw]">
                <img className='w-full h-full object-cover' src="https://i.pinimg.com/1200x/7a/95/4c/7a954ce878bf533ed45b2716c616c894.jpg" alt="" />
            </div>
            <div className="card w-[20vw] h-[25vw] bg-red-500 relative overflow-clip rounded-md rotate-6">
                <img className='w-full h-full object-cover' src="https://i.pinimg.com/736x/20/e3/1a/20e31a04a4ad67997b726d8c3d2e3043.jpg" alt="" />
            </div>

            <div className="card py-[.5vw] px-[1vw] capitalize rounded-full rounded-br-none absolute top-[35%] left-[20%] -translate-x-1/2 -translate-y-1/2
                bg-white/20 backdrop-blur-md border border-white/20 shadow-lg">
                <p className="pointer-events-none">Lorem ipsum dolor sit amet consectetur</p>
            </div>
            <div className='card py-[.5vw] px-[1vw] capitalize rounded-full rounded-bl-none bg-blur-30 bg-gray-300 absolute top-[30%] left-[70%] -transition-x-1/2 -transition-y-1/2 bg-white/20 backdrop-blur-md border border-white/20 shadow-lg'>
                <p className='pointer-events-none'>Lorem ipsum dolor sit amet consectetur adipisicing </p>
            </div>
            <div className='card py-[.5vw] px-[1vw] capitalize rounded-full rounded-bl-none bg-blur-30 bg-gray-300 absolute top-[65%] left-[40%] -transition-x-1/2 -transition-y-1/2 bg-white/20 backdrop-blur-md border border-white/20 shadow-lg'>
                <p className='pointer-events-none'>Lorem ipsum dolor sit amet </p>
            </div>


            {/* <div className='absolute size-[30vw] top-1/2 left-[30%] -transition-x-1/2 -transition-y-1/2'></div> */}
        </section>
    )
}

export default MotionCards
