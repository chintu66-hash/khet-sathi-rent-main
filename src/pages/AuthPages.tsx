import { useState, useMemo } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Tractor, Mail, Lock, User, Phone, Eye, EyeOff, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { motion, AnimatePresence } from 'framer-motion';

// ── Password validation ──────────────────────────────────
interface PasswordCheck {
  label: string;
  valid: boolean;
}

function usePasswordValidation(password: string, t: (k: string) => string): { checks: PasswordCheck[]; allValid: boolean } {
  return useMemo(() => {
    const checks: PasswordCheck[] = [
      { label: t('auth.rule.minLength'), valid: password.length >= 8 },
      { label: t('auth.rule.uppercase'), valid: /[A-Z]/.test(password) },
      { label: t('auth.rule.number'), valid: /[0-9]/.test(password) },
      { label: t('auth.rule.special'), valid: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) },
    ];
    return { checks, allValid: checks.every(c => c.valid) };
  }, [password, t]);
}

// ── Password input with eye toggle ──────────────────────
function PasswordInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <input
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border-2 border-border bg-card p-3 pr-12 text-foreground outline-none focus:border-primary"
        required
      />
      <button
        type="button"
        onClick={() => setVisible(!visible)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
        tabIndex={-1}
      >
        {visible ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
      </button>
    </div>
  );
}

// ── Login Page ───────────────────────────────────────────
const LoginPage = () => {
  const { t } = useLanguage();
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [email, setEmail] = useState('farmer@test.com');
  const [password, setPassword] = useState('123456');
  const [showForgot, setShowForgot] = useState(false);
  const [forgotStep, setForgotStep] = useState(1);
  const [forgotPhone, setForgotPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const { checks: newPwChecks, allValid: newPwValid } = usePasswordValidation(newPassword, t);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login(email, password);
    navigate('/dashboard');
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotPhone.trim() || forgotPhone.length < 10) {
      toast({ title: t('auth.error'), description: t('auth.invalidPhone'), variant: 'destructive' });
      return;
    }
    toast({ title: t('auth.otpSent'), description: `${t('auth.otpSentTo')} ${forgotPhone}` });
    setForgotStep(2);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length !== 6) {
      toast({ title: t('auth.error'), description: t('auth.invalidOtp'), variant: 'destructive' });
      return;
    }
    toast({ title: t('auth.otpVerified') });
    setForgotStep(3);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPwValid) {
      toast({ title: t('auth.error'), description: t('auth.weakPassword'), variant: 'destructive' });
      return;
    }
    if (newPassword !== confirmNewPassword) {
      toast({ title: t('auth.error'), description: t('auth.passwordMismatch'), variant: 'destructive' });
      return;
    }
    toast({ title: t('auth.passwordReset'), description: t('auth.passwordResetSuccess') });
    setShowForgot(false);
    setForgotStep(1);
    setNewPassword('');
    setConfirmNewPassword('');
    setOtp('');
    setForgotPhone('');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary">
            <Tractor className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-foreground">
            {showForgot ? t('auth.forgotPassword') : t('auth.login')}
          </h1>
        </div>

        <AnimatePresence mode="wait">
          {!showForgot ? (
            <motion.div key="login" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1 flex items-center gap-2 text-sm font-medium text-foreground">
                    <Mail className="h-4 w-4" /> {t('auth.email')}
                  </label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full rounded-xl border-2 border-border bg-card p-3 text-foreground outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="mb-1 flex items-center gap-2 text-sm font-medium text-foreground">
                    <Lock className="h-4 w-4" /> {t('auth.password')}
                  </label>
                  <PasswordInput value={password} onChange={setPassword} />
                </div>
                <button
                  type="button"
                  onClick={() => setShowForgot(true)}
                  className="text-sm font-medium text-primary hover:underline"
                >
                  {t('auth.forgotPassword')}?
                </button>
                <button type="submit" className="w-full rounded-xl bg-primary py-4 text-lg font-bold text-primary-foreground active:opacity-80">
                  {t('auth.loginBtn')}
                </button>
              </form>
              <p className="mt-6 text-center text-sm text-muted-foreground">
                {t('auth.noAccount')}{' '}
                <Link to="/register" className="font-medium text-primary">{t('auth.register')}</Link>
              </p>
              <div className="mt-4 rounded-xl bg-muted p-3 text-xs text-muted-foreground">
                <p className="font-medium">Demo accounts:</p>
                <p>farmer@test.com / owner@test.com / admin@test.com</p>
                <p>Password: 123456</p>
              </div>
            </motion.div>
          ) : (
            <motion.div key="forgot" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <button
                onClick={() => { setShowForgot(false); setForgotStep(1); }}
                className="mb-4 flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                <ArrowLeft className="h-4 w-4" /> {t('auth.backToLogin')}
              </button>

              {/* Step indicators */}
              <div className="mb-6 flex items-center justify-center gap-2">
                {[1, 2, 3].map(s => (
                  <div key={s} className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ${
                    forgotStep >= s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  }`}>{s}</div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                {forgotStep === 1 && (
                  <motion.form key="step1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleSendOtp} className="space-y-4">
                    <p className="text-sm text-muted-foreground">{t('auth.enterMobile')}</p>
                    <div>
                      <label className="mb-1 flex items-center gap-2 text-sm font-medium text-foreground">
                        <Phone className="h-4 w-4" /> {t('auth.phone')}
                      </label>
                      <input
                        type="tel"
                        value={forgotPhone}
                        onChange={e => setForgotPhone(e.target.value)}
                        placeholder="+91 9876543210"
                        className="w-full rounded-xl border-2 border-border bg-card p-3 text-foreground outline-none focus:border-primary"
                        required
                      />
                    </div>
                    <button type="submit" className="w-full rounded-xl bg-primary py-4 text-lg font-bold text-primary-foreground active:opacity-80">
                      {t('auth.sendOtp')}
                    </button>
                  </motion.form>
                )}

                {forgotStep === 2 && (
                  <motion.form key="step2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleVerifyOtp} className="space-y-4">
                    <p className="text-sm text-muted-foreground">{t('auth.enterOtp')}</p>
                    <div>
                      <label className="mb-1 flex items-center gap-2 text-sm font-medium text-foreground">
                        <Lock className="h-4 w-4" /> {t('auth.otp')}
                      </label>
                      <input
                        type="text"
                        value={otp}
                        onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        placeholder="••••••"
                        maxLength={6}
                        className="w-full rounded-xl border-2 border-border bg-card p-3 text-center text-2xl font-bold tracking-[0.5em] text-foreground outline-none focus:border-primary"
                        required
                      />
                    </div>
                    <button type="submit" className="w-full rounded-xl bg-primary py-4 text-lg font-bold text-primary-foreground active:opacity-80">
                      {t('auth.verifyOtp')}
                    </button>
                  </motion.form>
                )}

                {forgotStep === 3 && (
                  <motion.form key="step3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onSubmit={handleResetPassword} className="space-y-4">
                    <p className="text-sm text-muted-foreground">{t('auth.setNewPassword')}</p>
                    <div>
                      <label className="mb-1 flex items-center gap-2 text-sm font-medium text-foreground">
                        <Lock className="h-4 w-4" /> {t('auth.newPassword')}
                      </label>
                      <PasswordInput value={newPassword} onChange={setNewPassword} />
                      <div className="mt-2 space-y-1">
                        {newPwChecks.map(c => (
                          <div key={c.label} className="flex items-center gap-2 text-xs">
                            {c.valid ? <CheckCircle className="h-3.5 w-3.5 text-primary" /> : <XCircle className="h-3.5 w-3.5 text-destructive" />}
                            <span className={c.valid ? 'text-primary' : 'text-muted-foreground'}>{c.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="mb-1 flex items-center gap-2 text-sm font-medium text-foreground">
                        <Lock className="h-4 w-4" /> {t('auth.confirmPassword')}
                      </label>
                      <PasswordInput value={confirmNewPassword} onChange={setConfirmNewPassword} />
                      {confirmNewPassword && newPassword !== confirmNewPassword && (
                        <p className="mt-1 text-xs text-destructive">{t('auth.passwordMismatch')}</p>
                      )}
                    </div>
                    <button type="submit" className="w-full rounded-xl bg-primary py-4 text-lg font-bold text-primary-foreground active:opacity-80">
                      {t('auth.resetPassword')}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// ── Register Page ────────────────────────────────────────
const RegisterPage = () => {
  const { t } = useLanguage();
  const { register } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<UserRole>('farmer');
  const { checks, allValid } = usePasswordValidation(password, t);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allValid) {
      toast({ title: t('auth.error'), description: t('auth.weakPassword'), variant: 'destructive' });
      return;
    }
    if (password !== confirmPassword) {
      toast({ title: t('auth.error'), description: t('auth.passwordMismatch'), variant: 'destructive' });
      return;
    }
    register(name, email, password, role, phone);
    navigate('/dashboard');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary">
            <Tractor className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-foreground">{t('auth.register')}</h1>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 flex items-center gap-2 text-sm font-medium text-foreground">
              <User className="h-4 w-4" /> {t('auth.name')}
            </label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full rounded-xl border-2 border-border bg-card p-3 text-foreground outline-none focus:border-primary" required />
          </div>
          <div>
            <label className="mb-1 flex items-center gap-2 text-sm font-medium text-foreground">
              <Mail className="h-4 w-4" /> {t('auth.email')}
            </label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full rounded-xl border-2 border-border bg-card p-3 text-foreground outline-none focus:border-primary" required />
          </div>
          <div>
            <label className="mb-1 flex items-center gap-2 text-sm font-medium text-foreground">
              <Phone className="h-4 w-4" /> {t('auth.phone')}
            </label>
            <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+91 9876543210" className="w-full rounded-xl border-2 border-border bg-card p-3 text-foreground outline-none focus:border-primary" />
          </div>
          <div>
            <label className="mb-1 flex items-center gap-2 text-sm font-medium text-foreground">
              <Lock className="h-4 w-4" /> {t('auth.password')}
            </label>
            <PasswordInput value={password} onChange={setPassword} />
            {password && (
              <div className="mt-2 space-y-1">
                {checks.map(c => (
                  <div key={c.label} className="flex items-center gap-2 text-xs">
                    {c.valid ? <CheckCircle className="h-3.5 w-3.5 text-primary" /> : <XCircle className="h-3.5 w-3.5 text-destructive" />}
                    <span className={c.valid ? 'text-primary' : 'text-muted-foreground'}>{c.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            <label className="mb-1 flex items-center gap-2 text-sm font-medium text-foreground">
              <Lock className="h-4 w-4" /> {t('auth.confirmPassword')}
            </label>
            <PasswordInput value={confirmPassword} onChange={setConfirmPassword} />
            {confirmPassword && password !== confirmPassword && (
              <p className="mt-1 text-xs text-destructive">{t('auth.passwordMismatch')}</p>
            )}
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-foreground">{t('auth.role')}</label>
            <div className="flex gap-2">
              {(['farmer', 'owner'] as const).map(r => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 rounded-xl py-3 text-center font-medium transition-colors ${
                    role === r ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'
                  }`}
                >
                  {t(`auth.${r}`)}
                </button>
              ))}
            </div>
          </div>
          <button type="submit" className="w-full rounded-xl bg-primary py-4 text-lg font-bold text-primary-foreground active:opacity-80">
            {t('auth.registerBtn')}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          {t('auth.hasAccount')}{' '}
          <Link to="/login" className="font-medium text-primary">{t('auth.login')}</Link>
        </p>
      </div>
    </div>
  );
};

export { LoginPage, RegisterPage };
