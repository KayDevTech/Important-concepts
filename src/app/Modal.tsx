import React from 'react'
import ReactDOM from 'react-dom'

const MODAL_STYLES: React.CSSProperties = {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: '#fff',
    padding: '50px',
    color: 'black',
    zIndex: 1000
}

const OVERLAY: React.CSSProperties = {
    position: 'fixed',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    backgroundColor: 'rgba(0,0,0, .7)',
    zIndex: 1000
}

interface modalProps {
    children?: any
    open?: boolean
    onClose?: () => void
}

export default function Modal({ open, children, onClose }: modalProps) {
    if (!open) return null
  const portalRoot = document.getElementById('portal')
  if (!portalRoot) return null
  return ReactDOM.createPortal(
    <div style={OVERLAY}>
        <div style={MODAL_STYLES}>
        <button onClick={onClose}>Close Modal</button>
        { children }
        </div>

    </div>, 
     portalRoot
  )
}
