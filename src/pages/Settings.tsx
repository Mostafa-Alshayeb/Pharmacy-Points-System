import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useSettings } from "@/context/SettingsContext";

interface ChangeLog {
  id: number;
  timestamp: string;
  user: string;
  change: string;
}

export default function SettingsPage() {
  const { settings, updateSettings } = useSettings();
  const { toast } = useToast();

  const [pointsPerDinar, setPointsPerDinar] = useState(
    settings.pointsPerDinar.toString(),
  );
  const [pointsPerDiscount, setPointsPerDiscount] = useState(
    settings.pointsPerDiscount.toString(),
  );
  const [autoDiscount, setAutoDiscount] = useState(settings.autoDiscount);
  const [minPointsForDiscount, setMinPointsForDiscount] = useState(
    settings.minPointsForDiscount.toString(),
  );

  useEffect(() => {
    setPointsPerDinar(settings.pointsPerDinar.toString());
    setPointsPerDiscount(settings.pointsPerDiscount.toString());
    setAutoDiscount(settings.autoDiscount);
    setMinPointsForDiscount(settings.minPointsForDiscount.toString());
  }, [settings]);

  const [changeLogs] = useState<ChangeLog[]>([
    {
      id: 1,
      timestamp: "2024-01-15 14:30",
      user: "أحمد محمد",
      change: "تغيير معدل التحويل إلى 10 نقاط = 1 دينار",
    },
    {
      id: 2,
      timestamp: "2024-01-14 11:20",
      user: "فاطمة علي",
      change: "تفعيل الخصم التلقائي",
    },
    {
      id: 3,
      timestamp: "2024-01-13 16:45",
      user: "أحمد محمد",
      change: "تغيير الحد الأدنى للخصم إلى 100 نقطة",
    },
  ]);

  const handleSave = () => {
    const newSettings = {
      pointsPerDinar: parseFloat(pointsPerDinar) || 1,
      pointsPerDiscount: parseFloat(pointsPerDiscount) || 10,
      autoDiscount,
      minPointsForDiscount: parseFloat(minPointsForDiscount) || 100,
    };

    updateSettings(newSettings);

    toast({
      title: "تم الحفظ بنجاح",
      description: "تم حفظ الإعدادات الجديدة وسيتم تطبيقها على جميع العمليات",
    });

    // إضافة سجل التغيير
    const changeLog = {
      id: Date.now(),
      timestamp: new Date().toLocaleString("ar-SA"),
      user: "أحمد محمد",
      change: `تحديث الإعدادات: ${pointsPerDinar} نقطة لكل دينار، ${pointsPerDiscount} نقطة = 1 دينار خصم`,
    };
    console.log("Change log:", changeLog);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading text-foreground mb-2">
          الإعدادات
        </h1>
        <p className="text-muted-foreground">إدارة إعدادات النظام والتحويلات</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">
              تحويل العملة والنقاط
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              إعدادات تحويل الريالات إلى نقاط
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="points-per-dinar" className="text-foreground">
                النقاط لكل دينار
              </Label>
              <Input
                id="points-per-dinar"
                type="number"
                value={pointsPerDinar}
                onChange={(e) => setPointsPerDinar(e.target.value)}
                className="text-foreground"
              />
              <p className="text-sm text-muted-foreground">
                عدد النقاط التي يحصل عليها العميل لكل دينار أردني
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="points-per-discount" className="text-foreground">
                النقاط المطلوبة للخصم
              </Label>
              <Input
                id="points-per-discount"
                type="number"
                min="1"
                step="1"
                value={pointsPerDiscount}
                onChange={(e) => setPointsPerDiscount(e.target.value)}
                className="text-foreground"
              />
              <p className="text-sm text-muted-foreground">
                كل {pointsPerDiscount} نقطة = 1 دينار خصم
              </p>
            </div>

            <Button
              className="w-full bg-primary text-primary-foreground hover:bg-secondary"
              onClick={handleSave}
            >
              حفظ التغييرات
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">خيارات الخصم</CardTitle>
            <CardDescription className="text-muted-foreground">
              إعدادات استخدام النقاط للخصم
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label htmlFor="auto-discount" className="text-foreground">
                  الخصم التلقائي
                </Label>
                <p className="text-sm text-muted-foreground">
                  تفعيل الخصم التلقائي عند الوصول للحد الأدنى
                </p>
              </div>
              <Switch
                id="auto-discount"
                checked={autoDiscount}
                onCheckedChange={setAutoDiscount}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="min-points" className="text-foreground">
                الحد الأدنى للنقاط
              </Label>
              <Input
                id="points-per-dinar"
                type="number"
                min="0.1"
                step="0.1"
                value={pointsPerDinar}
                onChange={(e) => setPointsPerDinar(e.target.value)}
                className="text-foreground"
              />
              <Input
                id="min-points"
                type="number"
                min="1"
                step="1"
                value={minPointsForDiscount}
                onChange={(e) => setMinPointsForDiscount(e.target.value)}
                className="text-foreground"
              />
              <p className="text-sm text-muted-foreground">
                الحد الأدنى من النقاط المطلوبة للحصول على خصم
              </p>
            </div>

            <Button
              className="w-full bg-primary text-primary-foreground hover:bg-secondary"
              onClick={handleSave}
            >
              حفظ التغييرات
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-foreground">سجل التغييرات</CardTitle>
          <CardDescription className="text-muted-foreground">
            آخر التعديلات على الإعدادات
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {changeLogs.map((log) => (
              <div
                key={log.id}
                className="flex items-start justify-between p-4 bg-muted rounded-lg"
              >
                <div>
                  <p className="font-medium text-foreground">{log.change}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    بواسطة: {log.user}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">{log.timestamp}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
