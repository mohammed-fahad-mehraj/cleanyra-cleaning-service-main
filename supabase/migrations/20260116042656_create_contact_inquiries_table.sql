/*
  # Create contact inquiries table

  1. New Tables
    - `contact_inquiries`
      - `id` (uuid, primary key)
      - `name` (text, required) - Customer's full name
      - `email` (text, required) - Customer's email address
      - `phone` (text, required) - Customer's phone number
      - `message` (text, optional) - Additional message from customer
      - `created_at` (timestamptz) - Timestamp of inquiry submission
  
  2. Security
    - Enable RLS on `contact_inquiries` table
    - Add policy for inserting inquiries (public access for form submissions)
    - No read policies needed as this is for business internal use
*/

CREATE TABLE IF NOT EXISTS contact_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact inquiries"
  ON contact_inquiries
  FOR INSERT
  TO anon
  WITH CHECK (true);