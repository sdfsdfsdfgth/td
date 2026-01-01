import { Card } from './ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface BehaviorStat {
  tag: string;
  trades: number;
  avgPnL: number;
  winRate: number;
}

interface BehaviorFeedbackPanelProps {
  stats: BehaviorStat[];
}

export function BehaviorFeedbackPanel({ stats }: BehaviorFeedbackPanelProps) {
  // Sort by avgPnL to show best and worst
  const sortedStats = [...stats].sort((a, b) => b.avgPnL - a.avgPnL);
  const bestBehavior = sortedStats[0];
  const worstBehavior = sortedStats[sortedStats.length - 1];

  return (
    <Card className="p-6">
      <h3 className="mb-4">Behavioral Performance</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-green-500/5 border border-green-500/30 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="size-4 text-green-600" />
            <span className="text-sm text-green-600">Best Performance</span>
          </div>
          <p className="text-xs text-muted-foreground mb-1">Tag: <span className="text-foreground">{bestBehavior.tag}</span></p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl text-green-600">
              ${bestBehavior.avgPnL >= 0 ? '+' : ''}{bestBehavior.avgPnL.toFixed(2)}
            </p>
            <p className="text-xs text-muted-foreground">avg PnL</p>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {bestBehavior.winRate.toFixed(0)}% win rate • {bestBehavior.trades} trades
          </p>
        </div>

        <div className="p-4 bg-red-500/5 border border-red-500/30 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="size-4 text-red-600" />
            <span className="text-sm text-red-600">Worst Performance</span>
          </div>
          <p className="text-xs text-muted-foreground mb-1">Tag: <span className="text-foreground">{worstBehavior.tag}</span></p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl text-red-600">
              ${worstBehavior.avgPnL >= 0 ? '+' : ''}{worstBehavior.avgPnL.toFixed(2)}
            </p>
            <p className="text-xs text-muted-foreground">avg PnL</p>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {worstBehavior.winRate.toFixed(0)}% win rate • {worstBehavior.trades} trades
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-sm text-muted-foreground mb-2">All behavioral tags:</p>
        {sortedStats.map((stat) => (
          <div 
            key={stat.tag}
            className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
          >
            <div>
              <p className="text-sm">{stat.tag}</p>
              <p className="text-xs text-muted-foreground">{stat.trades} trades</p>
            </div>
            <div className="text-right">
              <p className={`text-sm ${stat.avgPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${stat.avgPnL >= 0 ? '+' : ''}{stat.avgPnL.toFixed(2)}
              </p>
              <p className="text-xs text-muted-foreground">{stat.winRate.toFixed(0)}% WR</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-blue-500/5 border border-blue-500/20 rounded-lg">
        <p className="text-xs text-muted-foreground">
          <strong>Insight:</strong> Focus on replicating "{bestBehavior.tag}" conditions and avoid "{worstBehavior.tag}" patterns to improve overall performance.
        </p>
      </div>
    </Card>
  );
}
