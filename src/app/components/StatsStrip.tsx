import { TrendingUp, TrendingDown, Activity, Shield } from 'lucide-react';

interface Stat {
  label: string;
  value: string;
  change?: number;
  icon: 'trending-up' | 'trending-down' | 'activity' | 'shield';
  highlight?: boolean;
}

interface StatsStripProps {
  todayPnL: number;
  weekPnL: number;
  currentStreak: number;
  remainingRiskBudget: number;
  maxRiskBudget: number;
}

export function StatsStrip({ todayPnL, weekPnL, currentStreak, remainingRiskBudget, maxRiskBudget }: StatsStripProps) {
  const riskUsedPercent = ((maxRiskBudget - remainingRiskBudget) / maxRiskBudget) * 100;
  const canTrade = remainingRiskBudget > 0;
  
  const stats: Stat[] = [
    {
      label: 'Today P&L',
      value: `$${todayPnL >= 0 ? '+' : ''}${todayPnL.toLocaleString()}`,
      change: todayPnL,
      icon: todayPnL >= 0 ? 'trending-up' : 'trending-down'
    },
    {
      label: 'Week P&L',
      value: `$${weekPnL >= 0 ? '+' : ''}${weekPnL.toLocaleString()}`,
      change: weekPnL,
      icon: weekPnL >= 0 ? 'trending-up' : 'trending-down'
    },
    {
      label: 'Streak',
      value: `${currentStreak >= 0 ? '+' : ''}${currentStreak}`,
      icon: 'activity',
      highlight: Math.abs(currentStreak) >= 3
    },
    {
      label: 'Risk Budget',
      value: `${remainingRiskBudget.toFixed(1)}% / ${maxRiskBudget}%`,
      icon: 'shield',
      highlight: !canTrade
    }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'trending-up': return TrendingUp;
      case 'trending-down': return TrendingDown;
      case 'activity': return Activity;
      case 'shield': return Shield;
      default: return Activity;
    }
  };

  return (
    <div className="grid grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = getIcon(stat.icon);
        const isPositive = stat.change === undefined || stat.change >= 0;
        const color = stat.highlight 
          ? (stat.label === 'Risk Budget' && !canTrade ? 'text-red-600' : 'text-yellow-600')
          : isPositive ? 'text-green-600' : 'text-red-600';
        
        return (
          <div key={index} className="bg-card border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Icon className={`${color} size-4`} />
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
            <p className={`text-2xl ${color}`}>{stat.value}</p>
            {stat.label === 'Risk Budget' && (
              <div className="mt-2">
                <div className="bg-muted h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${riskUsedPercent >= 100 ? 'bg-red-500' : riskUsedPercent >= 80 ? 'bg-yellow-500' : 'bg-green-500'}`}
                    style={{ width: `${Math.min(riskUsedPercent, 100)}%` }}
                  />
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {canTrade ? 'Can trade' : 'Daily limit reached'}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
