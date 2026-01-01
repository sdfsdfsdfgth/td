import { TrendingUp, TrendingDown, Target, DollarSign } from 'lucide-react';
import { Card } from './ui/card';

interface ActiveTradePanelProps {
  direction: 'long' | 'short';
  entry: number;
  stop: number;
  target1: number;
  target2: number;
  rMultiple: number;
  positionSizeDollar: number;
  positionSizePercent: number;
  slippage: number;
  spread: number;
}

export function ActiveTradePanel({
  direction,
  entry,
  stop,
  target1,
  target2,
  rMultiple,
  positionSizeDollar,
  positionSizePercent,
  slippage,
  spread
}: ActiveTradePanelProps) {
  const Icon = direction === 'long' ? TrendingUp : TrendingDown;
  const directionColor = direction === 'long' ? 'text-green-600' : 'text-red-600';
  const bgColor = direction === 'long' ? 'bg-green-500/10' : 'bg-red-500/10';
  const borderColor = direction === 'long' ? 'border-green-500/50' : 'border-red-500/50';

  return (
    <Card className={`${bgColor} ${borderColor} border-2 p-6`}>
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center gap-3">
          <Icon className={`${directionColor} size-8`} />
          <div>
            <h3 className={directionColor}>{direction.toUpperCase()} POSITION ACTIVE</h3>
            <p className="text-muted-foreground text-sm mt-1">R-Multiple: {rMultiple.toFixed(1)}R</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-muted-foreground text-sm">Position Size</p>
          <p>${positionSizeDollar.toLocaleString()}</p>
          <p className="text-muted-foreground text-sm">({positionSizePercent}% of portfolio)</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-muted-foreground text-sm mb-1">Entry</p>
          <p className="text-xl">${entry.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-muted-foreground text-sm mb-1">Stop Loss</p>
          <p className="text-xl text-red-600">${stop.toFixed(2)}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-muted-foreground text-sm mb-1 flex items-center gap-1">
            <Target className="size-3" />
            Target 1
          </p>
          <p className="text-green-600">${target1.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-muted-foreground text-sm mb-1 flex items-center gap-1">
            <Target className="size-3" />
            Target 2
          </p>
          <p className="text-green-600">${target2.toFixed(2)}</p>
        </div>
      </div>

      <div className="border-t pt-4">
        <p className="text-muted-foreground text-sm mb-2">Cost Assumptions</p>
        <div className="flex gap-6">
          <div>
            <span className="text-muted-foreground text-sm">Slippage: </span>
            <span>{slippage}%</span>
          </div>
          <div>
            <span className="text-muted-foreground text-sm">Spread: </span>
            <span>${spread.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
