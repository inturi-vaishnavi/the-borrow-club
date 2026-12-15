import { useState, type FormEvent } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'

interface LoginErrors {
  email?: string
  password?: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<LoginErrors>({})
  const [statusMessage, setStatusMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: LoginErrors = {}

    if (!email.trim()) {
      nextErrors.email = 'Enter your email address.'
    } else if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (!password) {
      nextErrors.password = 'Enter your password.'
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage('')
      return
    }

    setStatusMessage(
      'Authentication is not connected yet. This demo did not sign you in.',
    )
  }

  const showDemoMessage = (message: string) => {
    setStatusMessage(message)
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
      <div className="mx-auto max-w-md">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-dusty-rose">
          Welcome back
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-tight text-primary sm:text-5xl">
          Login to The Borrow Club
        </h1>
        <p className="mt-4 text-sm leading-6 text-muted-text">
          This is a frontend demo. Authentication is not connected yet.
        </p>

        <Card className="mt-8 p-6 sm:p-8">
          <form noValidate onSubmit={handleSubmit}>
            <div>
              <label htmlFor="login-email" className="text-sm font-semibold text-primary">
                Email
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'login-email-error' : undefined}
                className="mt-2 h-12 w-full rounded-lg border border-border bg-background px-4 text-sm text-text outline-none placeholder:text-muted-text focus:border-primary"
              />
              {errors.email && (
                <p id="login-email-error" className="mt-2 text-sm text-dusty-rose">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="login-password"
                className="text-sm font-semibold text-primary"
              >
                Password
              </label>
              <div className="relative mt-2">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? 'login-password-error' : undefined
                  }
                  className="h-12 w-full rounded-lg border border-border bg-background px-4 pr-12 text-sm text-text outline-none placeholder:text-muted-text focus:border-primary"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute right-1 top-1 inline-flex size-10 items-center justify-center rounded-lg text-muted-text hover:bg-primary/5 hover:text-primary"
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" className="size-5" />
                  ) : (
                    <Eye aria-hidden="true" className="size-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p
                  id="login-password-error"
                  className="mt-2 text-sm text-dusty-rose"
                >
                  {errors.password}
                </p>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <label className="flex items-center gap-2 text-sm text-text">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                  className="size-4 accent-primary"
                />
                Remember me
              </label>
              <button
                type="button"
                onClick={() =>
                  showDemoMessage(
                    'Password recovery is a demo message. Recovery is not implemented yet.',
                  )
                }
                className="text-sm font-medium text-primary hover:underline"
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" size="lg" fullWidth className="mt-7">
              Login
            </Button>

            <p aria-live="polite" className="mt-4 min-h-6 text-sm text-muted-text">
              {statusMessage}
            </p>

            <p className="mt-6 text-center text-sm text-muted-text">
              New to The Borrow Club?{' '}
              <button
                type="button"
                onClick={() =>
                  showDemoMessage(
                    'Account registration is not implemented yet. This is a frontend demo.',
                  )
                }
                className="font-semibold text-primary hover:underline"
              >
                Create an account
              </button>
            </p>
          </form>
        </Card>

        <Link
          to="/"
          className="mt-6 inline-flex text-sm font-medium text-primary hover:underline"
        >
          Back to home
        </Link>
      </div>
    </section>
  )
}
