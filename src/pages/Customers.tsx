import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, QrCode, Eye, Receipt } from "lucide-react";
import CustomerModal from "@/components/customers/CustomerModal";
import QRCodeModal from "@/components/customers/QRCodeModal";
import NewTransactionModal from "@/components/transactions/NewTransactionModal";

interface Customer {
  id: number;
  name: string;
  phone: string;
  points: number;
}

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  const [isNewTransactionModalOpen, setIsNewTransactionModalOpen] =
    useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null,
  );

  const [customers] = useState<Customer[]>([
    { id: 1, name: "أحمد محمد علي", phone: "0501234567", points: 250 },
    { id: 2, name: "فاطمة حسن", phone: "0507654321", points: 180 },
    { id: 3, name: "محمد سعيد", phone: "0509876543", points: 420 },
    { id: 4, name: "نورة عبدالله", phone: "0502345678", points: 95 },
    { id: 5, name: "خالد إبراهيم", phone: "0508765432", points: 310 },
    { id: 6, name: "سارة أحمد", phone: "0503456789", points: 150 },
  ]);

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.includes(searchQuery) ||
      customer.phone.includes(searchQuery),
  );

  const handleShowQR = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsQRModalOpen(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading text-foreground mb-2">
            إدارة العملاء
          </h1>
          <p className="text-muted-foreground">
            إدارة قاعدة بيانات العملاء ونقاط الولاء
          </p>
        </div>
        <Button
          className="bg-primary text-primary-foreground hover:bg-secondary"
          onClick={() => setIsAddModalOpen(true)}
        >
          <Plus className="ml-2 w-5 h-5" strokeWidth={2} />
          إضافة عميل جديد
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="relative">
            <Search
              className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground"
              strokeWidth={2}
            />
            <Input
              type="text"
              placeholder="البحث بالاسم أو رقم الهاتف..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10 text-foreground"
            />
          </div>
        </CardHeader>
      </Card>

      {filteredCustomers.length === 0 ? (
        <Card>
          <CardContent className="py-16 text-center">
            <p className="text-muted-foreground mb-4">لا توجد نتائج للبحث</p>
            <Button
              className="bg-primary text-primary-foreground hover:bg-secondary"
              onClick={() => setIsAddModalOpen(true)}
            >
              <Plus className="ml-2 w-5 h-5" strokeWidth={2} />
              إضافة أول عميل
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCustomers.map((customer) => (
            <Card
              key={customer.id}
              className="transition-smooth hover:shadow-lg"
            >
              <CardHeader>
                <CardTitle className="text-foreground">
                  {customer.name}
                </CardTitle>
                <p className="text-muted-foreground">{customer.phone}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">
                    رصيد النقاط
                  </p>
                  <p className="text-2xl font-heading text-primary">
                    {customer.points}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    className="text-foreground border-border hover:bg-muted"
                    onClick={() => setIsNewTransactionModalOpen(true)}
                  >
                    <Receipt className="ml-2 w-4 h-4" strokeWidth={2} />
                    عملية
                  </Button>
                  <Button
                    variant="outline"
                    className="text-foreground border-border hover:bg-muted"
                    onClick={() => handleShowQR(customer)}
                  >
                    <QrCode className="ml-2 w-4 h-4" strokeWidth={2} />
                    QR
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <CustomerModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      <QRCodeModal
        isOpen={isQRModalOpen}
        onClose={() => setIsQRModalOpen(false)}
        customer={selectedCustomer}
      />

      <NewTransactionModal
        isOpen={isNewTransactionModalOpen}
        onClose={() => setIsNewTransactionModalOpen(false)}
      />
    </div>
  );
}
