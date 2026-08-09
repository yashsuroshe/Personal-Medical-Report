import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../components/common/Toast'
import { FiMail, FiLock } from 'react-icons/fi'
import { FcGoogle } from 'react-icons/fc'
import './AuthPages.css'

export default function SignupPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const { signup, loginWithGoogle } = useAuth()
    const navigate = useNavigate()
    const toast = useToast()

    const mockBypass = !import.meta.env.VITE_FIREBASE_API_KEY

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (password !== confirmPassword) {
            return toast.show('Passwords do not match', 'error')
        }

        if (mockBypass) {
            toast.show('Mock Signup Successful', 'success')
            navigate('/dashboard')
            return
        }

        try {
            setLoading(true)
            await signup(email, password)
            toast.show('Account created successfully!', 'success')
            navigate('/dashboard')
        } catch (error) {
            toast.show('Failed to create account: ' + error.message, 'error')
        } finally {
            setLoading(false)
        }
    }

    const handleGoogle = async () => {
        if (mockBypass) {
            navigate('/dashboard')
            return
        }

        try {
            setLoading(true)
            await loginWithGoogle()
            navigate('/dashboard')
        } catch (error) {
            toast.show('Failed to sign up with Google: ' + error.message, 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-page-container">
            <div className="landing-orb" style={{ top: '-10%', left: '-10%', width: '400px', height: '400px', background: 'var(--primary-500)' }}></div>
            <div className="landing-orb" style={{ bottom: '-10%', right: '-10%', width: '300px', height: '300px', background: 'var(--success-500)', animationDelay: '2s' }}></div>

            <div className="auth-card animate-fade-in-up">
                <div className="auth-header">
                    <Link to="/" className="auth-logo">
                        <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                            <rect width="32" height="32" rx="8" fill="#1A56DB" />
                            <path d="M16 8c-2.5 0-4.5 1.5-5.5 3.5C9 13 8 15 8 17c0 4.4 3.6 8 8 8s8-3.6 8-8c0-2-1-4-2.5-5.5C20.5 9.5 18.5 8 16 8z" fill="white" />
                            <path d="M16 11v6M13 17h6" stroke="white" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        MedVault AI
                    </Link>
                    <h2>Create an Account</h2>
                    <p>Start generating AI-powered medical reports today.</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="input-group">
                        <label className="input-label">Email</label>
                        <div className="auth-input-wrapper">
                            <FiMail className="auth-input-icon" />
                            <input
                                type="email"
                                className="input-field"
                                placeholder="hello@example.com"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Password</label>
                        <div className="auth-input-wrapper">
                            <FiLock className="auth-input-icon" />
                            <input
                                type="password"
                                className="input-field"
                                placeholder="••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Confirm Password</label>
                        <div className="auth-input-wrapper">
                            <FiLock className="auth-input-icon" />
                            <input
                                type="password"
                                className="input-field"
                                placeholder="••••••••"
                                value={confirmPassword}
                                onChange={e => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button disabled={loading} type="submit" className="btn btn-primary w-full" style={{ padding: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
                        {loading ? 'Creating account...' : 'Sign Up'}
                    </button>
                </form>

                <div className="auth-divider">
                    <span>or sign up with</span>
                </div>

                <button disabled={loading} onClick={handleGoogle} className="btn btn-secondary w-full google-btn">
                    <FcGoogle size={20} /> Google
                </button>

                <div className="auth-footer">
                    Already have an account? <Link to="/login">Log in here</Link>
                </div>
            </div>
        </div>
    )
}
