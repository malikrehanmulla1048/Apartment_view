-- Run this script in your Supabase project's SQL Editor (Dashboard -> SQL Editor)
-- to create all tables, triggers, grants, and RLS policies.

-- 1. Residents table
CREATE TABLE IF NOT EXISTS public.residents (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  apartment_no TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Maintenance requests table
CREATE TABLE IF NOT EXISTS public.maintenance_requests (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  resident_name TEXT NOT NULL,
  apartment_no TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT DEFAULT 'Pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Notices table
CREATE TABLE IF NOT EXISTS public.notices (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Facility bookings table
CREATE TABLE IF NOT EXISTS public.facility_bookings (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  resident_name TEXT NOT NULL,
  apartment_no TEXT NOT NULL,
  facility TEXT NOT NULL,
  booking_date DATE NOT NULL,
  time_slot TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Grant schema, table, and sequence privileges for REST API access
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON TABLE public.residents TO anon, authenticated;
GRANT ALL ON TABLE public.maintenance_requests TO anon, authenticated;
GRANT ALL ON TABLE public.notices TO anon, authenticated;
GRANT ALL ON TABLE public.facility_bookings TO anon, authenticated;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated;

-- Enable Row Level Security
ALTER TABLE public.residents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.maintenance_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.facility_bookings ENABLE ROW LEVEL SECURITY;

-- Demo policies: allow public access for this college project
DROP POLICY IF EXISTS "Residents demo access" ON public.residents;
CREATE POLICY "Residents demo access"
ON public.residents FOR ALL TO anon, authenticated
USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Maintenance demo access" ON public.maintenance_requests;
CREATE POLICY "Maintenance demo access"
ON public.maintenance_requests FOR ALL TO anon, authenticated
USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Notices demo access" ON public.notices;
CREATE POLICY "Notices demo access"
ON public.notices FOR ALL TO anon, authenticated
USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Facility bookings demo access" ON public.facility_bookings;
CREATE POLICY "Facility bookings demo access"
ON public.facility_bookings FOR ALL TO anon, authenticated
USING (true) WITH CHECK (true);

-- 5. Profiles table (for Supabase Auth role management)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'resident'
    CHECK (role IN ('admin', 'resident')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

GRANT SELECT ON TABLE public.profiles TO authenticated;

-- Create a function to identify admins
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE SQL
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.profiles
    WHERE id = auth.uid()
      AND role = 'admin'
  );
$$;

-- Automatically create a resident profile after signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role)
  VALUES (NEW.id, NEW.email, 'resident');

  RETURN NEW;
END;
$$;

-- Attach signup trigger
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();

-- Add profiles for existing Auth users
INSERT INTO public.profiles (id, email, role)
SELECT id, email, 'resident'
FROM auth.users
WHERE email IS NOT NULL
ON CONFLICT (id) DO NOTHING;

-- Enable security on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view their own profile or admins can view all" ON public.profiles;
CREATE POLICY "Users can view their own profile or admins can view all"
ON public.profiles
FOR SELECT
TO authenticated
USING (id = auth.uid() OR public.is_admin());
