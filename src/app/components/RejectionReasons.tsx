import { TriangleAlert, XCircle, AlertCircle } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

export type RejectionLevel = 'primary' | 'secondary';

export interface RejectionReason {
  message: string;
  level: RejectionLevel;
}

interface RejectionReasonsProps {
  reasons: RejectionReason[];
}

export function RejectionReasons({ reasons }: RejectionReasonsProps) {
  if (reasons.length === 0) return null;
  
  const primaryReasons = reasons.filter(r => r.level === 'primary');
  const secondaryReasons = reasons.filter(r => r.level === 'secondary');

  return (
    <Card className="p-6 bg-red-500/5 border-red-500/20">
      <div className="flex items-center gap-3 mb-4">
        <TriangleAlert className="text-red-600 size-5" />
        <h3 className="text-red-600">Trade Rejected</h3>
        <Badge variant="destructive" className="ml-auto">
          {primaryReasons.length} Primary • {secondaryReasons.length} Secondary
        </Badge>
      </div>
      
      {primaryReasons.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <XCircle className="size-4 text-red-600" />
            <p className="text-sm text-red-600">Primary Blocks (Critical)</p>
          </div>
          <div className="space-y-2">
            {primaryReasons.map((reason, index) => (
              <div key={index} className="flex items-start gap-2 p-3 bg-red-500/10 rounded-lg border border-red-500/20">
                <span className="text-red-600 mt-1">●</span>
                <p className="text-foreground">{reason.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {secondaryReasons.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="size-4 text-yellow-600" />
            <p className="text-sm text-yellow-600">Secondary Blocks (Warning)</p>
          </div>
          <div className="space-y-2">
            {secondaryReasons.map((reason, index) => (
              <div key={index} className="flex items-start gap-2 p-2 bg-yellow-500/5 rounded-lg border border-yellow-500/20">
                <span className="text-yellow-600 mt-1">•</span>
                <p className="text-muted-foreground">{reason.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
}