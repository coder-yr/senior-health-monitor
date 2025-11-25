import TiltedCard from './TiltedCard';
import TextType from './TextType';
import './ProblemStatement.css';

const ProblemStatement = () => {
    return (
        <section className="section problem-section" id="problem">
            <div className="container">
                <div className="section-header text-center">
                    <h2 className="section-title">The Hidden Crisis for <span className="text-gradient">Seniors Living Alone</span></h2>
                    <p className="section-subtitle">
                        Millions of senior citizens live independently, vulnerable to sudden spikes in diabetes, hypertension, arrhythmia, and falls.
                    </p>
                </div>

                <div className="problem-grid">
                    <TiltedCard
                        imageSrc=""
                        altText="Unnoticed BP Spikes"
                        captionText="Unnoticed BP Spikes"
                        containerHeight="220px"
                        containerWidth="100%"
                        imageHeight="220px"
                        imageWidth="100%"
                        rotateAmplitude={12}
                        scaleOnHover={1.05}
                        showMobileWarning={false}
                        showTooltip={false}
                        displayOverlayContent={true}
                        overlayContent={
                            <div className="problem-card-content">
                                <div className="problem-icon">⚠️</div>
                                <h3>Unnoticed BP Spikes</h3>
                                <p>Silent hypertension can lead to strokes without warning signs.</p>
                            </div>
                        }
                    />
                    <TiltedCard
                        imageSrc=""
                        altText="Silent Sugar Drops"
                        captionText="Silent Sugar Drops"
                        containerHeight="220px"
                        containerWidth="100%"
                        imageHeight="220px"
                        imageWidth="100%"
                        rotateAmplitude={12}
                        scaleOnHover={1.05}
                        showMobileWarning={false}
                        showTooltip={false}
                        displayOverlayContent={true}
                        overlayContent={
                            <div className="problem-card-content">
                                <div className="problem-icon">🩸</div>
                                <h3>Silent Sugar Drops</h3>
                                <p>Hypoglycemia can cause fainting and coma if not detected instantly.</p>
                            </div>
                        }
                    />
                    <TiltedCard
                        imageSrc=""
                        altText="Missed Emergencies"
                        captionText="Missed Emergencies"
                        containerHeight="220px"
                        containerWidth="100%"
                        imageHeight="220px"
                        imageWidth="100%"
                        rotateAmplitude={12}
                        scaleOnHover={1.05}
                        showMobileWarning={false}
                        showTooltip={false}
                        displayOverlayContent={true}
                        overlayContent={
                            <div className="problem-card-content">
                                <div className="problem-icon">📉</div>
                                <h3>Missed Emergencies</h3>
                                <p>Falls often go unnoticed for hours, leading to critical outcomes.</p>
                            </div>
                        }
                    />
                    <TiltedCard
                        imageSrc=""
                        altText="No Real-time Data"
                        captionText="No Real-time Data"
                        containerHeight="220px"
                        containerWidth="100%"
                        imageHeight="220px"
                        imageWidth="100%"
                        rotateAmplitude={12}
                        scaleOnHover={1.05}
                        showMobileWarning={false}
                        showTooltip={false}
                        displayOverlayContent={true}
                        overlayContent={
                            <div className="problem-card-content">
                                <div className="problem-icon">🚫</div>
                                <h3>No Real-time Data</h3>
                                <p>Traditional checkups miss the daily fluctuations that matter most.</p>
                            </div>
                        }
                    />
                </div>



                <div className="quote-box">
                    <blockquote>
                        <TextType
                            text={["Most emergencies happen when no one is around. We change that."]}
                            typingSpeed={50}
                            pauseDuration={3000}
                            showCursor={true}
                            cursorCharacter="|"
                            loop={false}
                            startOnVisible={true}
                            className="highlight"
                        />
                    </blockquote>
                </div>
            </div>
        </section>
    );
};

export default ProblemStatement;
