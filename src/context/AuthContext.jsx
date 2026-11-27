import { createContext, useContext, useEffect, useState } from 'react'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged,
} from 'firebase/auth'
import { auth, googleProvider, isFirebaseConfigured } from '../config/firebase'

const AuthContext = createContext(null)

// eslint-disable-next-line react-refresh/only-export-components
export function getFriendlyErrorMessage(error) {
  if (!error) return ''
  const code = error.code || ''
  switch (code) {
    case 'auth/user-not-found':
      return 'No account found with this email address.'
    case 'auth/wrong-password':
      return 'Incorrect password. Please double check and try again.'
    case 'auth/invalid-credential':
      return 'Invalid email or password. Please verify your credentials.'
    case 'auth/email-already-in-use':
      return 'An account already exists with this email address. Please sign in.'
    case 'auth/weak-password':
      return 'Password should be at least 6 characters long.'
    case 'auth/invalid-email':
      return 'Please enter a valid email address.'
    case 'auth/popup-closed-by-user':
      return 'Google sign-in was cancelled before completion.'
    case 'auth/popup-blocked':
      return 'The sign-in popup was blocked by your browser. Please allow popups.'
    case 'auth/unauthorized-domain':
      return 'This domain (localhost) is not authorized in your Firebase Console. Add it under Authentication > Settings > Authorized domains.'
    case 'auth/operation-not-allowed':
      return 'This sign-in method is not enabled in your Firebase Console (Authentication > Sign-in method).'
    case 'auth/network-request-failed':
      return 'Network error. Please check your internet connection.'
    case 'auth/too-many-requests':
      return 'Access to this account has been temporarily disabled due to many failed login attempts. Reset your password or try again later.'
    default:
      return error.message || 'An unexpected authentication error occurred.'
  }
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(auth))

  useEffect(() => {
    if (!auth) return

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  // 1. Sign In with Email & Password
  const loginWithEmail = async (email, password) => {
    if (!isFirebaseConfigured || !auth) {
      throw new Error(
        'Firebase Authentication is not configured yet. Please add your Firebase API keys to .env'
      )
    }
    return signInWithEmailAndPassword(auth, email.trim(), password)
  }

  // 2. Register with Email, Password & Display Name
  const registerWithEmail = async (email, password, fullName) => {
    if (!isFirebaseConfigured || !auth) {
      throw new Error(
        'Firebase Authentication is not configured yet. Please add your Firebase API keys to .env'
      )
    }
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email.trim(),
      password
    )
    if (fullName && userCredential.user) {
      await updateProfile(userCredential.user, {
        displayName: fullName.trim(),
      })
      // Refresh current user reference with new profile
      setCurrentUser({
        ...userCredential.user,
        displayName: fullName.trim(),
      })
    }
    return userCredential
  }

  // 3. Sign In with Google Popup
  const signInWithGoogle = async () => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      throw new Error(
        'Firebase Google Authentication is not configured yet. Please add your Firebase credentials to .env and enable Google in the Firebase Console.'
      )
    }
    return signInWithPopup(auth, googleProvider)
  }

  // 4. Log Out
  const logout = async () => {
    if (!auth) {
      setCurrentUser(null)
      return
    }
    return signOut(auth)
  }

  // 5. Send Password Reset Email
  const resetPassword = async (email) => {
    if (!isFirebaseConfigured || !auth) {
      throw new Error(
        'Firebase Authentication is not configured yet. Please add your Firebase API keys to .env'
      )
    }
    return sendPasswordResetEmail(auth, email.trim())
  }

  const value = {
    currentUser,
    userProfile: currentUser
      ? {
          displayName: currentUser.displayName || currentUser.email?.split('@')[0] || 'Nature Lover',
          email: currentUser.email || '',
          photoURL: currentUser.photoURL || null,
          uid: currentUser.uid,
          isGoogleUser: currentUser.providerData?.some(
            (p) => p.providerId === 'google.com'
          ),
        }
      : null,
    loading,
    isFirebaseConfigured,
    loginWithEmail,
    registerWithEmail,
    signInWithGoogle,
    logout,
    resetPassword,
  }

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
