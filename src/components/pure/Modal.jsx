import { useEffect } from 'react'
import '../../styles/Modal.css'

export const Modal = ({ children, onClose, label }) => {
  useEffect(() => {
    if (!onClose) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div className="modal is-open" onClick={onClose}>
      <div
        className="modal-div"
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  )
}
