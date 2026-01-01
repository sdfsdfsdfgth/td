import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Shield, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { Progress } from './ui/progress';
import { BehaviorFeedbackPanel } from './BehaviorFeedbackPanel';

interface RiskLimit {
  name: string;
  current: number;
  max: number;
  unit: string;
}

interface JournalEntry {
  id: number;
  date: string;
  direction: 'long' | 'short';
  pnl: number;
  notes: string;
  tags: string[];
  emotional: 'confident' | 'uncertain' | 'impulsive';
}

interface RiskJournalViewProps {
  limits: RiskLimit[];
  journalEntries: JournalEntry[];
  onAddEntry: (entry: Omit<JournalEntry, 'id'>) => void;
  behaviorStats?: Array<{
    tag: string;
    trades: number;
    avgPnL: number;
    winRate: number;
  }>;
}

export function RiskJournalView({ limits, journalEntries, onAddEntry, behaviorStats }: RiskJournalViewProps) {
  return (
    <div className="space-y-6">
      {/* Behavior Feedback Panel */}
      {behaviorStats && behaviorStats.length > 0 && (
        <BehaviorFeedbackPanel stats={behaviorStats} />
      )}

      {/* Risk Limits */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <Shield className="size-6 text-blue-600" />
          <h3>Risk Limits & Exposure</h3>
        </div>

        <div className="space-y-4">
          {limits.map((limit, index) => {
            const percentage = (limit.current / limit.max) * 100;
            const isWarning = percentage >= 80;
            const isDanger = percentage >= 100;
            
            return (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <Label>{limit.name}</Label>
                  <span className={`text-sm ${isDanger ? 'text-red-600' : isWarning ? 'text-yellow-600' : 'text-muted-foreground'}`}>
                    {limit.current}{limit.unit} / {limit.max}{limit.unit}
                  </span>
                </div>
                <Progress 
                  value={Math.min(percentage, 100)} 
                  className={`h-2 ${isDanger ? '[&>*]:bg-red-500' : isWarning ? '[&>*]:bg-yellow-500' : '[&>*]:bg-green-500'}`}
                />
                {isDanger && (
                  <div className="flex items-center gap-2 mt-2 text-sm text-red-600">
                    <AlertTriangle className="size-4" />
                    <span>Limit reached - No new trades allowed</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Daily Limits Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Daily Loss Limit</p>
          <p className="text-xl text-red-600">$500</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Max Position Size</p>
          <p className="text-xl">2% per trade</p>
        </Card>
        <Card className="p-4">
          <p className="text-sm text-muted-foreground mb-1">Max Open Positions</p>
          <p className="text-xl">3 concurrent</p>
        </Card>
      </div>

      {/* Trade Journal */}
      <Card className="p-6">
        <h3 className="mb-6">Trade Journal</h3>
        
        <div className="space-y-4">
          {journalEntries.map((entry) => {
            const Icon = entry.direction === 'long' ? TrendingUp : TrendingDown;
            const directionColor = entry.direction === 'long' ? 'text-green-600' : 'text-red-600';
            const pnlColor = entry.pnl >= 0 ? 'text-green-600' : 'text-red-600';
            
            const emotionalColors = {
              confident: 'bg-green-500/10 text-green-600',
              uncertain: 'bg-yellow-500/10 text-yellow-600',
              impulsive: 'bg-red-500/10 text-red-600'
            };
            
            return (
              <div key={entry.id} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Icon className={`${directionColor} size-5`} />
                    <div>
                      <p>{entry.date}</p>
                      <p className={`text-xl ${pnlColor}`}>
                        ${entry.pnl >= 0 ? '+' : ''}{entry.pnl.toFixed(2)}
                      </p>
                    </div>
                  </div>
                  
                  <Badge className={emotionalColors[entry.emotional]}>
                    {entry.emotional}
                  </Badge>
                </div>
                
                {entry.notes && (
                  <p className="text-sm text-muted-foreground">{entry.notes}</p>
                )}
                
                <div className="flex flex-wrap gap-2">
                  {entry.tags.map((tag, idx) => (
                    <Badge key={idx} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Add Entry Form */}
      <Card className="p-6">
        <h3 className="mb-4">Add Journal Entry</h3>
        <form 
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            onAddEntry({
              date: new Date().toLocaleDateString(),
              direction: formData.get('direction') as 'long' | 'short',
              pnl: parseFloat(formData.get('pnl') as string),
              notes: formData.get('notes') as string,
              tags: (formData.get('tags') as string).split(',').map(t => t.trim()),
              emotional: formData.get('emotional') as 'confident' | 'uncertain' | 'impulsive'
            });
            e.currentTarget.reset();
          }}
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="direction">Direction</Label>
              <select 
                id="direction" 
                name="direction" 
                className="w-full mt-1 px-3 py-2 border rounded-md bg-background"
                required
              >
                <option value="long">Long</option>
                <option value="short">Short</option>
              </select>
            </div>
            
            <div>
              <Label htmlFor="pnl">P&L ($)</Label>
              <Input 
                id="pnl" 
                name="pnl" 
                type="number" 
                step="0.01" 
                placeholder="0.00"
                required
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor="emotional">Emotional State</Label>
            <select 
              id="emotional" 
              name="emotional" 
              className="w-full mt-1 px-3 py-2 border rounded-md bg-background"
              required
            >
              <option value="confident">Confident</option>
              <option value="uncertain">Uncertain</option>
              <option value="impulsive">Impulsive</option>
            </select>
          </div>
          
          <div>
            <Label htmlFor="tags">Tags (comma separated)</Label>
            <Input 
              id="tags" 
              name="tags" 
              placeholder="e.g., morning-session, breakout, news-driven"
            />
          </div>
          
          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea 
              id="notes" 
              name="notes" 
              placeholder="What went well? What could be improved?"
              rows={3}
            />
          </div>
          
          <Button type="submit" className="w-full">
            Add Entry
          </Button>
        </form>
      </Card>
    </div>
  );
}