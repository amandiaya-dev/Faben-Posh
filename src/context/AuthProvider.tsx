import { useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { supabase } from '../lib/supabase'
import { AuthContext, type AuthContextType } from './AuthContext'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let isMounted = true
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (isMounted) { setIsAuthenticated(!!session); setLoading(false) }
    }
    checkSession()
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (isMounted) { setIsAuthenticated(!!session); setLoading(false) }
    })
    return () => { isMounted = false; subscription.unsubscribe() }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    return !error
  }

  const logout = async (): Promise<void> => { await supabase.auth.signOut() }

  const value: AuthContextType = { isAuthenticated, login, logout }
  if (loading) return null
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}