import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Bot, User, UserCheck } from 'lucide-react';

export type AuthorityMode = 'bot-only' | 'bot-confirm' | 'human-only';

interface BotAuthorityPanelProps {
  mode: AuthorityMode;
  botConfidence: number; // 0-1
  ruleCompliance: { passed: number; total: number };
}

export function BotAuthorityPanel({ mode, botConfidence, ruleCompliance }: BotAuthorityPanelProps) {
  const modeConfig = {
    'bot-only': {
      icon: Bot,
      label: 'Bot-Only',
      color: 'bg-purple-500/10 border-purple-500/50 text-purple-600',
      description: 'Fully automated execution'
    },
    'bot-confirm': {
      icon: UserCheck,
      label: 'Bot + Human Confirm',
      color: 'bg-blue-500/10 border-blue-500/50 text-blue-600',
      description: 'Bot signals, human confirms'
    },
    'human-only': {
      icon: User,
      label: 'Human-Only',
      color: 'bg-gray-500/10 border-gray-500/50 text-gray-600',
      description: 'Manual decision making'
    }
  };

  const config = modeConfig[mode];
  const Icon = config.icon;
  const confidencePercent = (botConfidence * 100).toFixed(0);
  const compliancePercent = ((ruleCompliance.passed / ruleCompliance.total) * 100).toFixed(0);

  return (
    <Card className={`${config.color} border-2 p-4`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Icon className="size-5" />
          <div>
            <div className="flex items-center gap-2">
              <span>{config.label}</span>
              <Badge variant="outline" className="text-xs">
                {config.description}
              </Badge>
            </div>
            <div className="flex items-center gap-4 mt-2 text-sm">
              <div>
                <span className="text-muted-foreground">Bot confidence: </span>
                <span className={confidencePercent >= '70' ? 'text-green-600' : 'text-yellow-600'}>
                  {confidencePercent}%
                </span>
              </div>
              <div className="h-4 w-px bg-border" />
              <div>
                <span className="text-muted-foreground">Rule compliance: </span>
                <span className={ruleCompliance.passed === ruleCompliance.total ? 'text-green-600' : 'text-yellow-600'}>
                  {ruleCompliance.passed}/{ruleCompliance.total}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
