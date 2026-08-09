import { createContext, useContext, useState, useEffect } from 'react'
import { auth } from '../config/firebase'
import { useToast } from '../components/common/Toast'

// Mock Firebase auth functions when real SDK is unavailable
const mockAuth = {
    createUserWithEmailAndPassword: (email, password) =>
        Promise.resolve({ user: { email, uid: Date.now().toString() } }),
    signInWithEmailAndPassword: (email, password) =>
        Promise.resolve({ user: { email, uid: Date.now().toString() } }),
    signInWithPopup: () => Promise.resolve({ user: { email: 'google@example.com', uid: 'google_' + Date.now() } }),
    signOut: () => Promise.resolve()
}

// Use real Firebase SDK if available, otherwise fall back to mock
const firebaseAuth = auth && auth.signInWithEmailAndPassword ? auth : mockAuth

const AuthContext = createContext()

export function useAuth() {
    return useContext(AuthContext)
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null)
    const [loading, setLoading] = useState(true)
    const toast = useToast()

    function signup(email, password) {
        return firebaseAuth.createUserWithEmailAndPassword(email, password).then(res => {
            setCurrentUser(res.user)
            return res
        })
    }

    function login(email, password) {
        return firebaseAuth.signInWithEmailAndPassword(email, password).then(res => {
            setCurrentUser(res.user)
            return res
        })
    }

    function loginWithGoogle() {
        return firebaseAuth.signInWithPopup().then(res => {
            setCurrentUser(res.user)
            return res
        })
    }

    function logout() {
        return firebaseAuth.signOut().then(() => {
            setCurrentUser(null)
            toast.show('Logged out successfully', 'success')
        }).catch(error => {
            toast.show(error.message, 'error')
        })
    }

    useEffect(() => {
        if (!import.meta.env.VITE_FIREBASE_API_KEY) {
            console.warn('Firebase API key missing. Running in mock offline mode.')
            setTimeout(() => {
                setCurrentUser({ email: 'demo@example.com', uid: 'demo_user' })
                setLoading(false)
            }, 500)
            return
        }
        // Real Firebase onAuthStateChanged would go here
    }, [])

    const value = { currentUser, signup, login, loginWithGoogle, logout }

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    )
}
