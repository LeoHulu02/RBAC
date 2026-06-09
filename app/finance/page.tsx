import { FinanceSummary } from "@/components/finance/FinanceSummary";
import { DashboardLayout } from "@/components/layout/DashboardLayout";

export default function FinancePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-950">Finance</h2>
          <p className="mt-1 text-sm text-slate-500">
            Restricted financial report module for administrator access only.
          </p>
        </div>
        <FinanceSummary />
      </div>
    </DashboardLayout>
  );
}
