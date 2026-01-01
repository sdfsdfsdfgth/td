import { CircleCheck, TriangleAlert, CircleX } from 'lucide-react';
import { Card } from './ui/card';

export type DecisionState = 'no-trade' | 'setup-forming' | 'take-trade';

interface DecisionCardProps {
  state: DecisionState;
  timestamp: string;
}

export function DecisionCard({ state, timestamp }: DecisionCardProps) {
  const configs = {
    'no-trade': {
      icon: CircleX,
      title: 'No Trade',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/50',
      textColor: 'text-red-600',
      iconColor: 'text-red-600'
    },
    'setup-forming': {
      icon: TriangleAlert,
      title: 'Setup Forming',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/50',
      textColor: 'text-yellow-600',
      iconColor: 'text-yellow-600'
    },
    'take-trade': {
      icon: CircleCheck,
      title: 'Take Trade Now',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/50',
      textColor: 'text-green-600',
      iconColor: 'text-green-600'
    }
  };

  const config = configs[state];
  const Icon = config.icon;

  return (
    <Card className={`${config.bgColor} ${config.borderColor} border-2 p-8 transition-all`}>
      <div className="flex items-center justify-center gap-6">
        <Icon className={`${config.iconColor} size-20`} strokeWidth={2} />
        <div>
          <h1 className={`${config.textColor} tracking-tight`}>{config.title}</h1>
          <p className="text-muted-foreground text-sm mt-2">{timestamp}</p>
        </div>
      </div>
    </Card>
  );
}
