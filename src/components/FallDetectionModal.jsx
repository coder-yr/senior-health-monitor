import React, { useEffect } from 'react';
import './FallDetectionModal.css';

const FallDetectionModal = ({ isOpen, onCancel, onConfirm }) => {
    useEffect(() => {
        if (!isOpen) return;

        // Auto-confirm after 10 seconds if no action taken
        const autoConfirmTimer = setTimeout(() => {
            onConfirm();
        }, 10000);

        return () => clearTimeout(autoConfirmTimer);
    }, [isOpen, onConfirm]);

    if (!isOpen) return null;

    return (
        <div className="fall-modal-overlay">
            <div className="fall-modal">
                <div className="fall-icon-container">
                    <div className="fall-icon">⚠️</div>
                    <div className="fall-pulse"></div>
                </div>
                <h2>FALL DETECTED!</h2>
                <p className="fall-message">
                    A sudden fall has been detected. Emergency services will be contacted automatically in <span className="countdown">10 seconds</span>.
                </p>
                <p className="fall-submessage">
                    If this was a false alarm, please cancel below.
                </p>
                <div className="fall-actions">
                    <button className="btn-cancel-fall" onClick={onCancel}>
                        I'm OK - Cancel Alert
                    </button>
                    <button className="btn-confirm-fall" onClick={onConfirm}>
                        Send SOS Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default React.memo(FallDetectionModal);
