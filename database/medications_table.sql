-- Create medications table for tracking patient medications
CREATE TABLE IF NOT EXISTS medications (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    medication_name VARCHAR(255) NOT NULL,
    dosage VARCHAR(100) NOT NULL,
    frequency VARCHAR(100) NOT NULL, -- e.g., "Once daily", "Twice daily", "Every 8 hours"
    time_of_day VARCHAR(50), -- e.g., "Morning", "Afternoon", "Evening", "Night"
    notes TEXT,
    is_active BOOLEAN DEFAULT true,
    last_taken_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE medications ENABLE ROW LEVEL SECURITY;

-- Policy: Users can view their own medications
CREATE POLICY "Users can view own medications"
    ON medications FOR SELECT
    USING (auth.uid() = user_id);

-- Policy: Users can insert their own medications
CREATE POLICY "Users can insert own medications"
    ON medications FOR INSERT
    WITH CHECK (auth.uid() = user_id);

-- Policy: Users can update their own medications
CREATE POLICY "Users can update own medications"
    ON medications FOR UPDATE
    USING (auth.uid() = user_id);

-- Policy: Users can delete their own medications
CREATE POLICY "Users can delete own medications"
    ON medications FOR DELETE
    USING (auth.uid() = user_id);

-- Policy: Doctors can view medications of their patients
CREATE POLICY "Doctors can view patient medications"
    ON medications FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM doctor_patients
            WHERE doctor_patients.patient_id = medications.user_id
            AND doctor_patients.doctor_id = auth.uid()
        )
    );
