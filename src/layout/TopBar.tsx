import { Button } from "@/components/ui/button";
import { useTheme } from "@/context/ThemeContext";
import { LogOut, Bell, Moon, Sun } from "lucide-react";
import { useLocation } from "react-router-dom";

interface TopBarProps {
  onLogout: () => void;
}

const pageTitles: Record<string, string> = {
  "/dashboard": "لوحة التحكم",
  "/customers": "إدارة العملاء",
  "/transactions": "سجل العمليات",
  "/scan": "مسح رمز QR",
  "/settings": "الإعدادات",
};

export default function TopBar({ onLogout }: TopBarProps) {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  const pageTitle = pageTitles[location.pathname] || "نظام نقاط صيدليّك";

  return (
    <header className="h-16 bg-background border-b border-border px-8 flex items-center justify-between">
      <h2 className="text-xl font-heading text-foreground">{pageTitle}</h2>

      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={toggleTheme}
          className="text-foreground border-border hover:bg-muted"
        >
          {theme === "light" ? (
            <Moon className="w-5 h-5" strokeWidth={2} />
          ) : (
            <Sun className="w-5 h-5" strokeWidth={2} />
          )}
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="text-foreground border-border hover:bg-muted"
        >
          <Bell className="w-5 h-5" strokeWidth={2} />
        </Button>
        <Button
          variant="outline"
          onClick={onLogout}
          className="text-foreground border-border hover:bg-muted"
        >
          <LogOut className="ml-2 w-5 h-5" strokeWidth={2} />
          تسجيل الخروج
        </Button>
      </div>
    </header>
  );
}
