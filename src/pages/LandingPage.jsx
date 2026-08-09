import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import {
    FiUploadCloud, FiActivity, FiAlertTriangle, FiMessageCircle,
    FiFileText, FiUsers, FiArrowRight, FiChevronRight, FiShield,
    FiZap, FiHeart, FiTrendingUp
} from 'react-icons/fi'
import './LandingPage.css'

const features = [
    { icon: FiUploadCloud, titleKey: 'landing.feature1Title', descKey: 'landing.feature1Desc', color: 'primary' },
    { icon: FiActivity, titleKey: 'landing.feature2Title', descKey: 'landing.feature2Desc', color: 'secondary' },
    { icon: FiAlertTriangle, titleKey: 'landing.feature3Title', descKey: 'landing.feature3Desc', color: 'warning' },
    { icon: FiMessageCircle, titleKey: 'landing.feature4Title', descKey: 'landing.feature4Desc', color: 'success' },
    { icon: FiFileText, titleKey: 'landing.feature5Title', descKey: 'landing.feature5Desc', color: 'info' },
    { icon: FiUsers, titleKey: 'landing.feature6Title', descKey: 'landing.feature6Desc', color: 'danger' },
]

const steps = [
    { num: '01', titleKey: 'landing.step1Title', descKey: 'landing.step1Desc', icon: FiUploadCloud },
    { num: '02', titleKey: 'landing.step2Title', descKey: 'landing.step2Desc', icon: FiZap },
    { num: '03', titleKey: 'landing.step3Title', descKey: 'landing.step3Desc', icon: FiShield },
    { num: '04', titleKey: 'landing.step4Title', descKey: 'landing.step4Desc', icon: FiTrendingUp },
]

const stats = [
    { value: '50+', label: 'Lab Tests Supported' },
    { value: '99.2%', label: 'Extraction Accuracy' },
    { value: '<5s', label: 'Analysis Time' },
    { value: '100%', label: 'Source-Cited' },
]

export default function LandingPage() {
    const { t } = useTranslation()

    return (
        <div className="landing">
            {/* --- Hero Section --- */}
            <section className="hero">
                <div className="hero-bg">
                    <div className="hero-gradient-orb hero-orb-1"></div>
                    <div className="hero-gradient-orb hero-orb-2"></div>
                    <div className="hero-gradient-orb hero-orb-3"></div>
                    <div className="hero-grid-pattern"></div>
                </div>

                <div className="hero-content">
                    <div className="hero-badge animate-fade-in-down">
                        <FiHeart className="hero-badge-icon" />
                        <span>AI-Powered Health Intelligence</span>
                    </div>

                    <h1 className="hero-title animate-fade-in-up delay-1">
                        {t('landing.heroTitle')}
                        <br />
                        <span className="hero-title-gradient">{t('landing.heroTitleHighlight')}</span>
                    </h1>

                    <p className="hero-subtitle animate-fade-in-up delay-2">
                        {t('landing.heroSubtitle')}
                    </p>

                    <div className="hero-actions animate-fade-in-up delay-3">
                        <Link to="/new-report" className="btn btn-primary btn-lg hero-cta-primary">
                            {t('landing.ctaPrimary')}
                            <FiArrowRight />
                        </Link>
                        <a href="#how-it-works" className="btn btn-secondary btn-lg">
                            {t('landing.ctaSecondary')}
                        </a>
                    </div>

                    <div className="hero-stats animate-fade-in-up delay-4">
                        {stats.map((stat, i) => (
                            <div key={i} className="hero-stat">
                                <span className="hero-stat-value">{stat.value}</span>
                                <span className="hero-stat-label">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Floating Medical Elements */}
                <div className="hero-floating-elements">
                    <div className="floating-card floating-card-1 animate-float">
                        <div className="floating-card-icon" style={{ background: 'var(--success-100)', color: 'var(--success-600)' }}>✓</div>
                        <div>
                            <div className="floating-card-title">Hemoglobin</div>
                            <div className="floating-card-value">14.2 g/dL <span className="badge badge-normal">Normal</span></div>
                        </div>
                    </div>
                    <div className="floating-card floating-card-2 animate-float" style={{ animationDelay: '2s' }}>
                        <div className="floating-card-icon" style={{ background: 'var(--warning-100)', color: 'var(--warning-600)' }}>⚠</div>
                        <div>
                            <div className="floating-card-title">Vitamin D</div>
                            <div className="floating-card-value">18 ng/mL <span className="badge badge-caution">Low</span></div>
                        </div>
                    </div>
                    <div className="floating-card floating-card-3 animate-float" style={{ animationDelay: '4s' }}>
                        <div className="floating-card-icon" style={{ background: 'var(--primary-100)', color: 'var(--primary-600)' }}>🫀</div>
                        <div>
                            <div className="floating-card-title">Health Score</div>
                            <div className="floating-card-value">87/100</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- Features Section --- */}
            <section className="features-section" id="features">
                <div className="section-container">
                    <div className="section-header">
                        <span className="section-tag">{t('landing.features')}</span>
                        <h2 className="section-title">{t('landing.featuresTitle')}</h2>
                        <p className="section-subtitle">{t('landing.featuresSubtitle')}</p>
                    </div>

                    <div className="features-grid">
                        {features.map((feature, i) => {
                            const Icon = feature.icon
                            return (
                                <div key={i} className={`feature-card feature-card--${feature.color}`}>
                                    <div className={`feature-icon feature-icon--${feature.color}`}>
                                        <Icon />
                                    </div>
                                    <h3 className="feature-title">{t(feature.titleKey)}</h3>
                                    <p className="feature-desc">{t(feature.descKey)}</p>
                                    <span className="feature-link">
                                        Learn more <FiChevronRight />
                                    </span>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* --- How It Works Section --- */}
            <section className="how-it-works-section" id="how-it-works">
                <div className="section-container">
                    <div className="section-header">
                        <span className="section-tag">{t('landing.howItWorks')}</span>
                        <h2 className="section-title">Simple, Fast, Intelligent</h2>
                        <p className="section-subtitle">From upload to insight in under 5 seconds</p>
                    </div>

                    <div className="steps-grid">
                        {steps.map((step, i) => {
                            const Icon = step.icon
                            return (
                                <div key={i} className="step-card">
                                    <div className="step-number">{step.num}</div>
                                    <div className="step-icon-wrapper">
                                        <Icon />
                                    </div>
                                    <h3 className="step-title">{t(step.titleKey)}</h3>
                                    <p className="step-desc">{t(step.descKey)}</p>
                                    {i < steps.length - 1 && <div className="step-connector"></div>}
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* --- CTA Section --- */}
            <section className="cta-section">
                <div className="cta-bg">
                    <div className="cta-orb cta-orb-1"></div>
                    <div className="cta-orb cta-orb-2"></div>
                </div>
                <div className="section-container cta-content">
                    <h2 className="cta-title">Ready to Take Control of Your Health?</h2>
                    <p className="cta-subtitle">
                        Join thousands of health-conscious individuals using AI-powered insights to understand their medical reports better.
                    </p>
                    <Link to="/new-report" className="btn btn-primary btn-lg cta-btn">
                        Create Your First Report <FiArrowRight />
                    </Link>
                </div>
            </section>

            {/* --- Footer --- */}
            <footer className="landing-footer">
                <div className="section-container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <div className="footer-logo">
                                <div className="sidebar-logo-icon"><FiHeart /></div>
                                <span className="sidebar-logo-name">MedVault</span>
                                <span className="sidebar-logo-ai">AI</span>
                            </div>
                            <p className="footer-tagline">{t('app.tagline')}</p>
                        </div>
                        <div className="footer-disclaimer">
                            <FiShield />
                            <span>{t('app.disclaimer')}</span>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <span>© 2026 MedVault AI. All rights reserved.</span>
                    </div>
                </div>
            </footer>
        </div>
    )
}
