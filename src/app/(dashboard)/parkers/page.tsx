import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { ParkersTable } from "@/components/parkers/parkers-table";

export default function ParkersPage() {
  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <div className="flex items-center">
        <h1 className="text-2xl font-bold tracking-tight">المشتركون</h1>
        <div className="ms-auto flex items-center gap-2">
          <Button size="sm" className="h-8 gap-1">
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              إضافة مشترك
            </span>
          </Button>
        </div>
      </div>
      <ParkersTable />
    </div>
  );
}
