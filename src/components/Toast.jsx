import { useEffect } from 'react';
import { CheckCircle, AlertTriangle, Info, X } from 'lucide-react';


export function Toast({ id, message, type = 'info', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, 4000); // Auto close after 4 seconds

    return () => clearTimeout(timer);
  }, [id, onClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="toast-icon" size={18} />;
      case 'error':
        return <AlertTriangle className="toast-icon" size={18} />;
      case 'info':
      default:
        return <Info className="toast-icon" size={18} />;
    }
  };

  return (
    <div className={`toast ${type}`} id={`toast-${id}`}>
      <div className="toast-content">
        {getIcon()}
        <span>{message}</span>
      </div>
      <button className="toast-close" onClick={() => onClose(id)} aria-label="Close notification">
        <X size={14} />
      </button>
    </div>
  );
}

export default function ToastContainer({ toasts, removeToast }) {
  return (
    <div className="toast-container" id="toast-container-wrapper">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          id={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={removeToast}
        />
      ))}
    </div>
  );
}
