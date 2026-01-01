import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { BotDriftIndicator } from './BotDriftIndicator';

interface BacktestTrade {
  id: number;
  date: string;
  direction: 'long' | 'short';
  pnl: number;
  rMultiple: number;
  mfe: number;
  mae: number;
  regime: {
    timeOfDay: string;
    volatility: string;
    trend: string;
  };
}

interface EquityPoint {
  date: string;
  equity: number;
  drawdown: number;
}

interface BacktestViewProps {
  equityData: EquityPoint[];
  metrics: {
    totalReturn: number;
    maxDrawdown: number;
    winRate: number;
    totalTrades: number;
    expectancy: number;
    profitFactor: number;
    avgTradesPerDay: number;
  };
  trades: BacktestTrade[];
  onInspectTrade: (trade: BacktestTrade) => void;
  driftData?: {
    currentExpectancy: number;
    baselineExpectancy: number;
    driftThreshold: number;
    rollingPeriod: string;
    isDegraded: boolean;
  };
}

export function BacktestView({ equityData, metrics, trades, onInspectTrade, driftData }: BacktestViewProps) {
  return (
    <div className="space-y-6">
      {/* Bot Drift Indicator */}
      {driftData && (
        <BotDriftIndicator
          currentExpectancy={driftData.currentExpectancy}
          baselineExpectancy={driftData.baselineExpectancy}
          driftThreshold={driftData.driftThreshold}
          rollingPeriod={driftData.rollingPeriod}
          isDegraded={driftData.isDegraded}
        />
      )}

      {/* Performance Metrics */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Total Return</p>
          <p className={`text-2xl ${metrics.totalReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {metrics.totalReturn >= 0 ? '+' : ''}{metrics.totalReturn.toFixed(1)}%
          </p>
        </Card>
        
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Max Drawdown</p>
          <p className="text-2xl text-red-600">{metrics.maxDrawdown.toFixed(1)}%</p>
        </Card>
        
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Win Rate</p>
          <p className="text-2xl">{metrics.winRate.toFixed(1)}%</p>
          <p className="text-xs text-muted-foreground mt-1">n={metrics.totalTrades}</p>
        </Card>
        
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Expectancy</p>
          <p className="text-2xl text-green-600">{metrics.expectancy.toFixed(2)}R</p>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Profit Factor</p>
          <p className="text-2xl">{metrics.profitFactor.toFixed(2)}</p>
        </Card>
        
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Trade Frequency</p>
          <p className="text-2xl">{metrics.avgTradesPerDay.toFixed(1)} /day</p>
        </Card>
      </div>

      {/* Equity Curve */}
      <Card className="p-6">
        <h3 className="mb-4">Equity Curve</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={equityData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="date" 
                className="text-xs"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis 
                className="text-xs"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="equity" 
                stroke="#10b981" 
                fill="#10b981" 
                fillOpacity={0.2}
                name="Equity"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Drawdown Chart */}
      <Card className="p-6">
        <h3 className="mb-4">Drawdown</h3>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={equityData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="date" 
                className="text-xs"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis 
                className="text-xs"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="drawdown" 
                stroke="#ef4444" 
                fill="#ef4444" 
                fillOpacity={0.2}
                name="Drawdown %"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Trade List */}
      <Card className="p-6">
        <h3 className="mb-4">Trade History</h3>
        <div className="space-y-2">
          {trades.map((trade) => {
            const Icon = trade.direction === 'long' ? TrendingUp : TrendingDown;
            const directionColor = trade.direction === 'long' ? 'text-green-600' : 'text-red-600';
            const pnlColor = trade.pnl >= 0 ? 'text-green-600' : 'text-red-600';
            
            return (
              <div 
                key={trade.id} 
                className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Icon className={`${directionColor} size-5`} />
                  <div>
                    <p>{trade.date}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {trade.regime.timeOfDay}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {trade.regime.volatility}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {trade.regime.trend}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className={`${pnlColor}`}>
                      ${trade.pnl >= 0 ? '+' : ''}{trade.pnl.toFixed(2)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {trade.rMultiple.toFixed(2)}R
                    </p>
                  </div>
                  
                  <div className="text-right text-sm">
                    <p className="text-muted-foreground">MFE: <span className="text-green-600">{trade.mfe.toFixed(1)}%</span></p>
                    <p className="text-muted-foreground">MAE: <span className="text-red-600">{trade.mae.toFixed(1)}%</span></p>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => onInspectTrade(trade)}
                  >
                    Inspect
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Cost Assumptions Note */}
      <Card className="p-4 bg-blue-500/5 border-blue-500/20">
        <p className="text-sm text-muted-foreground">
          <strong>Cost Assumptions:</strong> Backtest includes realistic slippage (0.05%) and spread ($0.02) on all trades.
        </p>
      </Card>
    </div>
  );
}