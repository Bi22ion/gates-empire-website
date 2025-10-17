-- Chronos Finance Engine: Core Tables

-- Virtual Cards Management
CREATE TABLE public.virtual_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  card_status TEXT NOT NULL DEFAULT 'pending' CHECK (card_status IN ('pending', 'kyc_required', 'active', 'suspended', 'expired')),
  card_number_encrypted TEXT,
  card_last_4 TEXT,
  kyc_verified BOOLEAN DEFAULT false,
  kyc_verified_at TIMESTAMP WITH TIME ZONE,
  acquisition_fee_paid NUMERIC(10, 2) DEFAULT 49.00,
  acquisition_date TIMESTAMP WITH TIME ZONE DEFAULT now(),
  last_renewal_date TIMESTAMP WITH TIME ZONE,
  next_renewal_date TIMESTAMP WITH TIME ZONE,
  annual_transactions_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Transaction History
CREATE TABLE public.ledger_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  transaction_type TEXT NOT NULL CHECK (transaction_type IN ('deposit', 'withdrawal', 'purchase', 'refund', 'points_redemption', 'referral_bonus', 'card_fee')),
  amount_usd NUMERIC(10, 2) NOT NULL,
  balance_after NUMERIC(10, 2) NOT NULL,
  description TEXT,
  external_reference TEXT,
  status TEXT DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'failed', 'reversed')),
  is_withdrawal_eligible BOOLEAN DEFAULT true,
  withdrawal_available_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Points Activity Log
CREATE TABLE public.points_activity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  activity_type TEXT NOT NULL CHECK (activity_type IN ('engagement', 'content_contribution', 'referral', 'purchase', 'redemption')),
  points_earned INTEGER DEFAULT 0,
  points_spent INTEGER DEFAULT 0,
  description TEXT,
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Card Renewal Tracking
CREATE TABLE public.card_renewals (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  renewal_year INTEGER NOT NULL,
  fee_amount NUMERIC(10, 2) DEFAULT 5.00,
  fee_waived BOOLEAN DEFAULT false,
  waive_reason TEXT,
  transactions_in_period INTEGER DEFAULT 0,
  paid_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.virtual_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ledger_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.points_activity ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.card_renewals ENABLE ROW LEVEL SECURITY;

-- RLS Policies for virtual_cards
CREATE POLICY "Users can view their own card" ON public.virtual_cards
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own card application" ON public.virtual_cards
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admins can manage all cards" ON public.virtual_cards
  FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for ledger_transactions
CREATE POLICY "Users can view their own transactions" ON public.ledger_transactions
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can create transactions" ON public.ledger_transactions
  FOR INSERT WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for points_activity
CREATE POLICY "Users can view their own points activity" ON public.points_activity
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "System can log points activity" ON public.points_activity
  FOR INSERT WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- RLS Policies for card_renewals
CREATE POLICY "Users can view their renewal history" ON public.card_renewals
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage renewals" ON public.card_renewals
  FOR ALL USING (has_role(auth.uid(), 'admin'::app_role));

-- Triggers for updated_at
CREATE TRIGGER update_virtual_cards_updated_at 
  BEFORE UPDATE ON public.virtual_cards
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Indexes for performance
CREATE INDEX idx_ledger_transactions_user_id ON public.ledger_transactions(user_id);
CREATE INDEX idx_ledger_transactions_created_at ON public.ledger_transactions(created_at DESC);
CREATE INDEX idx_points_activity_user_id ON public.points_activity(user_id);
CREATE INDEX idx_points_activity_created_at ON public.points_activity(created_at DESC);
CREATE INDEX idx_virtual_cards_user_id ON public.virtual_cards(user_id);
CREATE INDEX idx_card_renewals_user_id ON public.card_renewals(user_id);

-- Function to update ledger balance after transaction
CREATE OR REPLACE FUNCTION update_ledger_balance()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE public.internal_ledger
  SET balance_usd = NEW.balance_after,
      updated_at = now()
  WHERE user_id = NEW.user_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER after_transaction_update_balance
  AFTER INSERT ON public.ledger_transactions
  FOR EACH ROW
  WHEN (NEW.status = 'completed')
  EXECUTE FUNCTION update_ledger_balance();

-- Function to track annual card transactions
CREATE OR REPLACE FUNCTION increment_card_transactions()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.transaction_type IN ('purchase', 'withdrawal') THEN
    UPDATE public.virtual_cards
    SET annual_transactions_count = annual_transactions_count + 1,
        updated_at = now()
    WHERE user_id = NEW.user_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER track_card_usage
  AFTER INSERT ON public.ledger_transactions
  FOR EACH ROW
  WHEN (NEW.status = 'completed')
  EXECUTE FUNCTION increment_card_transactions();