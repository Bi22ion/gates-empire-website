 import { useEffect, useState } from "react";
import { User, Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export type UserTier = 'spectator' | 'member' | 'patron' | null;

interface AuthState {
  user: User | null;
  session: Session | null;
  loading: boolean;
  tier: UserTier;
  isAdmin: boolean;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    session: null,
    loading: true,
    tier: null,
    isAdmin: false,
  });

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setAuthState(prev => ({
          ...prev,
          session,
          user: session?.user ?? null,
        }));

        // Defer additional data fetching
        if (session?.user) {
          // This timeout ensures the state update is quick, and data fetching runs soon after.
          setTimeout(async () => { 
            await fetchUserTier(session.user.id);
            await checkAdminRole(session.user.id);
          }, 0);
        } else {
          setAuthState(prev => ({
            ...prev,
            tier: 'spectator',
            isAdmin: false,
            loading: false,
          }));
        }
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setAuthState(prev => ({
        ...prev,
        session,
        user: session?.user ?? null,
      }));

      if (session?.user) {
        setTimeout(async () => {
          await fetchUserTier(session.user.id);
          await checkAdminRole(session.user.id);
        }, 0);
      } else {
        setAuthState(prev => ({
          ...prev,
          tier: 'spectator',
          isAdmin: false,
          loading: false,
        }));
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchUserTier = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('subscription_tiers')
        .select('tier')
        .eq('user_id', userId)
        .maybeSingle();

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching user tier:', error);
      }

      setAuthState(prev => ({
        ...prev,
        tier: (data?.tier as UserTier) || 'spectator',
        loading: false,
      }));
    } catch (error) {
      console.error('Error fetching user tier:', error);
      setAuthState(prev => ({
        ...prev,
        tier: 'spectator',
        loading: false,
      }));
    }
  };

  const checkAdminRole = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userId)
        .eq('role', 'admin')
        .maybeSingle();

      if (error && error.code !== 'PGRST116') {
        console.error('Error checking admin role:', error);
      }

      setAuthState(prev => ({
        ...prev,
        isAdmin: !!data,
      }));
    } catch (error) {
      console.error('Error checking admin role:', error);
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      // Log successful sign-in for debugging
      if (!error) {
        console.log("Sign in successful", data);
      }
      
      return { data, error };
    } catch (err) {
      console.error("Sign in error:", err);
      return { error: err as any };
    }
  };

  const signUp = async (email: string, password: string) => {
    try {
      // NOTE: This redirect URL is where the user lands AFTER they click the confirmation link in their email.
      const redirectUrl = `${window.location.origin}/`; 
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: redirectUrl,
          data: {
            tier: 'spectator', // Default tier for new users
          }
        },
      });
      
      // If signup initiation is successful, create initial database records
      if (!error && data?.user) {
        try {
          // Create initial subscription tier record
          await supabase.from('subscription_tiers').upsert({
            user_id: data.user.id,
            tier: 'spectator',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          });
          
          // Create initial profile
          await supabase.from('profiles').upsert({
            user_id: data.user.id,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          });
          
          // --- FIX APPLIED HERE: The auto sign-in logic is removed ---
          // The sign-up function now correctly finishes after sending the confirmation email.
          
        } catch (dbError) {
          console.error("Error creating initial user records:", dbError);
        }
      }
      
      return { data, error };
    } catch (err) {
      console.error("Sign up error:", err);
      return { error: err as any };
    }
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    return { error };
  };

  return {
    ...authState,
    signIn,
    signUp,
    signOut,
  };
};
