/*
  # Add UPDATE and DELETE policies for bookings table

  1. Security Changes
    - Add policy to allow updating bookings (status changes)
    - Add policy to allow deleting bookings
    - Note: These are temporary solutions for development
    - In production, these should be restricted to authenticated admin users only

  2. Important Notes
    - Current policies allow anyone to update/delete for testing
    - Should be updated with proper authentication when auth is implemented
*/

CREATE POLICY "Allow updating bookings"
  ON bookings
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow deleting bookings"
  ON bookings
  FOR DELETE
  TO anon
  USING (true);