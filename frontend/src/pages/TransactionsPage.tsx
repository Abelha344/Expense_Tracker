import { DateFilterBar } from '../components/dashboard/DateFilterBar';
import { TransactionsTable } from '../components/transactions/TransactionsTable';

export function TransactionsPage() {
  return (
    <div className="space-y-6">
      <DateFilterBar />
      <TransactionsTable />
    </div>
  );
}
