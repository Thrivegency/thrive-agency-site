/*
  # Create bookings table for contact form submissions

  1. New Tables
    - `bookings`
      - `id` (uuid, primary key)
      - `name` (text, required) - Contact person's name
      - `email` (text, required) - Contact email address
      - `company` (text, optional) - Company name
      - `message` (text, required) - Message from contact
      - `status` (text, default 'new') - Status: new, contacted, completed
      - `created_at` (timestamptz) - When booking was submitted
      - `updated_at` (timestamptz) - Last update time

  2. Security
    - Enable RLS on `bookings` table
    - Add policy for public to insert bookings (anyone can submit)
    - Note: Reading bookings will require admin authentication in future

  3. Important Notes
    - Public users can only INSERT bookings
    - No SELECT policies initially (admin-only access later)
    - Timestamps track submission and updates
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text DEFAULT '',
  message text NOT NULL,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit booking"
  ON bookings
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON bookings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);