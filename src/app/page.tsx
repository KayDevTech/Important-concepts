'use client'

import React from 'react'
import Modal from './Modal'
import { useState } from 'react'



const BUTTON_WRAPPER_STYLES: React.CSSProperties = {
  position: 'relative', 
  zIndex: 1,
  backgroundColor: 'white',
  color: 'black'
}

const OTHER_CONTENT_STYLES: React.CSSProperties ={
  position: 'relative',
  zIndex: 2,
  backgroundColor: 'red',
  padding: '10px'
}

const MAIN_CONTAINER_STYLE: React.CSSProperties ={
  display: 'flex',
  alignItems: "center",
  flexDirection: 'column'
}


export default function page() {

  const [isOpen, setIsOpen] = useState<boolean>(false);


  return (
    <div style={MAIN_CONTAINER_STYLE}>
      <div style={BUTTON_WRAPPER_STYLES}>
        <button onClick={() => setIsOpen(true)}>Open Modal</button>
        <Modal open={isOpen} onClose={() => setIsOpen(false)}>
          Funcy modal
        </Modal>
      </div>

      <div style={OTHER_CONTENT_STYLES}>Other content</div>
    </div>

    
  )
}

