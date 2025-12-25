import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FileText,
  QrCode,
  Settings,
  Pill,
} from "lucide-react";

const navItems = [
  { path: "/dashboard", label: "لوحة التحكم", icon: LayoutDashboard },
  { path: "/customers", label: "إدارة العملاء", icon: Users },
  { path: "/transactions", label: "سجل العمليات", icon: FileText },
  { path: "/scan", label: "مسح QR", icon: QrCode },
  { path: "/settings", label: "الإعدادات", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-background border-l border-border flex flex-col">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Pill className="w-6 h-6 text-primary-foreground" strokeWidth={2} />
          </div>
          <div>
            <h1 className="text-lg font-heading text-foreground">
              نقاط صيدليّك
            </h1>
            <p className="text-xs text-muted-foreground">نظام الولاء</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition-smooth cursor-pointer ${
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-muted"
                    }`
                  }
                >
                  <Icon className="w-5 h-5" strokeWidth={2} />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
            <span className="text-sm font-medium text-foreground">أ</span>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">أحمد محمد</p>
            <p className="text-xs text-muted-foreground">مدير النظام</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
