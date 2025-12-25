import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  TrendingUp,
  TrendingDown,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

interface Transaction {
  id: number;
  date: string;
  time: string;
  employee: string;
  client: string;
  phone: string;
  points: number;
  type: "add" | "deduct";
  notes: string;
}

export default function TransactionsPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [filterType, setFilterType] = useState("all");
  const [filterPhone, setFilterPhone] = useState("");
  const itemsPerPage = 10;

  const [transactions] = useState<Transaction[]>([
    {
      id: 1,
      date: "2024-01-15",
      time: "14:30",
      employee: "أحمد",
      client: "محمد علي",
      phone: "0501234567",
      points: 50,
      type: "add",
      notes: "شراء أدوية",
    },
    {
      id: 2,
      date: "2024-01-15",
      time: "13:15",
      employee: "فاطمة",
      client: "سارة حسن",
      phone: "0507654321",
      points: -30,
      type: "deduct",
      notes: "استبدال نقاط",
    },
    {
      id: 3,
      date: "2024-01-15",
      time: "11:45",
      employee: "خالد",
      client: "نورة سعيد",
      phone: "0509876543",
      points: 75,
      type: "add",
      notes: "شراء مستلزمات",
    },
    {
      id: 4,
      date: "2024-01-15",
      time: "10:20",
      employee: "أحمد",
      client: "عبدالله محمد",
      phone: "0502345678",
      points: -20,
      type: "deduct",
      notes: "خصم على فاتورة",
    },
    {
      id: 5,
      date: "2024-01-14",
      time: "16:50",
      employee: "فاطمة",
      client: "ليلى أحمد",
      phone: "0508765432",
      points: 100,
      type: "add",
      notes: "شراء أدوية",
    },
    {
      id: 6,
      date: "2024-01-14",
      time: "15:30",
      employee: "خالد",
      client: "حسن علي",
      phone: "0503456789",
      points: 45,
      type: "add",
      notes: "شراء فيتامينات",
    },
    {
      id: 7,
      date: "2024-01-14",
      time: "14:10",
      employee: "أحمد",
      client: "مريم سعيد",
      phone: "0506543210",
      points: -15,
      type: "deduct",
      notes: "استبدال نقاط",
    },
    {
      id: 8,
      date: "2024-01-14",
      time: "12:45",
      employee: "فاطمة",
      client: "يوسف محمد",
      phone: "0504567890",
      points: 60,
      type: "add",
      notes: "شراء مستلزمات",
    },
    {
      id: 9,
      date: "2024-01-14",
      time: "11:20",
      employee: "خالد",
      client: "هند عبدالله",
      phone: "0509012345",
      points: 85,
      type: "add",
      notes: "شراء أدوية",
    },
    {
      id: 10,
      date: "2024-01-14",
      time: "10:00",
      employee: "أحمد",
      client: "عمر حسن",
      phone: "0501230987",
      points: -25,
      type: "deduct",
      notes: "خصم على فاتورة",
    },
  ]);

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesType = filterType === "all" || transaction.type === filterType;
    const matchesPhone =
      !filterPhone || transaction.phone.includes(filterPhone);
    return matchesType && matchesPhone;
  });

  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedTransactions = filteredTransactions.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading text-foreground mb-2">
          سجل العمليات
        </h1>
        <p className="text-muted-foreground">عرض وتصفية جميع عمليات النقاط</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-foreground">تصفية العمليات</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone-filter" className="text-foreground">
                رقم الهاتف
              </Label>
              <Input
                id="phone-filter"
                type="text"
                placeholder="050xxxxxxx"
                value={filterPhone}
                onChange={(e) => setFilterPhone(e.target.value)}
                className="text-foreground"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type-filter" className="text-foreground">
                نوع العملية
              </Label>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger id="type-filter" className="text-foreground">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">جميع العمليات</SelectItem>
                  <SelectItem value="add">إضافة نقاط</SelectItem>
                  <SelectItem value="deduct">خصم نقاط</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-secondary"
                onClick={() => {
                  setFilterPhone("");
                  setFilterType("all");
                  setCurrentPage(1);
                }}
              >
                إعادة تعيين
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-medium text-foreground">
                    التاريخ
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-foreground">
                    الوقت
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-foreground">
                    الموظف
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-foreground">
                    العميل
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-foreground">
                    الهاتف
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-foreground">
                    النقاط
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-medium text-foreground">
                    ملاحظات
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedTransactions.map((transaction, index) => (
                  <tr
                    key={transaction.id}
                    className={`border-t border-border transition-smooth hover:bg-muted ${
                      index % 2 === 0 ? "bg-background" : "bg-gray-50"
                    }`}
                  >
                    <td className="px-6 py-4 text-sm text-foreground">
                      {transaction.date}
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">
                      {transaction.time}
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">
                      {transaction.employee}
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">
                      {transaction.client}
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">
                      {transaction.phone}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {transaction.type === "add" ? (
                          <TrendingUp
                            className="w-4 h-4 text-success"
                            strokeWidth={2}
                          />
                        ) : (
                          <TrendingDown
                            className="w-4 h-4 text-warning"
                            strokeWidth={2}
                          />
                        )}
                        <span
                          className={`text-sm font-medium ${
                            transaction.type === "add"
                              ? "text-success"
                              : "text-warning"
                          }`}
                        >
                          {transaction.points > 0 ? "+" : ""}
                          {transaction.points}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {transaction.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          عرض {startIndex + 1} -{" "}
          {Math.min(startIndex + itemsPerPage, filteredTransactions.length)} من{" "}
          {filteredTransactions.length}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="text-foreground border-border hover:bg-muted"
          >
            <ChevronRight className="w-5 h-5" strokeWidth={2} />
          </Button>
          <Button
            variant="outline"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="text-foreground border-border hover:bg-muted"
          >
            <ChevronLeft className="w-5 h-5" strokeWidth={2} />
          </Button>
        </div>
      </div>
    </div>
  );
}
