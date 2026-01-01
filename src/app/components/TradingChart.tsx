import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Area, AreaChart, Bar, BarChart } from 'recharts';
import { Card } from './ui/card';

interface ChartDataPoint {
  time: string;
  price: number;
  ema20: number;
  ema50: number;
  vwap: number;
  volume: number;
  fvg?: { low: number; high: number };
}

interface TradingChartProps {
  data: ChartDataPoint[];
  currentPrice: number;
}

export function TradingChart({ data, currentPrice }: TradingChartProps) {
  return (
    <Card className="p-6">
      <h3 className="mb-4">Price Action & Indicators</h3>
      
      <div className="space-y-6">
        {/* Price and EMAs */}
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="time" 
                className="text-xs"
                tick={{ fill: 'hsl(var(--muted-foreground))' }}
              />
              <YAxis 
                domain={['auto', 'auto']}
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
              
              {/* FVG zones */}
              {data.map((point, idx) => 
                point.fvg ? (
                  <Area
                    key={`fvg-${idx}`}
                    type="monotone"
                    dataKey={() => point.fvg!.high}
                    fill="#8b5cf6"
                    fillOpacity={0.1}
                    stroke="none"
                  />
                ) : null
              )}
              
              <Line 
                type="monotone" 
                dataKey="vwap" 
                stroke="#8b5cf6" 
                strokeWidth={2}
                dot={false}
                name="VWAP"
              />
              <Line 
                type="monotone" 
                dataKey="ema20" 
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={false}
                name="EMA 20"
              />
              <Line 
                type="monotone" 
                dataKey="ema50" 
                stroke="#f59e0b" 
                strokeWidth={2}
                dot={false}
                name="EMA 50"
              />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={false}
                name="Price"
              />
              
              <ReferenceLine 
                y={currentPrice} 
                stroke="#10b981" 
                strokeDasharray="3 3"
                label={{ value: `$${currentPrice.toFixed(2)}`, fill: '#10b981', fontSize: 12 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Volume */}
        <div className="h-[120px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis 
                dataKey="time" 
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
              <Bar dataKey="volume" fill="#6b7280" opacity={0.6} name="Volume" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-[#10b981]" />
            <span>Price</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-[#3b82f6]" />
            <span>EMA 20</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-[#f59e0b]" />
            <span>EMA 50</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-0.5 bg-[#8b5cf6]" />
            <span>VWAP</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#8b5cf6] opacity-20" />
            <span>FVG</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
