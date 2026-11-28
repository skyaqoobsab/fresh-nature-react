import { createContext, useContext, useEffect, useState } from 'react'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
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
      return 'The Google sign-in popup was blocked by your browser. Redirecting...'
    case 'auth/popup-timeout':
      return 'Google popup timed out or was blocked. Redirecting...'
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized in your Firebase Console. Add it under Authentication > Settings > Authorized domains.'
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
  const [redirectError, setRedirectError] = useState('')

  useEffect(() => {
    if (!auth) return

    // 1. Process redirect result if returning from signInWithRedirect
    getRedirectResult(auth)
      .then((result) => {
        if (result?.user) {
          setCurrentUser(result.user)
        }
      })
      .catch((error) => {
        console.error('[Fresh Nature Auth] Redirect authentication error:', error)
        setRedirectError(getFriendlyErrorMessage(error))
      })

    // 2. Listen to active auth state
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

  // 3. Sign In with Google (Popup with automatic Redirect fallback)
  const signInWithGoogle = async () => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      throw new Error(
        'Firebase Google Authentication is not configured yet. Please add your Firebase credentials to .env and enable Google in the Firebase Console.'
      )
    }

    try {
      // Race popup against a 3.5s timeout.
      // In browsers where third-party cookies or cross-origin iframes are restricted,
      // signInWithPopup hangs indefinitely without resolving or rejecting.
      // This timeout ensures it fails fast and smoothly initiates signInWithRedirect.
      const popupPromise = signInWithPopup(auth, googleProvider)

      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => {
          const timeoutErr = new Error(
            'Google popup timed out or was blocked by browser cross-origin policy.'
          )
          timeoutErr.code = 'auth/popup-timeout'
          reject(timeoutErr)
        }, 3500)
      })

      return await Promise.race([popupPromise, timeoutPromise])
    } catch (popupError) {
      const isPopupBlockedOrTimedOut =
        popupError?.code === 'auth/popup-blocked' ||
        popupError?.code === 'auth/popup-timeout' ||
        popupError?.code === 'auth/cancelled-popup-request' ||
        popupError?.code === 'auth/internal-error' ||
        popupError?.message?.toLowerCase().includes('popup')

      if (isPopupBlockedOrTimedOut) {
        console.warn(
          '[Fresh Nature Auth] Popup unavailable or blocked; redirecting to Google...',
          popupError
        )
        return await signInWithRedirect(auth, googleProvider)
      }

      // If user intentionally closed popup, throw the error
      throw popupError
    }
  }

  // 4. Explicit Direct Google Redirect Sign-In
  const signInWithGoogleRedirect = async () => {
    if (!isFirebaseConfigured || !auth || !googleProvider) {
      throw new Error(
        'Firebase Google Authentication is not configured yet. Please add your Firebase credentials to .env and enable Google in the Firebase Console.'
      )
    }
    return signInWithRedirect(auth, googleProvider)
  }

  // 5. Log Out
  const logout = async () => {
    if (!auth) {
      setCurrentUser(null)
      return
    }
    return signOut(auth)
  }

  // 6. Send Password Reset Email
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
    redirectError,
    clearRedirectError: () => setRedirectError(''),
    loginWithEmail,
    registerWithEmail,
    signInWithGoogle,
    signInWithGoogleRedirect,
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
