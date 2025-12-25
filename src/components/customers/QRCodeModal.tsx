import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { QrCode } from "lucide-react";

interface Customer {
  id: number;
  name: string;
  phone: string;
  points: number;
}

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  customer: Customer | null;
}

export default function QRCodeModal({
  isOpen,
  onClose,
  customer,
}: QRCodeModalProps) {
  if (!customer) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">رمز QR للعميل</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {customer.name} - {customer.phone}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          <div className="aspect-square bg-muted rounded-lg flex items-center justify-center border-2 border-border">
            <div className="text-center">
              <QrCode
                className="w-32 h-32 mx-auto text-foreground"
                strokeWidth={1}
              />
              <p className="mt-4 text-sm text-muted-foreground">
                رمز QR للعميل {customer.name}
              </p>
            </div>
          </div>
          <div className="bg-muted p-4 rounded-lg text-center">
            <p className="text-sm text-muted-foreground mb-1">
              رصيد النقاط الحالي
            </p>
            <p className="text-3xl font-heading text-primary">
              {customer.points}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
