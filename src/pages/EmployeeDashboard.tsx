import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, ClipboardCheck, CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const EmployeeDashboard = () => {
  const navigate = useNavigate();
  const { user, isEmployee, loading } = useAuth();

  if (loading) return null;

  return (
    <div className="container py-10 max-w-4xl">
      <h1 className="font-display text-3xl font-bold text-foreground mb-8">Employee Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 flex flex-col items-center justify-center">
          <User className="h-8 w-8 text-primary mb-2" />
          <p className="font-semibold text-foreground mb-1">Profile</p>
          <Button variant="outline" size="sm" onClick={() => navigate("/employee-profile")}>View Profile</Button>
        </Card>
        <Card className="p-6 flex flex-col items-center justify-center">
          <ClipboardCheck className="h-8 w-8 text-secondary mb-2" />
          <p className="font-semibold text-foreground mb-1">Attendance</p>
          <Button variant="outline" size="sm" onClick={() => navigate("/employee-attendance")}>Go to Attendance</Button>
        </Card>
        <Card className="p-6 flex flex-col items-center justify-center">
          <CalendarDays className="h-8 w-8 text-accent mb-2" />
          <p className="font-semibold text-foreground mb-1">Leaves</p>
          <Button variant="outline" size="sm" onClick={() => navigate("/employee-leaves")}>Apply for Leave</Button>
        </Card>
      </div>
    </div>
  );
};

export default EmployeeDashboard;
