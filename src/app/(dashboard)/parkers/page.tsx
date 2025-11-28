
'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { ParkersTable } from "@/components/parkers/parkers-table";
import { AddEditParkerDialog } from "@/components/parkers/add-edit-parker-dialog";
import { type Parker } from "@/lib/mock-data";

export default function ParkersPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedParker, setSelectedParker] = useState<Parker | null>(null);

  const handleAddParker = () => {
    setSelectedParker(null);
    setIsDialogOpen(true);
  };

  const handleEditParker = (parker: Parker) => {
    setSelectedParker(parker);
    setIsDialogOpen(true);
  };

  const handleDialogClose = () => {
    setIsDialogOpen(false);
    setSelectedParker(null);
  }

  const handleSave = (parker: Parker) => {
    // Here you would typically save the data to your backend.
    // For now, we'll just close the dialog.
    console.log("Saving parker:", parker);
    handleDialogClose();
  };

  return (
    <div className="grid flex-1 items-start gap-4 md:gap-8">
      <div className="flex items-center">
        <h1 className="text-2xl font-bold tracking-tight">المشتركون</h1>
        <div className="ms-auto flex items-center gap-2">
          <Button size="sm" className="h-8 gap-1" onClick={handleAddParker}>
            <PlusCircle className="h-3.5 w-3.5" />
            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
              إضافة مشترك
            </span>
          </Button>
        </div>
      </div>
      <ParkersTable onEditParker={handleEditParker} />
      <AddEditParkerDialog
        isOpen={isDialogOpen}
        onClose={handleDialogClose}
        onSave={handleSave}
        parker={selectedParker}
      />
    </div>
  );
}
