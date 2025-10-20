'use client'
import React from 'react'

import { useEffect, useRef } from 'react'

import gsap from 'gsap'
import { ReactLenis } from 'lenis/react'

import AnimationCopy from './components/AnimationCopy'


function Page() {

  const lenisRef = useRef(null);

  useEffect(() => {
    function update(time) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }
    gsap.ticker.add(update);

    return () => gsap.ticker.remove(update)

  }, [])

  return (
    <div>
      <ReactLenis root options={{ autoRaf: false }} ref={lenisRef}/>
      <section className="hero">
        <img src="/assets/image_1.jpg" alt="" />
      </section>

      <section className="about">
        <div className="header">
          <h1>A new Chapter in the mining industry</h1>
        </div>
        <div className="copy">
          <p>
            Mining is the backbone of industrial development, serving as the foundation 
            for nearly every modern technology and infrastructure. It involves the 
            extraction of valuable minerals, metals, and resources from the earth, 
            fueling industries such as construction, manufacturing, and energy production. 
            Beyond its economic impact, mining plays a crucial role in technological 
            advancement, providing essential materials like lithium, cobalt, and copper 
            for renewable energy and electronics. However, the industry also faces significant 
            challenges, including environmental degradation, worker safety, and sustainable 
            resource management. As global demand for raw materials continues to rise, 
            modern mining is evolving toward greener, more efficient, and socially 
            responsible practices.
          </p>
        </div>
      </section>

      <section className="banner-img">
        <img src="/assets/image_2.jpg" alt="" />
      </section>

      <section className="services">
        <div className="service">
          <div className="col">
            <div className="service-copy">
              <h3>Precision Mining Practice</h3>
              <AnimationCopy>
                <p>
                  Mining is the backbone of industrial development, serving as the foundation 
                    for nearly every modern technology and infrastructure. It involves the 
                    extraction of valuable minerals, metals, and resources from the earth, 
                    fueling industries such as construction, manufacturing, and energy production. 
                    Beyond its economic impact, mining plays a crucial role in technological 
                    advancement, providing essential materials like lithium, cobalt, and copper 
                    for renewable energy and electronics. However, the industry also faces significant 
                    challenges, including environmental degradation, worker safety, and sustainable 
                    resource management. As global demand for raw materials continues to rise, 
                    modern mining is evolving toward greener, more efficient, and socially 
                    responsible practices.
                </p>
              </AnimationCopy>
            </div>
          </div>
          <div className="col">
            <img src="/assets/image_3.jpg" alt="" />
          </div>
        </div>

        <div className="service">
          <div className="col">
            <img src="/assets/image_4.jpg" alt="" />
          </div>
          <div className="col">
            <div className="service-copy">
              <h3>Performance Optimization</h3>
              <AnimationCopy>
                <p>
                  Mining is the backbone of industrial development, serving as the foundation 
                    for nearly every modern technology and infrastructure. It involves the 
                    extraction of valuable minerals, metals, and resources from the earth, 
                    fueling industries such as construction, manufacturing, and energy production. 
                    Beyond its economic impact, mining plays a crucial role in technological 
                    advancement, providing essential materials like lithium, cobalt, and copper 
                    for renewable energy and electronics. However, the industry also faces significant 
                    challenges, including environmental degradation, worker safety, and sustainable 
                    resource management. As global demand for raw materials continues to rise, 
                    modern mining is evolving toward greener, more efficient, and socially 
                    responsible practices.
                </p>
              </AnimationCopy>
            </div>
          </div>
        </div>

         <div className="service">
          <div className="col">
            <div className="service-copy">
              <h3>Precision Mining Practice</h3>
              <AnimationCopy>
                <p>
                  Mining is the backbone of industrial development, serving as the foundation 
                    for nearly every modern technology and infrastructure. It involves the 
                    extraction of valuable minerals, metals, and resources from the earth, 
                    fueling industries such as construction, manufacturing, and energy production. 
                    Beyond its economic impact, mining plays a crucial role in technological 
                    advancement, providing essential materials like lithium, cobalt, and copper 
                    for renewable energy and electronics. However, the industry also faces significant 
                    challenges, including environmental degradation, worker safety, and sustainable 
                    resource management. As global demand for raw materials continues to rise, 
                    modern mining is evolving toward greener, more efficient, and socially 
                    responsible practices.
                </p>
              </AnimationCopy>
            </div>
          </div>
          <div className="col">
            <img src="/assets/image_3.jpg" alt="" />
          </div>
        </div>

        <div className="service">
          <div className="col">
            <img src="/assets/image_4.jpg" alt="" />
          </div>
          <div className="col">
            <div className="service-copy">
              <h3>Performance Optimization</h3>
              <AnimationCopy>
                <p>
                  Mining is the backbone of industrial development, serving as the foundation 
                    for nearly every modern technology and infrastructure. It involves the 
                    extraction of valuable minerals, metals, and resources from the earth, 
                    fueling industries such as construction, manufacturing, and energy production. 
                    Beyond its economic impact, mining plays a crucial role in technological 
                    advancement, providing essential materials like lithium, cobalt, and copper 
                    for renewable energy and electronics. However, the industry also faces significant 
                    challenges, including environmental degradation, worker safety, and sustainable 
                    resource management. As global demand for raw materials continues to rise, 
                    modern mining is evolving toward greener, more efficient, and socially 
                    responsible practices.
                </p>
              </AnimationCopy>
            </div>
          </div>
        </div>
      </section>

      <section className="outro">
        <h3>Innovation has no finish line</h3>
      </section>
    </div>
  )
}

export default Page