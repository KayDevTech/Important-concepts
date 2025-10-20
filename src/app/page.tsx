'use client'

import React from 'react'

import Copy from './components/copy'

import { ReactLenis } from "lenis/react"


function page() {
  return (
      <ReactLenis root>

          <div>
            <nav>
              <div className="col">
                <div className="sub-col">
                  <span>Greyloom</span>
                </div>
                <div className="sub-col">
                  <span>Home</span>
                  <span>Projects</span>
                  <span>About</span>
                  <span>Lab</span>
                </div>
              </div>
              <div className="col">
                <span>Let's talk</span>
              </div>
            </nav>
        
            <section className="hero">
              <div className="hero-img">
                <img src="/assets/image-3.jpg" alt="" />
              </div>

              <div className="header">
                <Copy delay={0.5}>
                  <h1>We craft identities and experiences for the bold</h1>
                </Copy>
              </div>
            </section>


            <section className="about">
              <Copy>
                <span>
                  Design and Strategy for the Vision-Driven
                </span>
              </Copy>

              <div className="header">
                <Copy>
                  <h1>
                    We partner with founders, inovators, and change-makers to shape
                    brands that resonate. Frm first lines of code to global launches,
                    we bring focus, elegance, and intent to every stage
                  </h1>
                </Copy>
              </div>
            </section>


            <section className='about-img'>
              <img src="/assets/image-2.jpg" alt="" />
            </section>


            <section className='story'>
              <div className="col">
                <Copy>
                  <h1>The Story Behind <br /> our Stillness</h1>
                </Copy>
              </div>
              <div className="col">
                <Copy>
                  <p>
                    JavaScript has evolved far beyond its browser origins, now powering full-stack applications and backend services alike. 
                    Learning the core principles such as closures, promises, and async programming builds a solid foundation for advanced topics. 
                    As you grow, you’ll notice that TypeScript enhances JavaScript by adding strong typing and scalability. 
                    This combination allows developers to catch errors early and write maintainable code. 
                    Together, they form one of the most versatile toolsets in modern web development.
                  </p>

                  <p>
                    Understanding the Document Object Model (DOM) is key to mastering how web pages function. 
                    It represents the structure of a webpage, allowing JavaScript to dynamically update content, styles, and behavior. 
                    Through DOM manipulation, developers can create interactive experiences without reloading pages. 
                    Events such as clicks and keypresses give users real-time control over applications. 
                    Mastering this concept bridges the gap between static pages and dynamic interfaces.
                  </p>

                  <p>
                    For backend developers transitioning to the frontend world, learning HTML and CSS is a valuable investment. 
                    HTML provides the structure for your content, while CSS brings it to life with color, layout, and animation. 
                    A strong grasp of both helps you understand how frontend code interacts with APIs and servers. 
                    Even basic knowledge of responsive design principles can dramatically improve your collaboration with UI teams. 
                    Ultimately, full-stack understanding makes you more adaptable and efficient across projects.
                  </p>

                </Copy>

              </div>
            </section>

            <section className="philosophy">
              <Copy>
                <span>The Thought Beneath</span>
              </Copy>


              <div className="header">
                <Copy>
                  <h1>
                    Understanding the Document Object Model (DOM) is key to mastering how web pages function. 
                    It represents the structure of a webpage, allowing JavaScript to dynamically update content, styles, and behavior. 
                    Through DOM manipulation, developers can create interactive experiences without reloading pages. 
                    Events such as clicks and keypresses give users real-time control over applications. 
                    Mastering this concept bridges the gap between static pages and dynamic interfaces.
                  </h1>

                </Copy>
              </div>
            </section>

            <footer>
              <div className="col">
                <div className="sub-col">
                  <span>Terms & Conditions</span>
                </div>
                <div className="sub-col">
                  <Copy>
                  <h1>Twitter</h1>
                  <h1>LinkedIn</h1>
                  <h1>Instagram</h1>
                  <h1>Awwwards</h1>
                  <h1>Email</h1>

                  </Copy>
                </div>
              </div>
              <div className="col">
                <span>Copyright Greyloom 2025</span>
              </div>
            </footer>



          </div>
      </ReactLenis>

    
  )
}

export default page