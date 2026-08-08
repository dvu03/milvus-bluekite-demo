import React, { useEffect } from 'react';

export default function Toast({ toasts, onDismiss }) {
  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <ToastItem 
          key={toast.id} 
          toast={toast} 
          onDismiss={onDismiss} 
        />
      ))}
    </div>
  );
}

function ToastItem({ toast, onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(toast.id);
    }, 3000);

    return () => clearTimeout(timer);
  }, [toast, onDismiss]);

  return (
    <div className="toast-item animate-fade-in" onClick={() => onDismiss(toast.id)}>
      <span className="toast-icon">
        {toast.type === 'success' ? '✓' : '♥'}
      </span>
      <span className="toast-text">{toast.message}</span>
    </div>
  );
}
