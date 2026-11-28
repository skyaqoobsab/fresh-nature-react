import { useState, useEffect } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useAuth, getFriendlyErrorMessage } from '../context/AuthContext'
import { useStore } from '../context/StoreContext'
import { Breadcrumbs, Container, Icon } from '../components/ui'
import { GoogleButton } from '../components/auth'

export default function AuthPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const {
    currentUser,
    loginWithEmail,
    registerWithEmail,
    signInWithGoogle,
    resetPassword,
    isFirebaseConfigured,
    redirectError,
  } = useAuth()
  const { showToast } = useStore()

  // Tab mode: syncs with route (/login vs /register) and user tab click
  const isRegisterRoute = location.pathname.includes('register')
  const [tabOverride, setTabOverride] = useState(null)
  const authMode = tabOverride ?? (isRegisterRoute ? 'register' : 'login')
  const setAuthMode = setTabOverride

  // Password visibility toggles
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // Loading and error states
  const [submitting, setSubmitting] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  // Determine post-login redirect destination
  const from = location.state?.from?.pathname || '/'

  // Auto-navigate if user is already logged in or returns successfully from redirect sign-in
  useEffect(() => {
    if (currentUser) {
      navigate(from, { replace: true })
    }
  }, [currentUser, from, navigate])

  const activeError = errorMessage || redirectError

  // Login form state
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)

  // Register form state
  const [regFullName, setRegFullName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPassword, setRegPassword] = useState('')
  const [regConfirmPassword, setRegConfirmPassword] = useState('')
  const [agreeTerms, setAgreeTerms] = useState(true)

  // Forgot Password modal state
  const [forgotModalOpen, setForgotModalOpen] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotSubmitting, setForgotSubmitting] = useState(false)
  const [forgotSuccess, setForgotSuccess] = useState(false)
  const [forgotError, setForgotError] = useState('')

  // 1. Handle Email Login
  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')

    if (!loginEmail.trim() || !loginPassword) {
      setErrorMessage('Please enter both your email address and password.')
      return
    }

    try {
      setSubmitting(true)
      await loginWithEmail(loginEmail, loginPassword)
      showToast('Welcome back to Fresh Nature!')
      navigate(from, { replace: true })
    } catch (err) {
      setErrorMessage(getFriendlyErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  // 2. Handle Registration
  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')

    if (!regFullName.trim()) {
      setErrorMessage('Please enter your full name.')
      return
    }
    if (!regEmail.trim()) {
      setErrorMessage('Please enter a valid email address.')
      return
    }
    if (regPassword.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.')
      return
    }
    if (regPassword !== regConfirmPassword) {
      setErrorMessage('Passwords do not match. Please verify both fields.')
      return
    }
    if (!agreeTerms) {
      setErrorMessage('Please agree to the Fresh Nature Terms of Service to continue.')
      return
    }

    try {
      setSubmitting(true)
      await registerWithEmail(regEmail, regPassword, regFullName)
      setSuccessMessage('Account registered successfully! Welcome to Fresh Nature.')
      showToast('Account created! Enjoy 10% OFF on your first harvest.')
      navigate(from, { replace: true })
    } catch (err) {
      setErrorMessage(getFriendlyErrorMessage(err))
    } finally {
      setSubmitting(false)
    }
  }

  // 3. Handle Google Authentication
  const handleGoogleSignIn = async () => {
    setErrorMessage('')
    setSuccessMessage('')
    try {
      setGoogleLoading(true)
      await signInWithGoogle()
      showToast('Signed in successfully with Google!')
      navigate(from, { replace: true })
    } catch (err) {
      if (err?.code !== 'auth/popup-closed-by-user') {
        setErrorMessage(getFriendlyErrorMessage(err))
      }
    } finally {
      setGoogleLoading(false)
    }
  }

  // 4. Handle Password Reset
  const handleForgotSubmit = async (e) => {
    e.preventDefault()
    setForgotError('')
    if (!forgotEmail.trim()) {
      setForgotError('Please enter your registered email address.')
      return
    }

    try {
      setForgotSubmitting(true)
      await resetPassword(forgotEmail)
      setForgotSuccess(true)
      showToast('Password reset email sent!')
    } catch (err) {
      setForgotError(getFriendlyErrorMessage(err))
    } finally {
      setForgotSubmitting(false)
    }
  }

  return (
    <Container className="py-space-md max-w-5xl">
      <Breadcrumbs
        items={[
          { label: authMode === 'login' ? 'Sign In' : 'Create Account' },
        ]}
      />

      {/* Firebase Setup Advisory Banner when .env credentials are not yet populated */}
      {!isFirebaseConfigured && (
        <div className="mb-6 p-4 rounded-2xl bg-secondary-container/60 border border-secondary text-primary shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Icon name="info" size={22} className="text-secondary shrink-0 mt-0.5" />
            <div>
              <p className="font-label-md font-bold leading-tight">
                Firebase Authentication Setup Ready
              </p>
              <p className="font-body-sm text-on-surface-variant text-[13px] mt-0.5">
                Add your Firebase Project credentials to <code className="bg-surface-container px-1.5 py-0.5 rounded font-mono">.env</code> to activate live Google Sign-In and cloud authentication.
              </p>
            </div>
          </div>
          <a
            href="https://console.firebase.google.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3.5 py-1.5 rounded-xl bg-primary text-on-primary font-label-sm font-semibold hover:bg-primary-container transition-colors shrink-0 flex items-center gap-1 self-start sm:self-auto"
          >
            <span>Firebase Console</span>
            <Icon name="open_in_new" size={14} />
          </a>
        </div>
      )}

      <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm border border-surface-container/60 flex flex-col lg:flex-row my-2">
        {/* Left Column: Brand Story & Trust Perks */}
        <div className="w-full lg:w-5/12 bg-primary text-on-primary p-8 md:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-56 h-56 bg-secondary rounded-full blur-3xl opacity-30 pointer-events-none"></div>

          <div className="space-y-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-secondary-fixed shadow-sm">
                <Icon name="eco" size={24} />
              </div>
              <div>
                <span className="font-title-md font-bold text-surface-bright tracking-tight block leading-none">
                  Fresh Nature
                </span>
                <span className="font-label-sm text-secondary-fixed text-[11px] uppercase tracking-wider block mt-0.5">
                  100% Certified Organic
                </span>
              </div>
            </div>

            <div>
              <h2 className="font-headline-md text-headline-md font-bold text-surface-bright leading-tight">
                Freshness Uncompromised, Every Sunrise.
              </h2>
              <p className="font-body-sm text-primary-fixed-dim mt-2 leading-relaxed">
                Join over 50,000 health-conscious households receiving hand-picked orchard fruits,
                pesticide-free vegetables, and wholesome pantry superfoods delivered in cold-chain
                vans.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary/30 flex items-center justify-center text-secondary-fixed shrink-0 mt-0.5">
                  <Icon name="verified" size={18} />
                </div>
                <div>
                  <h4 className="font-label-md font-semibold text-surface-bright">
                    100% Organic & Chemical Free
                  </h4>
                  <p className="text-body-sm text-primary-fixed-dim">
                    Batch-tested gas chromatography with zero toxic residues.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary/30 flex items-center justify-center text-secondary-fixed shrink-0 mt-0.5">
                  <Icon name="bolt" size={18} />
                </div>
                <div>
                  <h4 className="font-label-md font-semibold text-surface-bright">
                    Express 3-Hour Metro Dispatch
                  </h4>
                  <p className="text-body-sm text-primary-fixed-dim">
                    Plucked at dawn and chilled at 4°C directly to your door.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary/30 flex items-center justify-center text-secondary-fixed shrink-0 mt-0.5">
                  <Icon name="loyalty" size={18} />
                </div>
                <div>
                  <h4 className="font-label-md font-semibold text-surface-bright">
                    Harvest Member Rewards
                  </h4>
                  <p className="text-body-sm text-primary-fixed-dim">
                    Enjoy 10% OFF on registration + complimentary seasonal tastings.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 relative z-10">
            <div className="p-4 rounded-xl bg-primary-container/40 border border-primary-container/60 space-y-1">
              <div className="flex items-center gap-1 text-on-tertiary-container">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Icon key={i} name="star" size={16} filled />
                ))}
                <span className="font-label-sm font-bold text-surface-bright ml-1">4.9 / 5.0</span>
              </div>
              <p className="text-body-sm text-primary-fixed-dim italic text-[13px]">
                “The sweetest apples and crunchiest almonds we have ever had delivered.”
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Login & Register Forms */}
        <div className="w-full lg:w-7/12 p-5 sm:p-8 md:p-12 flex flex-col justify-center">
          {/* Segmented Tab Switcher */}
          <div className="bg-surface-container-low p-1.5 rounded-2xl flex items-center mb-6">
            <button
              type="button"
              onClick={() => {
                setAuthMode('login')
                setErrorMessage('')
                setSuccessMessage('')
              }}
              className={`flex-1 py-2.5 sm:py-3 px-2 text-center text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                authMode === 'login'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon name="lock_open" size={18} />
              <span>Sign In</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('register')
                setErrorMessage('')
                setSuccessMessage('')
              }}
              className={`flex-1 py-2.5 sm:py-3 px-2 text-center text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 cursor-pointer ${
                authMode === 'register'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon name="person_add" size={18} />
              <span>Create Account</span>
              <span className="bg-secondary-container text-on-secondary-fixed text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ml-0.5 hidden sm:inline">
                10% OFF
              </span>
            </button>
          </div>

          {/* Error & Success Feedback Alerts */}
          {activeError && (
            <div className="mb-5 p-3.5 rounded-xl bg-error/10 border border-error/30 text-error flex items-start gap-2.5 text-body-sm font-medium animate-fade-in">
              <Icon name="error" size={20} className="shrink-0 mt-0.5" />
              <span>{activeError}</span>
            </div>
          )}

          {successMessage && (
            <div className="mb-5 p-3.5 rounded-xl bg-secondary-container text-on-secondary-fixed border border-secondary flex items-start gap-2.5 text-body-sm font-medium animate-fade-in">
              <Icon name="check_circle" size={20} className="shrink-0 mt-0.5" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Google Sign In/Up Button at Top */}
          <div className="mb-6 space-y-3">
            <GoogleButton
              onClick={handleGoogleSignIn}
              loading={googleLoading}
              disabled={submitting}
              label={authMode === 'login' ? 'Continue with Google' : 'Sign up with Google'}
            />
            <div className="relative flex items-center justify-center">
              <div className="w-full border-t border-surface-container"></div>
              <span className="absolute bg-surface-container-lowest px-3 text-label-sm text-outline font-medium">
                or with email
              </span>
            </div>
          </div>

          {authMode === 'login' ? (
            /* ================= LOGIN FORM ================= */
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="loginEmail"
                  className="block font-label-md font-semibold text-on-surface"
                >
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Icon
                    name="alternate_email"
                    size={20}
                    className="absolute left-3.5 text-on-surface-variant pointer-events-none"
                  />
                  <input
                    id="loginEmail"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="e.g. priya.sharma@example.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-surface-container-low focus:bg-surface-container-lowest rounded-xl text-on-surface font-body-md border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="loginPassword"
                    className="block font-label-md font-semibold text-on-surface"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setForgotModalOpen(true)
                      setForgotEmail(loginEmail)
                      setForgotSuccess(false)
                      setForgotError('')
                    }}
                    className="font-label-sm text-secondary hover:text-primary hover:underline font-semibold transition-colors cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative flex items-center">
                  <Icon
                    name="lock"
                    size={20}
                    className="absolute left-3.5 text-on-surface-variant pointer-events-none"
                  />
                  <input
                    id="loginPassword"
                    type={showPassword ? 'text' : 'password'}
                    required
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full pl-11 pr-11 py-3 bg-surface-container-low focus:bg-surface-container-lowest rounded-xl text-on-surface font-body-md border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                  >
                    <Icon name={showPassword ? 'visibility_off' : 'visibility'} size={20} />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between py-1">
                <label className="flex items-center gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary cursor-pointer"
                  />
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    Keep me signed in
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary hover:bg-primary-container text-on-primary py-3.5 px-6 rounded-xl font-label-lg font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-[0.99] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <span className="inline-flex items-center gap-2">
                    <Icon name="progress_activity" size={18} className="animate-spin text-secondary-fixed" />
                    <span>Signing in...</span>
                  </span>
                ) : (
                  <>
                    <span>Sign In to Fresh Nature</span>
                    <Icon name="arrow_forward" size={18} />
                  </>
                )}
              </button>
            </form>
          ) : (
            /* ================= REGISTER FORM ================= */
            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="regName"
                  className="block font-label-md font-semibold text-on-surface"
                >
                  Full Name
                </label>
                <div className="relative flex items-center">
                  <Icon
                    name="badge"
                    size={20}
                    className="absolute left-3.5 text-on-surface-variant pointer-events-none"
                  />
                  <input
                    id="regName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g. Priya Sharma"
                    value={regFullName}
                    onChange={(e) => setRegFullName(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-surface-container-low focus:bg-surface-container-lowest rounded-xl text-on-surface font-body-md border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="regEmail"
                  className="block font-label-md font-semibold text-on-surface"
                >
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <Icon
                    name="alternate_email"
                    size={20}
                    className="absolute left-3.5 text-on-surface-variant pointer-events-none"
                  />
                  <input
                    id="regEmail"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="name@example.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-surface-container-low focus:bg-surface-container-lowest rounded-xl text-on-surface font-body-md border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label
                    htmlFor="regPassword"
                    className="block font-label-md font-semibold text-on-surface"
                  >
                    Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="regPassword"
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="new-password"
                      placeholder="Min. 6 chars"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="w-full pl-3 pr-10 py-3 bg-surface-container-low focus:bg-surface-container-lowest rounded-xl text-on-surface font-body-md border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary transition-all text-sm"
                    />
                    <button
                      type="button"
                      aria-label="Toggle password"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    >
                      <Icon name={showPassword ? 'visibility_off' : 'visibility'} size={18} />
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="regConfirmPassword"
                    className="block font-label-md font-semibold text-on-surface"
                  >
                    Confirm Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="regConfirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      required
                      autoComplete="new-password"
                      placeholder="Repeat password"
                      value={regConfirmPassword}
                      onChange={(e) => setRegConfirmPassword(e.target.value)}
                      className="w-full pl-3 pr-10 py-3 bg-surface-container-low focus:bg-surface-container-lowest rounded-xl text-on-surface font-body-md border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary transition-all text-sm"
                    />
                    <button
                      type="button"
                      aria-label="Toggle confirm password"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    >
                      <Icon name={showConfirmPassword ? 'visibility_off' : 'visibility'} size={18} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="py-1">
                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 rounded text-primary focus:ring-0 accent-primary cursor-pointer mt-0.5"
                  />
                  <span className="font-label-sm text-label-sm text-on-surface-variant">
                    I agree to Fresh Nature's{' '}
                    <Link to="/about" className="text-primary font-semibold hover:underline">
                      Terms of Service
                    </Link>{' '}
                    and{' '}
                    <Link to="/about" className="text-primary font-semibold hover:underline">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary hover:bg-primary-container text-on-primary py-3.5 px-6 rounded-xl font-label-lg font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-[0.99] disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <span className="inline-flex items-center gap-2">
                    <Icon name="progress_activity" size={18} className="animate-spin text-secondary-fixed" />
                    <span>Creating your account...</span>
                  </span>
                ) : (
                  <>
                    <span>Create Fresh Nature Account</span>
                    <Icon name="eco" size={18} className="text-secondary-fixed" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-surface-container space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-surface-container">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-primary">
                  <Icon name="lock_reset" size={18} />
                </div>
                <h3 className="font-title-md font-bold text-primary">Reset Password</h3>
              </div>
              <button
                type="button"
                onClick={() => setForgotModalOpen(false)}
                className="p-1 rounded-full text-on-surface-variant hover:bg-surface-container transition-colors cursor-pointer"
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            {forgotSuccess ? (
              <div className="p-4 rounded-2xl bg-secondary-container/40 border border-secondary text-center space-y-2">
                <Icon name="mark_email_read" size={32} className="text-secondary mx-auto" />
                <h4 className="font-title-md font-bold text-primary">Reset Email Dispatched</h4>
                <p className="text-body-sm text-on-surface-variant">
                  We sent password reset instructions to{' '}
                  <strong className="text-primary">{forgotEmail}</strong>. Please check your inbox.
                </p>
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(false)}
                  className="mt-2 w-full py-2.5 rounded-xl bg-primary text-on-primary font-label-md font-semibold hover:bg-primary-container transition-colors"
                >
                  Return to Sign In
                </button>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <p className="text-body-sm text-on-surface-variant">
                  Enter your verified account email. We'll send you an encrypted link to reset your
                  password.
                </p>

                {forgotError && (
                  <div className="p-3 rounded-xl bg-error/10 border border-error/30 text-error text-body-sm font-medium flex items-center gap-2">
                    <Icon name="error" size={18} className="shrink-0" />
                    <span>{forgotError}</span>
                  </div>
                )}

                <div className="space-y-1">
                  <label htmlFor="forgotEmailInput" className="font-label-sm font-semibold text-on-surface">
                    Email Address
                  </label>
                  <input
                    id="forgotEmailInput"
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-surface-container-low rounded-xl text-on-surface font-body-sm border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setForgotModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-on-surface-variant hover:bg-surface-container font-label-md font-semibold transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={forgotSubmitting}
                    className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md font-semibold shadow-sm transition-all disabled:opacity-60 cursor-pointer"
                  >
                    {forgotSubmitting ? 'Sending Link...' : 'Send Reset Link'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </Container>
  )
}
