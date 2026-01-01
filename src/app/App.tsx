import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { DecisionCard, DecisionState } from './components/DecisionCard';
import { ActiveTradePanel } from './components/ActiveTradePanel';
import { RuleChecklist, Rule } from './components/RuleChecklist';
import { RejectionReasons, RejectionReason } from './components/RejectionReasons';
import { StatsStrip } from './components/StatsStrip';
import { TradingChart } from './components/TradingChart';
import { BacktestView } from './components/BacktestView';
import { ExploreView } from './components/ExploreView';
import { RiskJournalView } from './components/RiskJournalView';
import { BotAuthorityPanel, AuthorityMode } from './components/BotAuthorityPanel';
import { ExecutionReadinessPanel } from './components/ExecutionReadinessPanel';
import { KillSwitchBanner } from './components/KillSwitchBanner';
import { BacktestConsistencyBadge } from './components/BacktestConsistencyBadge';
import { ThemeToggle } from './components/ThemeToggle';
import { Activity } from 'lucide-react';

// Mock data for Live screen
const generateChartData = () => {
  const data = [];
  const basePrice = 150;
  for (let i = 0; i < 30; i++) {
    const time = `${9 + Math.floor(i / 6)}:${(i % 6) * 10}`;
    const random = Math.random() * 5 - 2.5;
    const price = basePrice + i * 0.3 + random;
    
    data.push({
      time,
      price: price,
      ema20: basePrice + i * 0.25,
      ema50: basePrice + i * 0.15,
      vwap: basePrice + i * 0.2,
      volume: Math.floor(50000 + Math.random() * 50000),
      fvg: i === 15 ? { low: price - 0.5, high: price + 0.5 } : undefined
    });
  }
  return data;
};

const liveRules: Rule[] = [
  { id: '1', name: 'Price above EMA 20', passed: true, detail: '$151.20 > $150.80' },
  { id: '2', name: 'EMA 20 above EMA 50', passed: true, detail: 'Uptrend confirmed' },
  { id: '3', name: 'Volume above average', passed: true, detail: '1.2M vs 900K avg' },
  { id: '4', name: 'VWAP alignment', passed: true, detail: 'Price holding above VWAP' },
  { id: '5', name: 'FVG present', passed: false, detail: 'No clear gap detected' },
  { id: '6', name: 'Trend filter (4H)', passed: true, detail: 'Higher highs confirmed' },
  { id: '7', name: 'No major news window', passed: true, detail: 'Next event: 2:00 PM' },
  { id: '8', name: 'Volatility match', passed: false, detail: 'ATR too low (below 0.8%)' }
];

const rejectionReasons: RejectionReason[] = [
  { message: 'Volatility mismatch: Current ATR (0.6%) below required threshold (0.8%)', level: 'primary' },
  { message: 'No Fair Value Gap detected in recent price action', level: 'secondary' }
];

// Mock data for new features
const botAuthorityMode: AuthorityMode = 'bot-confirm';
const botConfidence = 0.71;
const ruleCompliance = { passed: 6, total: 8 };

const executionReadiness = {
  spread: 0.02,
  spreadThreshold: 0.03,
  liquidity: 'high' as const,
  slippageEstimate: 0.05,
  minutesToNews: null,
  orderType: 'Limit Order (IOC)',
  isReady: true
};

const killSwitchActive = false;
const killSwitchData = {
  reason: 'cooldown' as const,
  message: 'Maximum daily loss limit approached. Trading paused for 30 minutes.',
  cooldownEndsAt: new Date(Date.now() + 15 * 60 * 1000)
};

const backtestConsistency = {
  setupName: 'EMA Crossover + FVG',
  historicalTrades: 412,
  historicalExpectancy: 1.32,
  recentExpectancy: 1.28,
  volatilityMatch: true,
  timeOfDayMatch: true,
  isAligned: true
};

const behaviorStats = [
  { tag: 'confident', trades: 45, avgPnL: 127.30, winRate: 68.9 },
  { tag: 'impulsive', trades: 23, avgPnL: -42.10, winRate: 34.8 },
  { tag: 'morning-session', trades: 67, avgPnL: 98.50, winRate: 61.2 },
  { tag: 'afternoon-session', trades: 34, avgPnL: 45.20, winRate: 52.9 }
];

const driftData = {
  currentExpectancy: 1.28,
  baselineExpectancy: 1.45,
  driftThreshold: 20,
  rollingPeriod: '30 days',
  isDegraded: false
};

// Mock data for Backtest
const generateEquityData = () => {
  const data = [];
  let equity = 10000;
  let peak = 10000;
  
  for (let i = 0; i < 60; i++) {
    const change = (Math.random() - 0.45) * 200;
    equity += change;
    peak = Math.max(peak, equity);
    const drawdown = ((peak - equity) / peak) * 100;
    
    data.push({
      date: `Day ${i + 1}`,
      equity: Math.round(equity),
      drawdown: -Math.abs(drawdown)
    });
  }
  return data;
};

const backtestTrades = [
  {
    id: 1,
    date: '2026-01-01 09:30',
    direction: 'long' as const,
    pnl: 145.50,
    rMultiple: 2.5,
    mfe: 3.2,
    mae: -0.8,
    regime: { timeOfDay: 'Morning', volatility: 'High', trend: 'Uptrend' }
  },
  {
    id: 2,
    date: '2026-01-01 14:15',
    direction: 'short' as const,
    pnl: -58.20,
    rMultiple: -1.0,
    mfe: 0.5,
    mae: -1.2,
    regime: { timeOfDay: 'Afternoon', volatility: 'Medium', trend: 'Sideways' }
  },
  {
    id: 3,
    date: '2025-12-31 10:45',
    direction: 'long' as const,
    pnl: 203.80,
    rMultiple: 3.5,
    mfe: 4.1,
    mae: -0.5,
    regime: { timeOfDay: 'Morning', volatility: 'High', trend: 'Uptrend' }
  }
];

// Mock data for Explore
const initialRuleConfigs = [
  {
    id: 'ema-trend',
    name: 'EMA Trend Filter',
    enabled: true,
    type: 'boolean' as const,
    description: 'Require EMA 20 > EMA 50 for long trades'
  },
  {
    id: 'ema-period',
    name: 'EMA 20 Period',
    enabled: true,
    type: 'number' as const,
    value: 20,
    min: 10,
    max: 50,
    description: 'Period for fast EMA'
  },
  {
    id: 'volume-filter',
    name: 'Volume Filter',
    enabled: true,
    type: 'boolean' as const,
    description: 'Require volume above 20-day average'
  },
  {
    id: 'vwap-filter',
    name: 'VWAP Filter',
    enabled: true,
    type: 'boolean' as const,
    description: 'Require price above VWAP for longs'
  },
  {
    id: 'atr-threshold',
    name: 'ATR Volatility Threshold',
    enabled: true,
    type: 'number' as const,
    value: 8,
    min: 5,
    max: 15,
    description: 'Minimum ATR in basis points (0.1% increments)'
  }
];

// Mock data for Risk/Journal
const riskLimits = [
  { name: 'Daily Loss', current: 125, max: 500, unit: '$' },
  { name: 'Open Positions', current: 1, max: 3, unit: '' },
  { name: 'Position Size', current: 1.8, max: 2.0, unit: '%' }
];

const journalEntries = [
  {
    id: 1,
    date: '2026-01-01',
    direction: 'long' as const,
    pnl: 145.50,
    notes: 'Perfect setup with FVG support. Took partial profit at T1, held rest to T2.',
    tags: ['morning-session', 'fvg-trade', 'trend-following'],
    emotional: 'confident' as const
  },
  {
    id: 2,
    date: '2026-01-01',
    direction: 'short' as const,
    pnl: -58.20,
    notes: 'Entered too early before confirmation. Need to wait for volume spike.',
    tags: ['afternoon-session', 'false-signal', 'lesson-learned'],
    emotional: 'impulsive' as const
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('live');
  const [decisionState] = useState<DecisionState>('setup-forming');
  const [hasActiveTrade] = useState(false);
  const [ruleConfigs, setRuleConfigs] = useState(initialRuleConfigs);

  const chartData = generateChartData();
  const equityData = generateEquityData();

  const handleToggleRule = (id: string) => {
    setRuleConfigs(prev => 
      prev.map(rule => 
        rule.id === id ? { ...rule, enabled: !rule.enabled } : rule
      )
    );
  };

  const handleChangeValue = (id: string, value: number) => {
    setRuleConfigs(prev => 
      prev.map(rule => 
        rule.id === id && rule.type === 'number' ? { ...rule, value } : rule
      )
    );
  };

  const handleInspectTrade = (trade: any) => {
    console.log('Inspecting trade:', trade);
    // In a real app, this would open a modal with detailed trade analysis
  };

  const handleAddJournalEntry = (entry: any) => {
    console.log('Adding journal entry:', entry);
    // In a real app, this would save to database
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Activity className="size-8 text-primary" />
            <div>
              <h1>Trading Dashboard</h1>
              <p className="text-sm text-muted-foreground">Brutal clarity. Zero hidden assumptions.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Live Market Data</p>
              <p className="text-xl">SPY @ $151.20</p>
            </div>
            <ThemeToggle />
          </div>
        </div>

        {/* Main Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="live">Live</TabsTrigger>
            <TabsTrigger value="backtest">Backtest</TabsTrigger>
            <TabsTrigger value="explore">Explore</TabsTrigger>
            <TabsTrigger value="risk">Risk & Journal</TabsTrigger>
          </TabsList>

          {/* Live Tab */}
          <TabsContent value="live" className="space-y-6 mt-6">
            {/* Stats Strip */}
            <StatsStrip 
              todayPnL={145.50}
              weekPnL={387.30}
              currentStreak={2}
              remainingRiskBudget={3.75}
              maxRiskBudget={5.0}
            />

            {/* Decision Card */}
            <DecisionCard 
              state={decisionState}
              timestamp={new Date().toLocaleString()}
            />

            {/* Active Trade Panel (shown when trade is active) */}
            {hasActiveTrade && (
              <ActiveTradePanel 
                direction="long"
                entry={150.20}
                stop={149.50}
                target1={151.40}
                target2={152.10}
                rMultiple={2.5}
                positionSizeDollar={2000}
                positionSizePercent={2.0}
                slippage={0.05}
                spread={0.02}
              />
            )}

            {/* Rejection Reasons (shown when no trade) */}
            {decisionState === 'no-trade' && (
              <RejectionReasons reasons={rejectionReasons} />
            )}

            <div className="grid grid-cols-3 gap-6">
              {/* Chart - takes 2 columns */}
              <div className="col-span-2">
                <TradingChart 
                  data={chartData}
                  currentPrice={151.20}
                />
              </div>

              {/* Rule Checklist - takes 1 column */}
              <div>
                <RuleChecklist rules={liveRules} />
              </div>
            </div>

            {/* Bot Authority Panel */}
            <BotAuthorityPanel 
              mode={botAuthorityMode}
              botConfidence={botConfidence}
              ruleCompliance={ruleCompliance}
            />

            {/* Execution Readiness Panel */}
            <ExecutionReadinessPanel 
              spread={executionReadiness.spread}
              spreadThreshold={executionReadiness.spreadThreshold}
              liquidity={executionReadiness.liquidity}
              slippageEstimate={executionReadiness.slippageEstimate}
              minutesToNews={executionReadiness.minutesToNews}
              orderType={executionReadiness.orderType}
              isReady={executionReadiness.isReady}
            />

            {/* Kill Switch Banner */}
            {killSwitchActive && (
              <KillSwitchBanner 
                isActive={killSwitchActive}
                reason={killSwitchData.reason}
                message={killSwitchData.message}
                cooldownEndsAt={killSwitchData.cooldownEndsAt}
              />
            )}

            {/* Backtest Consistency Badge */}
            <BacktestConsistencyBadge 
              setupName={backtestConsistency.setupName}
              historicalTrades={backtestConsistency.historicalTrades}
              historicalExpectancy={backtestConsistency.historicalExpectancy}
              recentExpectancy={backtestConsistency.recentExpectancy}
              volatilityMatch={backtestConsistency.volatilityMatch}
              timeOfDayMatch={backtestConsistency.timeOfDayMatch}
              isAligned={backtestConsistency.isAligned}
            />
          </TabsContent>

          {/* Backtest Tab */}
          <TabsContent value="backtest" className="mt-6">
            <BacktestView 
              equityData={equityData}
              metrics={{
                totalReturn: 24.5,
                maxDrawdown: -8.3,
                winRate: 58.5,
                totalTrades: 127,
                expectancy: 1.45,
                profitFactor: 1.82,
                avgTradesPerDay: 2.1
              }}
              trades={backtestTrades}
              onInspectTrade={handleInspectTrade}
              driftData={driftData}
            />
          </TabsContent>

          {/* Explore Tab */}
          <TabsContent value="explore" className="mt-6">
            <ExploreView 
              rules={ruleConfigs}
              onToggleRule={handleToggleRule}
              onChangeValue={handleChangeValue}
              overfitWarning={false}
              outOfSamplePerformance={{
                inSample: 28.3,
                outOfSample: 22.7,
                degradation: 19.8
              }}
            />
          </TabsContent>

          {/* Risk & Journal Tab */}
          <TabsContent value="risk" className="mt-6">
            <RiskJournalView 
              limits={riskLimits}
              journalEntries={journalEntries}
              onAddEntry={handleAddJournalEntry}
              behaviorStats={behaviorStats}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}