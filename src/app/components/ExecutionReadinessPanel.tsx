import { Card } from './ui/card';
import { AlertCircle, CheckCircle, Clock, DollarSign, Activity } from 'lucide-react';

interface ExecutionReadinessProps {
  spread: number;
  spreadThreshold: number;
  liquidity: 'high' | 'medium' | 'low';
  slippageEstimate: number;
  minutesToNews: number | null;
  orderType: string;
  isReady: boolean;
}

export function ExecutionReadinessPanel({
  spread,
  spreadThreshold,
  liquidity,
  slippageEstimate,
  minutesToNews,
  orderType,
  isReady
}: ExecutionReadinessProps) {
  const liquidityConfig = {
    high: { color: 'text-green-600', label: 'High' },
    medium: { color: 'text-yellow-600', label: 'Medium' },
    low: { color: 'text-red-600', label: 'Low' }
  };

  const spreadOk = spread <= spreadThreshold;
  const liquidityOk = liquidity !== 'low';
  const newsOk = minutesToNews === null || minutesToNews > 15;
  const slippageOk = slippageEstimate <= 0.1;

  return (
    <Card className={`p-4 ${isReady ? 'bg-green-500/5 border-green-500/30' : 'bg-red-500/5 border-red-500/30'}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="flex items-center gap-2">
          {isReady ? (
            <CheckCircle className="size-5 text-green-600" />
          ) : (
            <AlertCircle className="size-5 text-red-600" />
          )}
          Execution Readiness
        </h3>
        <span className={isReady ? 'text-green-600' : 'text-red-600'}>
          {isReady ? 'READY' : 'BLOCKED'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center gap-2">
          <DollarSign className={`size-4 ${spreadOk ? 'text-green-600' : 'text-red-600'}`} />
          <div>
            <p className="text-muted-foreground">Spread</p>
            <p className={spreadOk ? 'text-green-600' : 'text-red-600'}>
              ${spread.toFixed(3)} {spreadOk ? '✓' : `> $${spreadThreshold}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Activity className={`size-4 ${liquidityConfig[liquidity].color}`} />
          <div>
            <p className="text-muted-foreground">Liquidity</p>
            <p className={liquidityConfig[liquidity].color}>
              {liquidityConfig[liquidity].label} {liquidityOk ? '✓' : '⚠'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <AlertCircle className={`size-4 ${slippageOk ? 'text-green-600' : 'text-yellow-600'}`} />
          <div>
            <p className="text-muted-foreground">Slippage Est.</p>
            <p className={slippageOk ? 'text-green-600' : 'text-yellow-600'}>
              {(slippageEstimate * 100).toFixed(2)}% {slippageOk ? '✓' : '⚠'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Clock className={`size-4 ${newsOk ? 'text-green-600' : 'text-red-600'}`} />
          <div>
            <p className="text-muted-foreground">News Risk</p>
            <p className={newsOk ? 'text-green-600' : 'text-red-600'}>
              {minutesToNews === null ? 'Clear ✓' : `${minutesToNews}m ${newsOk ? '✓' : '⚠'}`}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Order Type: <span className="text-foreground">{orderType}</span>
        </p>
      </div>
    </Card>
  );
}
