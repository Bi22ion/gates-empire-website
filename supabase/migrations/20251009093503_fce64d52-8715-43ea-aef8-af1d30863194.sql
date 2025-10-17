-- Create vendors table
CREATE TABLE public.vendors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  business_name TEXT NOT NULL,
  is_approved BOOLEAN DEFAULT false,
  payout_account_id TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create nexus_jobs table for B2B marketplace
CREATE TABLE public.nexus_jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id SERIAL UNIQUE,
  employer_id UUID NOT NULL REFERENCES auth.users(id),
  service_provider_id UUID REFERENCES auth.users(id),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  required_skills JSONB DEFAULT '[]'::jsonb,
  contract_value_usd NUMERIC(10, 2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('draft', 'open', 'assigned', 'pending_completion', 'complete', 'cancelled')),
  fee_paid_usd NUMERIC(10, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  completed_at TIMESTAMP WITH TIME ZONE
);

-- Create nexus_reviews table for trust layer
CREATE TABLE public.nexus_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID NOT NULL REFERENCES public.nexus_jobs(id) ON DELETE CASCADE,
  reviewer_id UUID NOT NULL REFERENCES auth.users(id),
  reviewee_id UUID NOT NULL REFERENCES auth.users(id),
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT,
  review_date TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE(job_id, reviewer_id)
);

-- Create roadmap table for Patron voting
CREATE TABLE public.roadmap (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'conceptual' CHECK (status IN ('conceptual', 'in_progress', 'testing', 'released')),
  boost_votes INTEGER DEFAULT 0,
  category TEXT,
  is_beta_available BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create internal_ledger for banking system
CREATE TABLE public.internal_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  balance_usd NUMERIC(10, 2) DEFAULT 0.00 NOT NULL CHECK (balance_usd >= 0),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create points_ledger for loyalty system
CREATE TABLE public.points_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  points_balance INTEGER DEFAULT 0 NOT NULL CHECK (points_balance >= 0),
  lifetime_earned INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create audit_log for compliance
CREATE TABLE public.audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_user_id UUID REFERENCES auth.users(id),
  action_type TEXT NOT NULL,
  target_user_id UUID REFERENCES auth.users(id),
  target_entity_id UUID,
  details JSONB,
  timestamp TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create enterprise_leads for consultation requests
CREATE TABLE public.enterprise_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  company_size TEXT,
  required_stack JSONB,
  estimated_budget_usd NUMERIC(12, 2),
  tier_score INTEGER DEFAULT 0,
  message TEXT,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'converted', 'closed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Create referrals table for virality
CREATE TABLE public.referrals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  referrer_id UUID NOT NULL REFERENCES auth.users(id),
  referred_user_id UUID REFERENCES auth.users(id),
  referral_code TEXT NOT NULL UNIQUE,
  reward_claimed BOOLEAN DEFAULT false,
  reward_amount_usd NUMERIC(10, 2) DEFAULT 5.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  claimed_at TIMESTAMP WITH TIME ZONE
);

-- Enable RLS on all tables
ALTER TABLE public.vendors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nexus_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nexus_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.roadmap ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.internal_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.points_ledger ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_log ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enterprise_leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.referrals ENABLE ROW LEVEL SECURITY;

-- RLS Policies for vendors
CREATE POLICY "Vendors can view their own data" ON public.vendors
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage vendors" ON public.vendors
  FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Users can apply to be vendors" ON public.vendors
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RLS Policies for nexus_jobs
CREATE POLICY "Members can view open jobs" ON public.nexus_jobs
  FOR SELECT USING (
    auth.role() = 'authenticated' AND 
    (status = 'open' OR employer_id = auth.uid() OR service_provider_id = auth.uid())
  );

CREATE POLICY "Members can create jobs" ON public.nexus_jobs
  FOR INSERT WITH CHECK (auth.uid() = employer_id);

CREATE POLICY "Job parties can update" ON public.nexus_jobs
  FOR UPDATE USING (auth.uid() = employer_id OR auth.uid() = service_provider_id);

-- RLS Policies for nexus_reviews
CREATE POLICY "Users can view reviews about them" ON public.nexus_reviews
  FOR SELECT USING (auth.uid() = reviewee_id OR auth.uid() = reviewer_id);

CREATE POLICY "Job parties can submit reviews" ON public.nexus_reviews
  FOR INSERT WITH CHECK (auth.uid() = reviewer_id);

-- RLS Policies for roadmap
CREATE POLICY "Patrons can view roadmap" ON public.roadmap
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Admins can manage roadmap" ON public.roadmap
  FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for internal_ledger
CREATE POLICY "Users can view their own ledger" ON public.internal_ledger
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can manage ledger" ON public.internal_ledger
  FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for points_ledger
CREATE POLICY "Users can view their own points" ON public.points_ledger
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can manage points" ON public.points_ledger
  FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for audit_log
CREATE POLICY "Admins can view audit log" ON public.audit_log
  FOR SELECT USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "System can write to audit log" ON public.audit_log
  FOR INSERT WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for enterprise_leads
CREATE POLICY "Admins can manage leads" ON public.enterprise_leads
  FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Anyone can submit leads" ON public.enterprise_leads
  FOR INSERT WITH CHECK (true);

-- RLS Policies for referrals
CREATE POLICY "Users can view their referrals" ON public.referrals
  FOR SELECT USING (auth.uid() = referrer_id OR auth.uid() = referred_user_id);

CREATE POLICY "Users can create referrals" ON public.referrals
  FOR INSERT WITH CHECK (auth.uid() = referrer_id);

-- Add triggers for updated_at
CREATE TRIGGER update_vendors_updated_at BEFORE UPDATE ON public.vendors
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_nexus_jobs_updated_at BEFORE UPDATE ON public.nexus_jobs
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_roadmap_updated_at BEFORE UPDATE ON public.roadmap
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_internal_ledger_updated_at BEFORE UPDATE ON public.internal_ledger
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_points_ledger_updated_at BEFORE UPDATE ON public.points_ledger
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();