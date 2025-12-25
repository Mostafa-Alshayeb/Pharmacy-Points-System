import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QrCode, Search, User, Receipt } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import NewTransactionModal from "@/components/transactions/NewTransactionModal";

export default function ScanPage() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [isNewTransactionModalOpen, setIsNewTransactionModalOpen] =
    useState(false);
  const { toast } = useToast();

  const handleSearch = () => {
    if (phoneNumber.length >= 10) {
      toast({
        title: "تم العثور على العميل",
        description: `العميل: محمد علي - النقاط: 250`,
      });
    } else {
      toast({
        title: "خطأ",
        description: "الرجاء إدخال رقم هاتف صحيح",
        variant: "destructive",
      });
    }
  };

  const toggleScanning = () => {
    setIsScanning(!isScanning);
    if (!isScanning) {
      toast({
        title: "جاري المسح",
        description: "قم بتوجيه الكاميرا نحو رمز QR",
      });
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading text-foreground mb-2">
          مسح رمز QR
        </h1>
        <p className="text-muted-foreground">مسح رمز QR أو البحث برقم الهاتف</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">مسح رمز QR</CardTitle>
            <CardDescription className="text-muted-foreground">
              استخدم الكاميرا لمسح رمز QR الخاص بالعميل
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div
              className={`aspect-square bg-muted rounded-lg flex items-center justify-center transition-smooth ${
                isScanning
                  ? "border-4 border-primary animate-pulse"
                  : "border-2 border-border"
              }`}
            >
              <div className="text-center">
                <QrCode
                  className="w-24 h-24 mx-auto mb-4 text-muted-foreground"
                  strokeWidth={1}
                />
                <p className="text-muted-foreground">
                  {isScanning
                    ? "جاري المسح..."
                    : "انقر على الزر أدناه لبدء المسح"}
                </p>
              </div>
            </div>
            <Button
              className="w-full bg-primary text-primary-foreground hover:bg-secondary"
              onClick={toggleScanning}
            >
              <QrCode className="ml-2 w-5 h-5" strokeWidth={2} />
              {isScanning ? "إيقاف المسح" : "بدء المسح"}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">البحث برقم الهاتف</CardTitle>
            <CardDescription className="text-muted-foreground">
              أدخل رقم هاتف العميل للبحث عنه
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-foreground">
                  رقم الهاتف
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="05xxxxxxxx"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="text-foreground"
                />
              </div>
              <Button
                className="w-full bg-tertiary text-tertiary-foreground hover:bg-accent"
                onClick={handleSearch}
              >
                <Search className="ml-2 w-5 h-5" strokeWidth={2} />
                البحث عن العميل
              </Button>
            </div>

            <div className="pt-6 border-t border-border">
              <div className="bg-muted p-6 rounded-lg text-center space-y-4">
                <User
                  className="w-16 h-16 mx-auto text-muted-foreground"
                  strokeWidth={1}
                />
                <p className="text-muted-foreground">
                  سيتم عرض معلومات العميل هنا بعد البحث
                </p>
                <Button
                  className="w-full bg-tertiary text-tertiary-foreground hover:bg-accent"
                  onClick={() => setIsNewTransactionModalOpen(true)}
                >
                  <Receipt className="ml-2 w-5 h-5" strokeWidth={2} />
                  عملية جديدة
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <NewTransactionModal
        isOpen={isNewTransactionModalOpen}
        onClose={() => setIsNewTransactionModalOpen(false)}
      />
    </div>
  );
}
