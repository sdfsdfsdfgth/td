import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingDown, TrendingUp, Minus } from 'lucide-react';

interface BotDriftIndicatorProps {
  currentExpectancy: number;
  baselineExpectancy: number;
  driftThreshold: number; // percentage (e.g., 20 means 20% below baseline)
  rollingPeriod: string;
  isDegraded: boolean;
}

export function BotDriftIndicator({
  currentExpectancy,
  baselineExpectancy,
  driftThreshold,
  rollingPeriod,
  isDegraded
}: BotDriftIndicatorProps) {
  const percentChange = ((currentExpectancy - baselineExpectancy) / baselineExpectancy) * 100;
  const isImproving = percentChange > 5;
  const isStable = percentChange >= -5 && percentChange <= 5;

  const Icon = isImproving ? TrendingUp : isDegraded ? TrendingDown : Minus;
  const statusColor = isImproving ? 'text-green-600' : isDegraded ? 'text-red-600' : 'text-blue-600';
  const bgColor = isImproving ? 'bg-green-500/5 border-green-500/30' : isDegraded ? 'bg-red-500/5 border-red-500/30' : 'bg-blue-500/5 border-blue-500/30';

  return (
    <Card className={`p-4 ${bgColor}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Icon className={`size-5 ${statusColor}`} />
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm">Bot Performance Drift</span>
              <Badge 
                variant={isDegraded ? 'destructive' : isImproving ? 'default' : 'outline'}
                className="text-xs"
              >
                {isDegraded ? 'DEGRADED' : isImproving ? 'IMPROVING' : 'STABLE'}
              </Badge>
            </div>
            <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
              <div>
                Baseline: <span className="text-foreground">{baselineExpectancy.toFixed(2)}R</span>
              </div>
              <div className="h-3 w-px bg-border" />
              <div>
                Current ({rollingPeriod}): <span className={statusColor}>{currentExpectancy.toFixed(2)}R</span>
              </div>
              <div className="h-3 w-px bg-border" />
              <div className={statusColor}>
                {percentChange >= 0 ? '+' : ''}{percentChange.toFixed(1)}%
              </div>
            </div>
            {isDegraded && (
              <p className="text-xs text-red-600 mt-2">
                ⚠ Performance dropped below {driftThreshold}% threshold. Review strategy assumptions.
              </p>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
