import { useNavigate } from 'react-router-dom';
import { useRef, lazy, Suspense } from 'react';
import './Hero.css';
import BlurText from './BlurText';
import GradientText from './GradientText';
import VariableProximity from './VariableProximity';
import ModernButton from './ModernButton';
import StarButton from './StarButton';
import CountUp from './CountUp';

// Lazy load Spline component (large 3D library)
const Spline = lazy(() => import('@splinetool/react-spline'));

const Hero = () => {
    const navigate = useNavigate();
    const containerRef = useRef(null);

    const handleGetStarted = () => {
        navigate('/signup');
    };

    const handleViewFeatures = () => {
        const featuresSection = document.getElementById('features');
        if (featuresSection) {
            featuresSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section className="hero section">
            <div className="hero-bg-glow"></div>
            <div className="container hero-content">
                <div className="hero-text animate-fade-in">
                    <div className="hero-title">
                        <BlurText
                            text="Intelligent 24×7"
                            delay={150}
                            animateBy="words"
                            direction="top"
                            className="text-4xl md:text-6xl font-bold mb-2"
                        />
                        <GradientText
                            colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                            animationSpeed={3}
                            showBorder={false}
                            className="text-4xl md:text-6xl font-bold mb-2"
                        >
                            Health Monitoring
                        </GradientText>
                        <BlurText
                            text="& Alert System"
                            delay={150}
                            animateBy="words"
                            direction="top"
                            className="text-4xl md:text-6xl font-bold mb-4"
                        />
                    </div>

                    <div
                        ref={containerRef}
                        style={{ position: 'relative' }}
                        className="hero-subtitle-container"
                    >
                        <VariableProximity
                            label="AI-powered vitals tracking, predictive analytics, fall detection, and instant caregiver alerts – protecting elders even when no one is around."
                            className="hero-subtitle"
                            fromFontVariationSettings="'wght' 400, 'opsz' 9"
                            toFontVariationSettings="'wght' 1000, 'opsz' 40"
                            containerRef={containerRef}
                            radius={100}
                            falloff='linear'
                        />
                    </div>

                    <div className="hero-buttons">
                        <ModernButton onClick={handleGetStarted}>Get Started</ModernButton>
                        <StarButton onClick={handleViewFeatures}>View Full Features</StarButton>
                    </div>

                    <div className="hero-stats">
                        <div className="stat-item">
                            <span className="stat-value">
                                <CountUp from={0} to={24} duration={2} />/7
                            </span>
                            <span className="stat-label">Monitoring</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">
                                <CountUp from={0} to={99} duration={2} />%
                            </span>
                            <span className="stat-label">Accuracy</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">
                                &lt;<CountUp from={0} to={1} duration={2} />s
                            </span>
                            <span className="stat-label">Alert Speed</span>
                        </div>
                    </div>
                </div>

                <div className="hero-visual animate-float spline-container">
                    <Suspense fallback={<div className="spline-loading">Loading 3D Scene...</div>}>
                        <Spline scene="https://prod.spline.design/es1I7KivKsTpIeSs/scene.splinecode" />
                    </Suspense>
                </div>
            </div>
        </section>
    );
};

export default Hero;
