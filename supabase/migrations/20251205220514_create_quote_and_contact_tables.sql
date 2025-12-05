/*
  # Western Auto Detailing Database Schema

  ## Overview
  Creates tables for storing quote requests and contact form submissions from the Western Auto Detailing website.

  ## New Tables
  
  ### `quote_requests`
  Stores customer quote requests with vehicle and service details
  - `id` (uuid, primary key) - Unique identifier for each quote request
  - `name` (text) - Customer's full name
  - `email` (text) - Customer's email address
  - `phone` (text) - Customer's phone number
  - `car_make` (text) - Vehicle manufacturer
  - `car_model` (text) - Vehicle model
  - `car_year` (text) - Vehicle year
  - `services` (text[]) - Array of requested services
  - `additional_details` (text) - Any additional information from customer
  - `created_at` (timestamptz) - Timestamp of submission

  ### `contact_submissions`
  Stores general contact form submissions
  - `id` (uuid, primary key) - Unique identifier for each submission
  - `name` (text) - Customer's full name
  - `email` (text) - Customer's email address
  - `phone` (text) - Customer's phone number (optional)
  - `message` (text) - Customer's message
  - `created_at` (timestamptz) - Timestamp of submission

  ## Security
  - Enable RLS on both tables
  - Allow public insert access (for form submissions)
  - Restrict read/update/delete to authenticated admin users only
*/

-- Create quote_requests table
CREATE TABLE IF NOT EXISTS quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  car_make text NOT NULL,
  car_model text NOT NULL,
  car_year text NOT NULL,
  services text[] NOT NULL DEFAULT '{}',
  additional_details text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE quote_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (for public form submissions)
CREATE POLICY "Anyone can submit quote requests"
  ON quote_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can submit contact forms"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Only authenticated users can read (for admin dashboard)
CREATE POLICY "Authenticated users can read quote requests"
  ON quote_requests
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Authenticated users can read contact submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);