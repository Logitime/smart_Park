import { TransactionsTable } from '@/components/transactions/transactions-table';

export default function TransactionsPage() {
  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <TransactionsTable />
    </div>
  );
}
