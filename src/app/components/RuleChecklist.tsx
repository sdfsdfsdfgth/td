import { CircleCheck, CircleX } from 'lucide-react';
import { Card } from './ui/card';

export interface Rule {
  id: string;
  name: string;
  passed: boolean;
  detail?: string;
}

interface RuleChecklistProps {
  rules: Rule[];
}

export function RuleChecklist({ rules }: RuleChecklistProps) {
  const passedCount = rules.filter(r => r.passed).length;
  
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3>Rule Checklist</h3>
        <span className="text-sm text-muted-foreground">
          {passedCount}/{rules.length} passed
        </span>
      </div>
      
      <div className="space-y-3">
        {rules.map((rule) => {
          const Icon = rule.passed ? CircleCheck : CircleX;
          const textColor = rule.passed ? 'text-green-600' : 'text-red-600';
          const bgColor = rule.passed ? 'bg-green-500/10' : 'bg-red-500/10';
          
          return (
            <div key={rule.id} className={`${bgColor} p-3 rounded-lg flex items-start gap-3`}>
              <Icon className={`${textColor} size-5 mt-0.5 flex-shrink-0`} />
              <div className="flex-1">
                <p className={textColor}>{rule.name}</p>
                {rule.detail && (
                  <p className="text-sm text-muted-foreground mt-1">{rule.detail}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
