import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'

/**
 * Safely sanitizes environment variable strings, trimming whitespace
 * and removing any accidental surrounding quotes added in dashboard UIs.
 */
const cleanEnv = (val) => {
  if (!val || typeof val !== 'string') return ''
  return val.trim().replace(/^["']|["']$/g, '').trim()
}

const firebaseConfig = {
  apiKey: cleanEnv(import.meta.env.VITE_FIREBASE_API_KEY),
  authDomain: cleanEnv(import.meta.env.VITE_FIREBASE_AUTH_DOMAIN),
  projectId: cleanEnv(import.meta.env.VITE_FIREBASE_PROJECT_ID),
  storageBucket: cleanEnv(import.meta.env.VITE_FIREBASE_STORAGE_BUCKET),
  messagingSenderId: cleanEnv(import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID),
  appId: cleanEnv(import.meta.env.VITE_FIREBASE_APP_ID),
  measurementId: cleanEnv(import.meta.env.VITE_FIREBASE_MEASUREMENT_ID),
}

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  firebaseConfig.apiKey !== 'your_firebase_api_key_here' &&
  !firebaseConfig.apiKey.includes('placeholder')
)

let app = null
let auth = null
let googleProvider = null

if (isFirebaseConfigured) {
  try {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)
    auth = getAuth(app)
    googleProvider = new GoogleAuthProvider()
    // Configure Google provider defaults
    googleProvider.setCustomParameters({
      prompt: 'select_account',
    })
  } catch (error) {
    console.error('Failed to initialize Firebase Auth:', error)
  }
} else if (typeof window !== 'undefined') {
  console.warn(
    '[Fresh Nature Auth] Missing Firebase configuration. In Vercel, ensure VITE_FIREBASE_* variables are set in Project Settings and a new Redeployment is triggered.',
    {
      hasApiKey: Boolean(firebaseConfig.apiKey),
      hasProjectId: Boolean(firebaseConfig.projectId),
      hasAuthDomain: Boolean(firebaseConfig.authDomain),
    }
  )
}

export { app, auth, googleProvider }
