/*
  # Create delivery fees table

  1. New Tables
    - `delivery_fees`
      - `lga` (text, primary key) - Local Government Area name
      - `fee` (numeric) - Delivery fee for that LGA
  
  2. Security
    - Enable RLS on `delivery_fees` table
    - Add policy for public read access (delivery fees are public information)
  
  3. Data
    - Insert all 20 Lagos LGAs with their respective delivery fees
*/

CREATE TABLE IF NOT EXISTS public.delivery_fees (
  lga TEXT PRIMARY KEY,
  fee NUMERIC NOT NULL CHECK (fee >= 0)
);

-- Enable RLS
ALTER TABLE delivery_fees ENABLE ROW LEVEL SECURITY;

-- Allow public read access to delivery fees
CREATE POLICY "Enable read access for all users" ON public.delivery_fees
  FOR SELECT
  USING (true);

-- Insert delivery fee data for all Lagos LGAs
INSERT INTO public.delivery_fees (lga, fee) VALUES
  ('Agege', 4000),
  ('Ajeromi-Ifelodun', 4200),
  ('Alimosho', 4500),
  ('Amuwo-Odofin', 4800),
  ('Apapa', 4200),
  ('Badagry', 5500),
  ('Epe', 6000),
  ('Eti-Osa', 4000),
  ('Ibeju-Lekki', 5800),
  ('Ifako-Ijaiye', 4200),
  ('Ikeja', 3800),
  ('Ikorodu', 5000),
  ('Kosofe', 4000),
  ('Lagos Island', 3800),
  ('Lagos Mainland', 3800),
  ('Mushin', 4000),
  ('Ojo', 4800),
  ('Oshodi-Isolo', 4000),
  ('Shomolu', 4000),
  ('Surulere', 3800)
ON CONFLICT (lga) DO UPDATE SET fee = EXCLUDED.fee;