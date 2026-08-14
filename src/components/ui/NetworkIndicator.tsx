import { useState, useEffect } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

interface NetworkIndicatorProps {
  variant?: 'fixed' | 'inline';
}

export default function NetworkIndicator({ variant = 'fixed' }: NetworkIndicatorProps) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  // Simulating connection speed could be done via Performance API, simplified here
  const [isSlow, setIsSlow] = useState(false); 

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const getStatus = () => {
    if (!isOnline) return { color: 'text-red-400', bg: 'bg-red-400/10 border-red-400/30', text: 'Offline', icon: WifiOff };
    if (isSlow) return { color: 'text-amber-400', bg: 'bg-amber-400/10 border-amber-400/30', text: 'Slow Connection', icon: Wifi };
    return { color: 'text-emerald-400', bg: 'bg-emerald-400/10 border-emerald-400/30', text: 'Connected', icon: Wifi };
  };

  const status = getStatus();
  const Icon = status.icon;

  const content = (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium backdrop-blur-md ${status.bg} ${status.color}`}>
      <Icon className="w-3.5 h-3.5" />
      <span>{status.text}</span>
      {(!isOnline || isSlow) && <span className="ml-2 pl-2 border-l border-current opacity-70">Low-bandwidth mode enabled</span>}
    </div>
  );

  if (variant === 'fixed') {
    return (
      <div className="fixed top-20 right-4 z-50">
        {content}
      </div>
    );
  }

  return content;
}
