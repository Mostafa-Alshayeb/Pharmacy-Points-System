import { useState, useEffect } from "react";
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
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { Plus, Minus, Calculator, Gift } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useSettings } from "@/context/SettingsContext";

interface NewTransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NewTransactionModal({
  isOpen,
  onClose,
}: NewTransactionModalProps) {
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [transactionType, setTransactionType] = useState<"add" | "deduct">(
    "add",
  );
  const [pointsToDeduct, setPointsToDeduct] = useState("");
  const [customerFound, setCustomerFound] = useState(false);
  const [currentPoints, setCurrentPoints] = useState(0);
  const [usePoints, setUsePoints] = useState(false);
  const { toast } = useToast();
  const { settings } = useSettings();

  // إعدادات النظام من Context
  const pointsPerDinar = settings.pointsPerDinar;
  const pointsPerDiscount = settings.pointsPerDiscount;

  // حساب النقاط المكتسبة من المبلغ
  const calculatedPoints = amount
    ? Math.floor(parseFloat(amount) * pointsPerDinar)
    : 0;

  // حساب قيمة الخصم من النقاط
  const discountAmount = pointsToDeduct
    ? (parseFloat(pointsToDeduct) / pointsPerDiscount).toFixed(2)
    : "0.00";

  // المبلغ النهائي بعد الخصم
  const finalAmount =
    amount && pointsToDeduct
      ? Math.max(0, parseFloat(amount) - parseFloat(discountAmount)).toFixed(2)
      : amount || "0.00";

  useEffect(() => {
    if (phone.length >= 10) {
      // محاكاة البحث عن العميل
      setTimeout(() => {
        setCustomerFound(true);
        setName("محمد علي أحمد");
        setCurrentPoints(250);
      }, 500);
    } else {
      setCustomerFound(false);
      setName("");
      setCurrentPoints(0);
      setUsePoints(false);
      setPointsToDeduct("");
    }
  }, [phone]);

  // إعادة تعيين خيار استخدام النقاط عند تغيير نوع العملية
  useEffect(() => {
    if (transactionType === "add") {
      setUsePoints(false);
      setPointsToDeduct("");
    }
  }, [transactionType]);

  // إعادة تعيين النقاط المخصومة عند إلغاء استخدام النقاط
  useEffect(() => {
    if (!usePoints) {
      setPointsToDeduct("");
    }
  }, [usePoints]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!phone || !name || !amount) {
      toast({
        title: "خطأ",
        description: "الرجاء إدخال جميع البيانات المطلوبة",
        variant: "destructive",
      });
      return;
    }

    if (
      transactionType === "deduct" &&
      parseFloat(pointsToDeduct) > currentPoints
    ) {
      toast({
        title: "خطأ",
        description: "النقاط المطلوب خصمها أكبر من رصيد العميل",
        variant: "destructive",
      });
      return;
    }

    const newPoints =
      transactionType === "add"
        ? currentPoints + calculatedPoints
        : currentPoints - parseFloat(pointsToDeduct || "0");

    toast({
      title: "تمت العملية بنجاح",
      description: `تم ${transactionType === "add" ? "إضافة" : "خصم"} النقاط. الرصيد الجديد: ${newPoints} نقطة`,
    });

    // إعادة تعيين النموذج
    setPhone("");
    setName("");
    setAmount("");
    setPointsToDeduct("");
    setCustomerFound(false);
    setCurrentPoints(0);
    setTransactionType("add");
    onClose();
  };

  const handleReset = () => {
    setPhone("");
    setName("");
    setAmount("");
    setPointsToDeduct("");
    setCustomerFound(false);
    setCurrentPoints(0);
    setTransactionType("add");
    setUsePoints(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-foreground text-xl">
            عملية جديدة
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            إضافة أو خصم نقاط للعميل
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* نوع العملية */}
          <div className="flex gap-3">
            <Button
              type="button"
              onClick={() => setTransactionType("add")}
              className={`flex-1 ${
                transactionType === "add"
                  ? "bg-success text-success-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <Plus className="ml-2 w-5 h-5" strokeWidth={2} />
              إضافة نقاط
            </Button>
            <Button
              type="button"
              onClick={() => setTransactionType("deduct")}
              className={`flex-1 ${
                transactionType === "deduct"
                  ? "bg-warning text-warning-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              <Minus className="ml-2 w-5 h-5" strokeWidth={2} />
              خصم نقاط
            </Button>
          </div>

          <Separator />

          {/* معلومات العميل */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-foreground">
                رقم الهاتف *
              </Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="05xxxxxxxx"
                required
                className="text-foreground"
              />
              {customerFound && (
                <p className="text-sm text-success">✓ تم العثور على العميل</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground">
                اسم العميل *
              </Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="أدخل اسم العميل"
                required
                disabled={customerFound}
                className="text-foreground"
              />
            </div>

            {customerFound && (
              <div className="space-y-3">
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground">
                      رصيد النقاط الحالي:
                    </span>
                    <span className="text-2xl font-heading text-primary">
                      {currentPoints}
                    </span>
                  </div>
                </div>

                {/* خيار استخدام النقاط */}
                {currentPoints >= settings.minPointsForDiscount &&
                  transactionType === "add" && (
                    <div className="bg-tertiary/10 border border-tertiary/20 rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Gift
                            className="w-5 h-5 text-tertiary"
                            strokeWidth={2}
                          />
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              استخدام النقاط للخصم
                            </p>
                            <p className="text-xs text-muted-foreground">
                              لديك {currentPoints} نقطة متاحة
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={usePoints}
                          onCheckedChange={setUsePoints}
                        />
                      </div>
                    </div>
                  )}
              </div>
            )}
          </div>

          <Separator />

          {/* تفاصيل العملية */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="amount" className="text-foreground">
                مبلغ الفاتورة (دينار أردني) *
              </Label>
              <div className="relative">
                <Input
                  id="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  required
                  className="text-foreground pr-16"
                />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  د.أ
                </span>
              </div>
            </div>

            {transactionType === "add" && amount && (
              <div className="bg-success/10 border border-success/20 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">
                    النقاط المكتسبة:
                  </span>
                  <span className="text-xl font-heading text-success">
                    +{calculatedPoints}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {pointsPerDinar} نقطة لكل{" "}
                  {pointsPerDinar === 1 ? "دينار" : "دينار"}
                </p>
              </div>
            )}

            {/* خيار خصم النقاط للعملاء الحاليين */}
            {transactionType === "add" && usePoints && customerFound && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pointsToDeduct" className="text-foreground">
                    النقاط المراد خصمها
                  </Label>
                  <Input
                    id="pointsToDeduct"
                    type="number"
                    min="0"
                    max={currentPoints}
                    value={pointsToDeduct}
                    onChange={(e) => setPointsToDeduct(e.target.value)}
                    placeholder="0"
                    className="text-foreground"
                  />
                  <p className="text-xs text-muted-foreground">
                    الحد الأقصى: {currentPoints} نقطة
                  </p>
                </div>

                {pointsToDeduct && (
                  <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">
                        قيمة الخصم:
                      </span>
                      <span className="text-xl font-heading text-warning">
                        {discountAmount} د.أ
                      </span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">
                        المبلغ بعد الخصم:
                      </span>
                      <span className="text-2xl font-heading text-primary">
                        {finalAmount} د.أ
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      كل {pointsPerDiscount} نقطة = 1 دينار خصم
                    </p>
                  </div>
                )}
              </div>
            )}

            {transactionType === "deduct" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="pointsToDeduct" className="text-foreground">
                    النقاط المراد خصمها
                  </Label>
                  <Input
                    id="pointsToDeduct"
                    type="number"
                    min="0"
                    max={currentPoints}
                    value={pointsToDeduct}
                    onChange={(e) => setPointsToDeduct(e.target.value)}
                    placeholder="0"
                    className="text-foreground"
                  />
                  <p className="text-xs text-muted-foreground">
                    الحد الأقصى: {currentPoints} نقطة
                  </p>
                </div>

                {pointsToDeduct && (
                  <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">
                        قيمة الخصم:
                      </span>
                      <span className="text-xl font-heading text-warning">
                        {discountAmount} د.أ
                      </span>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground">
                        المبلغ بعد الخصم:
                      </span>
                      <span className="text-2xl font-heading text-primary">
                        {finalAmount} د.أ
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      كل {pointsPerDiscount} نقطة = 1 دينار خصم
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <Separator />

          {/* ملخص العملية */}
          <div className="bg-muted rounded-lg p-4 space-y-3">
            <div className="flex items-center gap-2 text-foreground mb-2">
              <Calculator className="w-5 h-5" strokeWidth={2} />
              <span className="font-medium">ملخص العملية</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">مبلغ الفاتورة:</span>
                <span className="text-foreground font-medium">
                  {amount || "0.00"} د.أ
                </span>
              </div>
              {transactionType === "add" && (
                <>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      النقاط المضافة:
                    </span>
                    <span className="text-success font-medium">
                      +{calculatedPoints}
                    </span>
                  </div>
                  {usePoints && pointsToDeduct && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          النقاط المخصومة:
                        </span>
                        <span className="text-warning font-medium">
                          -{pointsToDeduct}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          قيمة الخصم:
                        </span>
                        <span className="text-warning font-medium">
                          -{discountAmount} د.أ
                        </span>
                      </div>
                      <Separator />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">
                          المبلغ النهائي:
                        </span>
                        <span className="text-primary font-medium text-base">
                          {finalAmount} د.أ
                        </span>
                      </div>
                    </>
                  )}
                </>
              )}
              {transactionType === "deduct" && pointsToDeduct && (
                <>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      النقاط المخصومة:
                    </span>
                    <span className="text-warning font-medium">
                      -{pointsToDeduct}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">قيمة الخصم:</span>
                    <span className="text-warning font-medium">
                      -{discountAmount} د.أ
                    </span>
                  </div>
                  <Separator />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      المبلغ النهائي:
                    </span>
                    <span className="text-primary font-medium text-base">
                      {finalAmount} د.أ
                    </span>
                  </div>
                </>
              )}
              <Separator />
              <div className="flex justify-between">
                <span className="text-muted-foreground">الرصيد الجديد:</span>
                <span className="text-primary font-medium text-base">
                  {transactionType === "add"
                    ? currentPoints +
                      calculatedPoints -
                      parseFloat(pointsToDeduct || "0")
                    : currentPoints - parseFloat(pointsToDeduct || "0")}{" "}
                  نقطة
                </span>
              </div>
            </div>
          </div>

          {/* الأزرار */}
          <div className="flex gap-3">
            <Button
              type="submit"
              className="flex-1 bg-primary text-primary-foreground hover:bg-secondary"
            >
              تأكيد العملية
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              className="flex-1 text-foreground border-border hover:bg-muted"
            >
              إعادة تعيين
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="text-foreground border-border hover:bg-muted"
            >
              إلغاء
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
