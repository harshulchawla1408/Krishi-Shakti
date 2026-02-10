CREATE TABLE public.employees (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,

  -- Link to Supabase Auth user
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,

  -- Company employee ID (like EMP001)
  employee_id TEXT UNIQUE,

  -- Professional details
  department TEXT NOT NULL DEFAULT 'General',
  designation TEXT NOT NULL DEFAULT 'Staff',
  salary NUMERIC DEFAULT 0,
  joining_date DATE DEFAULT CURRENT_DATE,
  employment_type TEXT DEFAULT 'full-time',
  status TEXT NOT NULL DEFAULT 'active',

  -- Profile
  profile_image TEXT,

  -- System
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE TABLE public.employee_attendance (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  check_in TIMESTAMP WITH TIME ZONE,
  check_out TIMESTAMP WITH TIME ZONE,
  status TEXT NOT NULL DEFAULT 'present',
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(employee_id, date)
);

-- Admins full access
CREATE POLICY "Admins can view all employees"
  ON public.employees FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert employees"
  ON public.employees FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update employees"
  ON public.employees FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete employees"
  ON public.employees FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));

-- Employees can view own record
CREATE POLICY "Employees can view own record"
  ON public.employees FOR SELECT
  USING (user_id = auth.uid());

-- Employees can update own record
CREATE POLICY "Employees can update own record"
  ON public.employees FOR UPDATE
  USING (user_id = auth.uid());

-- Trigger for updated_at
CREATE TRIGGER update_employees_updated_at
  BEFORE UPDATE ON public.employees
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Employee Attendance table

ALTER TABLE public.employee_attendance ENABLE ROW LEVEL SECURITY;

-- Admins full access
CREATE POLICY "Admins can view all attendance"
  ON public.employee_attendance FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert attendance"
  ON public.employee_attendance FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update attendance"
  ON public.employee_attendance FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete attendance"
  ON public.employee_attendance FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));

-- Employees can view own attendance
CREATE POLICY "Employees can view own attendance"
  ON public.employee_attendance FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.employees e
    WHERE e.id = employee_attendance.employee_id
    AND e.user_id = auth.uid()
  ));

-- Employees can insert own attendance (check-in)
CREATE POLICY "Employees can check in"
  ON public.employee_attendance FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.employees e
    WHERE e.id = employee_attendance.employee_id
    AND e.user_id = auth.uid()
  ));

-- Employees can update own attendance (check-out)
CREATE POLICY "Employees can check out"
  ON public.employee_attendance FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM public.employees e
    WHERE e.id = employee_attendance.employee_id
    AND e.user_id = auth.uid()
  ));

-- Trigger for updated_at
CREATE TRIGGER update_employee_attendance_updated_at
  BEFORE UPDATE ON public.employee_attendance
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();


-- Employee Leaves table
CREATE TABLE public.employee_leaves (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  employee_id UUID NOT NULL REFERENCES public.employees(id) ON DELETE CASCADE,
  leave_type TEXT NOT NULL DEFAULT 'casual',
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  reason TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  admin_remarks TEXT,
  reviewed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.employee_leaves ENABLE ROW LEVEL SECURITY;

-- Admins full access
CREATE POLICY "Admins can view all leaves"
  ON public.employee_leaves FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update leaves"
  ON public.employee_leaves FOR UPDATE
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete leaves"
  ON public.employee_leaves FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));

-- Employees can view own leaves
CREATE POLICY "Employees can view own leaves"
  ON public.employee_leaves FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.employees e
    WHERE e.id = employee_leaves.employee_id
    AND e.user_id = auth.uid()
  ));

-- Employees can apply for leave
CREATE POLICY "Employees can apply for leave"
  ON public.employee_leaves FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.employees e
    WHERE e.id = employee_leaves.employee_id
    AND e.user_id = auth.uid()
  ));

-- Trigger for updated_at
CREATE TRIGGER update_employee_leaves_updated_at
  BEFORE UPDATE ON public.employee_leaves
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();
