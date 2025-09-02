/*
  # Create user profiles table

  1. New Tables
    - `user_profiles`
      - `id` (uuid, primary key, references auth.users)
      - `email` (text, unique)
      - `role` (text, check constraint for valid roles)
      - `name` (text)
      - `address` (text, optional)
      - `date_of_birth` (text, optional)
      - `employee_id` (text, optional)
      - `profile_picture` (text, optional)
      - `contact_number` (text, optional)
      - `assigned_colony` (text, optional, for garbage collectors)
      - `vehicle_number` (text, optional, for garbage collectors)
      - `supervisor_name` (text, optional, for garbage collectors)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on `user_profiles` table
    - Add policy for users to read and update their own data
    - Add policy for government authorities to read all profiles
*/

CREATE TABLE IF NOT EXISTS user_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE NOT NULL,
  role text NOT NULL CHECK (role IN ('garbage_collector', 'colony_manager', 'government_authority')),
  name text NOT NULL,
  address text,
  date_of_birth text,
  employee_id text,
  profile_picture text,
  contact_number text,
  assigned_colony text,
  vehicle_number text,
  supervisor_name text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Users can read and update their own profile
CREATE POLICY "Users can manage own profile"
  ON user_profiles
  FOR ALL
  TO authenticated
  USING (auth.uid() = id);

-- Government authorities can read all profiles
CREATE POLICY "Government authorities can read all profiles"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles up
      WHERE up.id = auth.uid() AND up.role = 'government_authority'
    )
  );

-- Colony managers can read garbage collector profiles
CREATE POLICY "Colony managers can read collector profiles"
  ON user_profiles
  FOR SELECT
  TO authenticated
  USING (
    role = 'garbage_collector' AND
    EXISTS (
      SELECT 1 FROM user_profiles up
      WHERE up.id = auth.uid() AND up.role = 'colony_manager'
    )
  );