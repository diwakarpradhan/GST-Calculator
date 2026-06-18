-- Create gst_calculations table for storing calculation history
CREATE TABLE IF NOT EXISTS gst_calculations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  calculation_type TEXT NOT NULL CHECK (calculation_type IN ('exclusive', 'inclusive')),
  original_amount DECIMAL(15, 2) NOT NULL,
  gst_amount DECIMAL(15, 2) NOT NULL,
  final_amount DECIMAL(15, 2) NOT NULL,
  gst_rate INTEGER NOT NULL CHECK (gst_rate IN (5, 12, 18, 28)),
  cgst DECIMAL(15, 2) NOT NULL,
  sgst DECIMAL(15, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE gst_calculations ENABLE ROW LEVEL SECURITY;

-- Create policies for public access (since this is a demo app)
CREATE POLICY "allow_insert_calculations" ON gst_calculations
  FOR INSERT WITH CHECK (true);

CREATE POLICY "allow_select_calculations" ON gst_calculations
  FOR SELECT USING (true);

CREATE POLICY "allow_delete_calculations" ON gst_calculations
  FOR DELETE USING (true);

-- Create index for faster queries
CREATE INDEX idx_gst_calculations_created_at ON gst_calculations(created_at DESC);