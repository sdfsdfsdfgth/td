import { AlertTriangle, Pause, Timer } from 'lucide-react';

interface KillSwitchBannerProps {
  isActive: boolean;
  reason: 'paused' | 'cooldown' | 'risk-limit';
  message: string;
  cooldownEndsAt?: Date;
}

export function KillSwitchBanner({ isActive, reason, message, cooldownEndsAt }: KillSwitchBannerProps) {
  if (!isActive) return null;

  const getTimeRemaining = () => {
    if (!cooldownEndsAt) return null;
    const now = new Date();
    const diff = cooldownEndsAt.getTime() - now.getTime();
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const config = {
    paused: {
      icon: Pause,
      title: 'BOT PAUSED',
      bgColor: 'bg-red-600',
      iconColor: 'text-white'
    },
    cooldown: {
      icon: Timer,
      title: 'COOLDOWN ACTIVE',
      bgColor: 'bg-orange-600',
      iconColor: 'text-white'
    },
    'risk-limit': {
      icon: AlertTriangle,
      title: 'RISK LIMIT REACHED',
      bgColor: 'bg-red-700',
      iconColor: 'text-white'
    }
  };

  const cfg = config[reason];
  const Icon = cfg.icon;
  const timeRemaining = getTimeRemaining();

  return (
    <div className={`${cfg.bgColor} text-white p-6 rounded-lg shadow-lg border-4 border-red-800 animate-pulse`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Icon className={`${cfg.iconColor} size-10`} strokeWidth={2.5} />
          <div>
            <h2 className="text-white tracking-wide">{cfg.title}</h2>
            <p className="text-white/90 mt-1">{message}</p>
          </div>
        </div>
        {timeRemaining && (
          <div className="text-right">
            <p className="text-sm text-white/80">Time remaining</p>
            <p className="text-3xl tabular-nums tracking-tight">{timeRemaining}</p>
          </div>
        )}
      </div>
    </div>
  );
}
