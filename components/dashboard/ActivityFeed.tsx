import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import auditLogs from "@/data/audit.json";
import { formatDate } from "@/lib/utils";
import type { AuditLog } from "@/types/finance";

const logs = auditLogs as AuditLog[];

const severityVariant = {
  info: "secondary",
  warning: "warning",
  success: "success",
} as const;

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest operational and access-control events.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
        {logs.map((log) => (
          <div key={log.id} className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-900">{log.action}</p>
              <p className="text-xs text-slate-500">
                {log.actor} · {log.target} · {formatDate(log.timestamp)}
              </p>
            </div>
            <Badge variant={severityVariant[log.severity]}>{log.severity}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
