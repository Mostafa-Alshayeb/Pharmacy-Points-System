import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Users,
  FileText,
  Settings,
  QrCode,
  Plus,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import NewTransactionModal from "@/components/transactions/NewTransactionModal";

export default function DashboardPage() {
  const navigate = useNavigate();
  const [isNewTransactionModalOpen, setIsNewTransactionModalOpen] =
    useState(false);

  const recentTransactions = [
    {
      id: 1,
      client: "أحمد محمد",
      phone: "0501234567",
      points: 50,
      type: "add",
      date: "2024-01-15",
      time: "14:30",
    },
    {
      id: 2,
      client: "فاطمة علي",
      phone: "0507654321",
      points: -30,
      type: "deduct",
      date: "2024-01-15",
      time: "13:15",
    },
    {
      id: 3,
      client: "محمد حسن",
      phone: "0509876543",
      points: 75,
      type: "add",
      date: "2024-01-15",
      time: "11:45",
    },
    {
      id: 4,
      client: "نورة سعيد",
      phone: "0502345678",
      points: -20,
      type: "deduct",
      date: "2024-01-15",
      time: "10:20",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading text-foreground mb-2">
          لوحة التحكم
        </h1>
        <p className="text-muted-foreground">نظرة عامة على نظام نقاط الولاء</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-gradient-primary border-0">
          <CardHeader>
            <CardTitle className="text-primary-foreground">
              إجمالي النقاط النشطة
            </CardTitle>
            <CardDescription className="text-primary-foreground/80">
              مجموع نقاط جميع العملاء
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-heading text-primary-foreground">
              12,450
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">إجراءات سريعة</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              className="w-full bg-primary text-primary-foreground hover:bg-secondary"
              onClick={() => navigate("/scan")}
            >
              <QrCode className="ml-2 w-5 h-5" strokeWidth={2} />
              مسح رمز QR
            </Button>
            <Button
              className="w-full bg-tertiary text-tertiary-foreground hover:bg-accent"
              onClick={() => setIsNewTransactionModalOpen(true)}
            >
              <Plus className="ml-2 w-5 h-5" strokeWidth={2} />
              عملية جديدة
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-foreground">روابط سريعة</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start text-foreground border-border hover:bg-muted"
              onClick={() => navigate("/customers")}
            >
              <Users className="ml-2 w-5 h-5" strokeWidth={2} />
              إدارة العملاء
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-foreground border-border hover:bg-muted"
              onClick={() => navigate("/transactions")}
            >
              <FileText className="ml-2 w-5 h-5" strokeWidth={2} />
              سجل العمليات
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-foreground border-border hover:bg-muted"
              onClick={() => navigate("/settings")}
            >
              <Settings className="ml-2 w-5 h-5" strokeWidth={2} />
              الإعدادات
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-foreground">العمليات الأخيرة</CardTitle>
          <CardDescription className="text-muted-foreground">
            آخر العمليات المسجلة في النظام
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTransactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between p-4 bg-muted rounded-lg transition-smooth hover:bg-gray-200"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      transaction.type === "add"
                        ? "bg-success/10"
                        : "bg-warning/10"
                    }`}
                  >
                    {transaction.type === "add" ? (
                      <TrendingUp
                        className="w-5 h-5 text-success"
                        strokeWidth={2}
                      />
                    ) : (
                      <TrendingDown
                        className="w-5 h-5 text-warning"
                        strokeWidth={2}
                      />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {transaction.client}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {transaction.phone}
                    </p>
                  </div>
                </div>
                <div className="text-left">
                  <p
                    className={`text-lg font-medium ${
                      transaction.type === "add"
                        ? "text-success"
                        : "text-warning"
                    }`}
                  >
                    {transaction.points > 0 ? "+" : ""}
                    {transaction.points}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {transaction.date} - {transaction.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <NewTransactionModal
        isOpen={isNewTransactionModalOpen}
        onClose={() => setIsNewTransactionModalOpen(false)}
      />
    </div>
  );
}
