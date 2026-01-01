import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';

interface BacktestConsistencyBadgeProps {
  setupName: string;
  historicalTrades: number;
  historicalExpectancy: number;
  recentExpectancy: number;
  volatilityMatch: boolean;
  timeOfDayMatch: boolean;
  isAligned: boolean;
}

export function BacktestConsistencyBadge({
  setupName,
  historicalTrades,
  historicalExpectancy,
  recentExpectancy,
  volatilityMatch,
  timeOfDayMatch,
  isAligned
}: BacktestConsistencyBadgeProps) {
  return (
    <Card className={`p-4 ${isAligned ? 'bg-green-500/5 border-green-500/30' : 'bg-yellow-500/5 border-yellow-500/30'}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {isAligned ? (
            <CheckCircle className="size-5 text-green-600" />
          ) : (
            <AlertTriangle className="size-5 text-yellow-600" />
          )}
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm">Backtest Consistency</span>
              <Badge variant={isAligned ? 'default' : 'outline'} className="text-xs">
                {isAligned ? 'ALIGNED' : 'DEVIATION'}
              </Badge>
            </div>
            <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
              <div>
                <span className="text-foreground">{setupName}</span>: {historicalTrades} trades
              </div>
              <div className="h-3 w-px bg-border" />
              <div className="flex items-center gap-1">
                <TrendingUp className="size-3" />
                {historicalExpectancy.toFixed(2)}R historical
              </div>
              <div className="h-3 w-px bg-border" />
              <div>
                {recentExpectancy.toFixed(2)}R last 30 days
              </div>
            </div>
            <div className="flex items-center gap-3 mt-2 text-xs">
              <div className="flex items-center gap-1">
                {volatilityMatch ? (
                  <CheckCircle className="size-3 text-green-600" />
                ) : (
                  <AlertTriangle className="size-3 text-yellow-600" />
                )}
                <span className={volatilityMatch ? 'text-green-600' : 'text-yellow-600'}>
                  Volatility {volatilityMatch ? 'match' : 'mismatch'}
                </span>
              </div>
              <div className="flex items-center gap-1">
                {timeOfDayMatch ? (
                  <CheckCircle className="size-3 text-green-600" />
                ) : (
                  <AlertTriangle className="size-3 text-yellow-600" />
                )}
                <span className={timeOfDayMatch ? 'text-green-600' : 'text-yellow-600'}>
                  Time-of-day {timeOfDayMatch ? 'match' : 'mismatch'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
