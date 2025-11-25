import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import './MedicationManager.css';

const MedicationManager = () => {
    const [medications, setMedications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        medication_name: '',
        dosage: '',
        frequency: 'Once daily',
        time_of_day: 'Morning',
        notes: ''
    });

    useEffect(() => {
        fetchMedications();
    }, []);

    const fetchMedications = async () => {
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) return;

            const { data, error } = await supabase
                .from('medications')
                .select('*')
                .eq('user_id', user.id)
                .eq('is_active', true)
                .order('created_at', { ascending: false });

            if (error) throw error;
            setMedications(data || []);
        } catch (err) {
            console.error('Error fetching medications:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data: { user } } = await supabase.auth.getUser();
            if (!user) throw new Error("No user found");

            const { error } = await supabase
                .from('medications')
                .insert([{
                    user_id: user.id,
                    ...formData
                }]);

            if (error) throw error;

            // Reset form
            setFormData({
                medication_name: '',
                dosage: '',
                frequency: 'Once daily',
                time_of_day: 'Morning',
                notes: ''
            });
            setShowForm(false);
            fetchMedications();
        } catch (err) {
            console.error('Error adding medication:', err);
            alert('Error adding medication');
        }
    };

    const handleMarkAsTaken = async (medicationId) => {
        try {
            const { error } = await supabase
                .from('medications')
                .update({ last_taken_at: new Date().toISOString() })
                .eq('id', medicationId);

            if (error) throw error;
            fetchMedications();
        } catch (err) {
            console.error('Error marking medication as taken:', err);
        }
    };

    const handleDelete = async (medicationId) => {
        if (!window.confirm('Are you sure you want to remove this medication?')) return;

        try {
            const { error } = await supabase
                .from('medications')
                .update({ is_active: false })
                .eq('id', medicationId);

            if (error) throw error;
            fetchMedications();
        } catch (err) {
            console.error('Error deleting medication:', err);
        }
    };

    const getTimeSinceLastTaken = (lastTakenAt) => {
        if (!lastTakenAt) return 'Not taken yet';

        const now = new Date();
        const lastTaken = new Date(lastTakenAt);
        const diffMs = now - lastTaken;
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

        if (diffHours > 24) {
            const days = Math.floor(diffHours / 24);
            return `${days} day${days > 1 ? 's' : ''} ago`;
        } else if (diffHours > 0) {
            return `${diffHours}h ${diffMins}m ago`;
        } else {
            return `${diffMins}m ago`;
        }
    };

    if (loading) return <div className="loading">Loading medications...</div>;

    return (
        <div className="medication-manager">
            <div className="medication-header">
                <h2>💊 Medication Tracker</h2>
                <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
                    {showForm ? 'Cancel' : '+ Add Medication'}
                </button>
            </div>

            {showForm && (
                <form className="medication-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Medication Name *</label>
                            <input
                                type="text"
                                value={formData.medication_name}
                                onChange={(e) => setFormData({ ...formData, medication_name: e.target.value })}
                                placeholder="e.g., Aspirin"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Dosage *</label>
                            <input
                                type="text"
                                value={formData.dosage}
                                onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                                placeholder="e.g., 100mg"
                                required
                            />
                        </div>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <label>Frequency *</label>
                            <select
                                value={formData.frequency}
                                onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                            >
                                <option>Once daily</option>
                                <option>Twice daily</option>
                                <option>Three times daily</option>
                                <option>Every 8 hours</option>
                                <option>Every 12 hours</option>
                                <option>As needed</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Time of Day</label>
                            <select
                                value={formData.time_of_day}
                                onChange={(e) => setFormData({ ...formData, time_of_day: e.target.value })}
                            >
                                <option>Morning</option>
                                <option>Afternoon</option>
                                <option>Evening</option>
                                <option>Night</option>
                                <option>With meals</option>
                            </select>
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Notes (Optional)</label>
                        <textarea
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            placeholder="Special instructions, side effects to watch for, etc."
                            rows="3"
                        />
                    </div>
                    <button type="submit" className="btn-primary">Save Medication</button>
                </form>
            )}

            <div className="medications-list">
                {medications.length === 0 ? (
                    <div className="no-data">
                        <p>No medications added yet.</p>
                        <small>Click "Add Medication" to start tracking your medications.</small>
                    </div>
                ) : (
                    medications.map((med) => (
                        <div key={med.id} className="medication-card">
                            <div className="med-header">
                                <h3>{med.medication_name}</h3>
                                <span className="dosage-badge">{med.dosage}</span>
                            </div>
                            <div className="med-details">
                                <div className="med-info">
                                    <span className="info-label">Frequency:</span>
                                    <span>{med.frequency}</span>
                                </div>
                                <div className="med-info">
                                    <span className="info-label">Time:</span>
                                    <span>{med.time_of_day}</span>
                                </div>
                                {med.notes && (
                                    <div className="med-info notes">
                                        <span className="info-label">Notes:</span>
                                        <span>{med.notes}</span>
                                    </div>
                                )}
                            </div>
                            <div className="med-status">
                                <span className="last-taken">
                                    Last taken: {getTimeSinceLastTaken(med.last_taken_at)}
                                </span>
                            </div>
                            <div className="med-actions">
                                <button
                                    className="btn-take"
                                    onClick={() => handleMarkAsTaken(med.id)}
                                >
                                    ✓ Mark as Taken
                                </button>
                                <button
                                    className="btn-delete"
                                    onClick={() => handleDelete(med.id)}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default React.memo(MedicationManager);
