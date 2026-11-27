import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useStore } from '../context/StoreContext'
import { Breadcrumbs, Container, Icon } from '../components/ui'

export default function AuthPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { setUser, showToast } = useStore()

  const initialMode = location.pathname.includes('register') ? 'register' : 'login'
  const [authMode, setAuthMode] = useState(initialMode)
  const [showPassword, setShowPassword] = useState(false)

  // Login form state
  const [loginEmail, setLoginEmail] = useState('priya.sharma@example.com')
  const [loginPassword, setLoginPassword] = useState('FreshHarvest2024!')

  // Register form state
  const [regName, setRegName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPhone, setRegPhone] = useState('')
  const [regPassword, setRegPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    setUser({
      name: 'Priya Sharma',
      email: loginEmail,
      phone: '+91 98201 23456',
      memberSince: 'March 2024',
      tier: 'Nature Gold Member',
    })
    showToast('Welcome back to Fresh Nature, Priya!')
    navigate('/account')
  }

  const handleRegister = (e) => {
    e.preventDefault()
    setUser({
      name: regName || 'Nature Enthusiast',
      email: regEmail,
      phone: regPhone,
      memberSince: 'Today',
      tier: 'Welcome Member (10% OFF)',
    })
    showToast('Account created successfully! Enjoy 10% OFF on your first harvest.')
    navigate('/account')
  }

  const handleSocialLogin = (provider) => {
    setUser({
      name: 'Google User',
      email: 'user@gmail.com',
      phone: '+91 98765 00000',
      memberSince: 'Today',
      tier: 'Nature Member',
    })
    showToast(`Signed in with ${provider}!`)
    navigate('/account')
  }

  return (
    <Container className="py-space-md max-w-5xl">
      <Breadcrumbs items={[{ label: authMode === 'login' ? 'Sign In' : 'Create Account' }]} />

      <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-sm border border-surface-container/60 flex flex-col lg:flex-row my-4">
        {/* Left Column: Brand Story & Perks */}
        <div className="w-full lg:w-5/12 bg-primary text-on-primary p-8 md:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-16 -top-16 w-56 h-56 bg-secondary rounded-full blur-3xl opacity-30 pointer-events-none"></div>

          <div className="space-y-6 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-container flex items-center justify-center text-secondary-fixed">
                <Icon name="eco" size={24} />
              </div>
              <span className="font-title-md font-bold text-surface-bright tracking-tight">
                Fresh Nature
              </span>
            </div>

            <div>
              <h2 className="font-headline-md text-headline-md font-bold text-surface-bright leading-tight">
                Freshness Uncompromised, Every Sunrise.
              </h2>
              <p className="font-body-sm text-primary-fixed-dim mt-2 leading-relaxed">
                Join over 50,000 households enjoying unpolished, tree-ripened organic fruits and
                daily farm harvests delivered in cold-chain vans.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-full bg-secondary/30 flex items-center justify-center text-secondary-fixed shrink-0 mt-0.5">
                  <Icon name="verified" size={16} />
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
                <div className="w-7 h-7 rounded-full bg-secondary/30 flex items-center justify-center text-secondary-fixed shrink-0 mt-0.5">
                  <Icon name="bolt" size={16} />
                </div>
                <div>
                  <h4 className="font-label-md font-semibold text-surface-bright">
                    Express 3-Hour Metro Dispatch
                  </h4>
                  <p className="text-body-sm text-primary-fixed-dim">
                    Plucked at dawn and chilled at 4°C to your doorstep.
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

        {/* Right Column: Forms */}
        <div className="w-full lg:w-7/12 p-8 sm:p-10 md:p-12 flex flex-col justify-center">
          {/* Segmented Tab Switcher */}
          <div className="bg-surface-container-low p-1 rounded-xl flex items-center mb-8">
            <button
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-2.5 text-center font-title-md text-title-md font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                authMode === 'login'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon name="lock_open" size={18} />
              <span>Sign In</span>
            </button>
            <button
              onClick={() => setAuthMode('register')}
              className={`flex-1 py-2.5 text-center font-title-md text-title-md font-semibold rounded-lg transition-all flex items-center justify-center gap-2 ${
                authMode === 'register'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <Icon name="person_add" size={18} />
              <span>Create Account</span>
            </button>
          </div>

          {authMode === 'login' ? (
            /* SIGN IN FORM */
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-1">
                <label className="block font-label-md font-semibold text-on-surface">
                  Email or Mobile Number
                </label>
                <div className="relative flex items-center">
                  <Icon
                    name="alternate_email"
                    size={20}
                    className="absolute left-3.5 text-on-surface-variant"
                  />
                  <input
                    type="text"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-surface-container-low rounded-xl text-on-surface font-body-md border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="block font-label-md font-semibold text-on-surface">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => showToast('Password reset link sent to registered email!')}
                    className="font-label-sm text-secondary hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative flex items-center">
                  <Icon name="lock" size={20} className="absolute left-3.5 text-on-surface-variant" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full pl-11 pr-11 py-3 bg-surface-container-low rounded-xl text-on-surface font-body-md border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-on-surface-variant hover:text-primary"
                  >
                    <Icon name={showPassword ? 'visibility_off' : 'visibility'} size={20} />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-container text-on-primary py-3.5 rounded-xl font-label-lg font-semibold flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <span>Sign In to Fresh Nature</span>
                <Icon name="arrow_forward" size={18} />
              </button>
            </form>
          ) : (
            /* REGISTER FORM */
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-1">
                <label className="block font-label-md font-semibold text-on-surface">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Priya Sharma"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  className="w-full px-4 py-3 bg-surface-container-low rounded-xl text-on-surface font-body-md border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block font-label-md font-semibold text-on-surface">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-surface-container-low rounded-xl text-on-surface font-body-md border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block font-label-md font-semibold text-on-surface">Phone</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-surface-container-low rounded-xl text-on-surface font-body-md border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block font-label-md font-semibold text-on-surface">
                  Create Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="At least 8 characters"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-surface-container-low rounded-xl text-on-surface font-body-md border border-surface-container focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary-container text-on-primary py-3.5 rounded-xl font-label-lg font-semibold flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <span>Create Fresh Nature Account</span>
                <Icon name="eco" size={18} className="text-secondary-fixed" />
              </button>
            </form>
          )}

          {/* Social Sign-in Divider */}
          <div className="mt-8 pt-6 border-t border-surface-container space-y-4">
            <span className="block text-center text-label-sm text-outline">
              Or connect seamlessly with
            </span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleSocialLogin('Google')}
                className="py-2.5 px-4 rounded-xl border border-surface-container hover:bg-surface-container-low flex items-center justify-center gap-2 font-label-md font-medium text-on-surface transition-colors"
              >
                <Icon name="mail" size={18} className="text-primary" />
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin('Phone OTP')}
                className="py-2.5 px-4 rounded-xl border border-surface-container hover:bg-surface-container-low flex items-center justify-center gap-2 font-label-md font-medium text-on-surface transition-colors"
              >
                <Icon name="smartphone" size={18} className="text-primary" />
                <span>Phone OTP</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}
