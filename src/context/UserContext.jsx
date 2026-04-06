import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { supabase } from '../lib/supabase';

const UserContext = createContext();

export function UserProvider({ children }) {
  const { user: auth0User, isAuthenticated, isLoading: auth0Loading } = useAuth0();
  const [dbUser, setDbUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function syncUser() {
      if (!isAuthenticated || !auth0User) {
        setDbUser(null);
        setLoading(false);
        return;
      }

      try {
        // Automatically check if user exists in our Supabase users table by auth0_id
        const { data: existingUsers, error: selectError } = await supabase
          .from('users')
          .select('*')
          .eq('auth0_id', auth0User.sub)
          .limit(1);

        if (selectError) {
          console.error("Error fetching user from Supabase", selectError);
          setLoading(false);
          return;
        }

        if (existingUsers && existingUsers.length > 0) {
          // User exists, update last_active
          const existingUser = existingUsers[0];
          await supabase
            .from('users')
            .update({ last_active_at: new Date().toISOString() })
            .eq('id', existingUser.id);
            
          setDbUser(existingUser);
        } else {
          // New user! Insert into Supabase
          const { data: newUser, error: insertError } = await supabase
            .from('users')
            .insert([{
              auth0_id: auth0User.sub,
              email: auth0User.email,
              name: auth0User.name || auth0User.nickname,
              role: 'individual', // Default role
              xp: 0,
              streak: 0
            }])
            .select()
            .single();

          if (insertError) {
            console.error("Error inserting new user", insertError);
          } else {
            setDbUser(newUser);
          }
        }
      } catch (err) {
         console.error("Sync user crash:", err);
      }
      
      setLoading(false);
    }

    if (!auth0Loading) {
      syncUser();
    }
  }, [auth0User, isAuthenticated, auth0Loading]);

  // Expose an updater function for things like Role changing on Onboarding
  const updateDbUser = async (updates) => {
    if (!dbUser) return;
    
    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', dbUser.id)
      .select()
      .single();
      
    if (!error && data) {
      setDbUser(data);
    }
  };

  const addXP = async (amount) => {
    if (!dbUser) return;
    const newXP = dbUser.xp + amount;
    
    const { data, error } = await supabase
      .from('users')
      .update({ xp: newXP })
      .eq('id', dbUser.id)
      .select()
      .single();
      
    if (!error && data) {
      setDbUser(data);
    }
  }

  const value = {
    auth0User,
    dbUser,
    isLoading: loading || auth0Loading,
    isAuthenticated,
    updateDbUser,
    addXP
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}
