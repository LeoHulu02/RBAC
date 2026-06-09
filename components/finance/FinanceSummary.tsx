import { DollarSign, Percent, TrendingDown, TrendingUp } from "lucide-react";

import { StatsCard } from "@/components/dashboard/StatsCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import finance from "@/data/finance.json";
import { formatCurrency } from "@/lib/utils";
import type { FinanceSummary as FinanceSummaryType } from "@/types/finance";

const financeRows = finance as FinanceSummaryType[];
const latest = financeRows.at(-1) ?? financeRows[0];

export function FinanceSummary() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Revenue"
          value={formatCurrency(latest.revenue)}
          helper={latest.period}
          icon={TrendingUp}
        />
        <StatsCard
          title="Expenses"
          value={formatCurrency(latest.expenses)}
          helper="Operational expense"
          icon={TrendingDown}
        />
        <StatsCard
          title="Net Profit"
          value={formatCurrency(latest.netProfit)}
          helper="After expense"
          icon={DollarSign}
        />
        <StatsCard
          title="Budget Used"
          value={`${latest.budgetUtilization}%`}
          helper="Current utilization"
          icon={Percent}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Finance Report</CardTitle>
          <CardDescription>Restricted data visible only to administrator role.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <THead>
              <TR>
                <TH>Period</TH>
                <TH>Revenue</TH>
                <TH>Expenses</TH>
                <TH>Net Profit</TH>
                <TH>Budget Used</TH>
              </TR>
            </THead>
            <TBody>
              {financeRows.map((row) => (
                <TR key={row.period}>
                  <TD className="font-medium text-slate-950">{row.period}</TD>
                  <TD>{formatCurrency(row.revenue)}</TD>
                  <TD>{formatCurrency(row.expenses)}</TD>
                  <TD>{formatCurrency(row.netProfit)}</TD>
                  <TD>{row.budgetUtilization}%</TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
