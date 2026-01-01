import { Card } from './ui/card';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { TriangleAlert } from 'lucide-react';

interface RuleConfig {
  id: string;
  name: string;
  enabled: boolean;
  type: 'boolean' | 'number';
  value?: number;
  min?: number;
  max?: number;
  description: string;
}

interface ExploreViewProps {
  rules: RuleConfig[];
  onToggleRule: (id: string) => void;
  onChangeValue: (id: string, value: number) => void;
  overfitWarning: boolean;
  outOfSamplePerformance: {
    inSample: number;
    outOfSample: number;
    degradation: number;
  };
}

export function ExploreView({ 
  rules, 
  onToggleRule, 
  onChangeValue, 
  overfitWarning,
  outOfSamplePerformance 
}: ExploreViewProps) {
  return (
    <div className="space-y-6">
      {/* Overfit Warning */}
      {overfitWarning && (
        <Card className="p-4 bg-yellow-500/10 border-yellow-500/50">
          <div className="flex items-start gap-3">
            <TriangleAlert className="text-yellow-600 size-5 mt-0.5" />
            <div>
              <p className="text-yellow-600">Overfitting Risk Detected</p>
              <p className="text-sm text-muted-foreground mt-1">
                Out-of-sample performance is significantly worse than in-sample. 
                Strategy may not generalize well to new data.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Performance Comparison */}
      <Card className="p-6">
        <h3 className="mb-4">In-Sample vs Out-of-Sample Performance</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-muted-foreground mb-1">In-Sample Return</p>
            <p className="text-2xl text-green-600">+{outOfSamplePerformance.inSample.toFixed(1)}%</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Out-of-Sample Return</p>
            <p className="text-2xl text-green-600">+{outOfSamplePerformance.outOfSample.toFixed(1)}%</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Performance Degradation</p>
            <p className={`text-2xl ${outOfSamplePerformance.degradation <= 20 ? 'text-green-600' : 'text-yellow-600'}`}>
              {outOfSamplePerformance.degradation.toFixed(1)}%
            </p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-4">
          Data split: 70% in-sample (training), 30% out-of-sample (validation)
        </p>
      </Card>

      {/* Rule Configuration */}
      <Card className="p-6">
        <h3 className="mb-4">Strategy Rules Configuration</h3>
        <div className="space-y-6">
          {rules.map((rule) => (
            <div key={rule.id} className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <Label htmlFor={rule.id}>{rule.name}</Label>
                    {rule.enabled && (
                      <Badge variant="outline" className="text-xs bg-green-500/10 text-green-600">
                        Active
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{rule.description}</p>
                </div>
                
                {rule.type === 'boolean' && (
                  <Switch 
                    id={rule.id}
                    checked={rule.enabled}
                    onCheckedChange={() => onToggleRule(rule.id)}
                  />
                )}
              </div>
              
              {rule.type === 'number' && rule.enabled && (
                <div className="pl-4 border-l-2 border-muted">
                  <div className="flex items-center justify-between mb-2">
                    <Label className="text-sm text-muted-foreground">Value: {rule.value}</Label>
                    <span className="text-xs text-muted-foreground">
                      Range: {rule.min} - {rule.max}
                    </span>
                  </div>
                  <Slider
                    value={[rule.value || 0]}
                    onValueChange={([value]) => onChangeValue(rule.id, value)}
                    min={rule.min}
                    max={rule.max}
                    step={1}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Guardrails Info */}
      <Card className="p-4 bg-blue-500/5 border-blue-500/20">
        <p className="text-sm">
          <strong>Anti-Overfitting Guardrails:</strong> All strategy modifications are validated 
          against out-of-sample data. If performance degrades by more than 30%, a stability warning 
          will be displayed. Minimum sample size: 100 trades.
        </p>
      </Card>
    </div>
  );
}
