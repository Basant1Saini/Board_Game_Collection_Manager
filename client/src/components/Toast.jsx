import { useEffect } from 'react';

const Toast = ({ message, type = 'success', onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3000);
    return () => clearTimeout(t);
  }, [onClose]);

  const colors = type === 'success'
    ? 'bg-green-600 text-white'
    : 'bg-red-600 text-white';

  return (
    <div className={`fixed bottom-5 right-5 z-50 px-4 py-3 rounded shadow-lg text-sm flex items-center gap-3 ${colors}`}>
      <span>{message}</span>
      <button onClick={onClose} className="font-bold text-lg leading-none">×</button>
    </div>
  );
};

export default Toast;
