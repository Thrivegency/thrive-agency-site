/*
  # Add SELECT policy for bookings table

  1. Security Changes
    - Add policy to allow reading all bookings
    - Note: This is a temporary solution for development
    - In production, this should be restricted to authenticated admin users only

  2. Important Notes
    - Current policy allows anyone to read bookings for testing
    - Should be updated with proper authentication when auth is implemented
*/

CREATE POLICY "Allow reading all bookings"
  ON bookings
  FOR SELECT
  TO anon
  USING (true);