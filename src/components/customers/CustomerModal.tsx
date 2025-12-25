import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface CustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CustomerModal({ isOpen, onClose }: CustomerModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && phone) {
      toast({
        title: "تم إضافة العميل بنجاح",
        description: `تم إضافة ${name} إلى قاعدة البيانات`,
      });
      setName("");
      setPhone("");
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">إضافة عميل جديد</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            أدخل معلومات العميل الجديد
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="customer-name" className="text-foreground">
              الاسم الكامل
            </Label>
            <Input
              id="customer-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="أدخل اسم العميل"
              required
              className="text-foreground"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="customer-phone" className="text-foreground">
              رقم الهاتف
            </Label>
            <Input
              id="customer-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="05xxxxxxxx"
              required
              className="text-foreground"
            />
          </div>
          <div className="flex gap-3">
            <Button
              type="submit"
              className="flex-1 bg-primary text-primary-foreground hover:bg-secondary"
            >
              إضافة
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 text-foreground border-border hover:bg-muted"
            >
              إلغاء
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
