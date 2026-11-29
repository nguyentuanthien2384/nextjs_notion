"use client";
import { useSettings } from "@/app/hooks/useSettings";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { Label } from "../ui/label";
import { ModeToggle } from "@/app/(main-layout)/_components/ModeToggle";
export default function SettingsModal() {
  const settings = useSettings();
  return (
    <Dialog open={settings.isOpen} onOpenChange={settings.onClose}>
      <DialogContent>
        <DialogHeader className="pb-3 border-b">
          <h2 className="font-medium text-lg">My Settings</h2>
        </DialogHeader>
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-y-1">
            <Label>Appearance</Label>
            <span className="text-muted-foreground text-xs">
              Customize how Jotion looks on your device
            </span>
          </div>
          <ModeToggle />
        </div>
      </DialogContent>
    </Dialog>
  );
}
