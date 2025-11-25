import React from 'react';
import './GradientText.css';

export default function GradientText({
    children,
    className = '',
    colors = ['#ffaa40', '#9c40ff', '#ffaa40'],
    animationSpeed = 8,
    showBorder = false
}) {
    const gradientStyle = {
        backgroundImage: `linear-gradient(to right, ${colors.join(', ')})`,
        animationDuration: `${animationSpeed}s`
    };

    return (
        <div className={`gradient-text-wrapper ${className}`}>
            {showBorder && (
                <div
                    className="gradient-text-border"
                    style={{
                        ...gradientStyle,
                        backgroundSize: '300% 100%'
                    }}
                >
                    <div
                        className="gradient-text-bg-mask"
                        style={{
                            width: 'calc(100% - 2px)',
                            height: 'calc(100% - 2px)',
                            left: '50%',
                            top: '50%',
                            transform: 'translate(-50%, -50%)'
                        }}
                    ></div>
                </div>
            )}
            <div
                className="gradient-text-content"
                style={{
                    ...gradientStyle,
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    backgroundSize: '300% 100%'
                }}
            >
                {children}
            </div>
        </div>
    );
}
