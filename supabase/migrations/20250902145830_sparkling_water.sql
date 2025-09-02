/*
  # Create waste forms table

  1. New Tables
    - `waste_forms`
      - `id` (uuid, primary key)
      - `collector_id` (uuid, references user_profiles)
      - `colony_name` (text)
      - `colony_address` (text)
      - `waste_types` (text array)
      - `weight` (numeric)
      - `waste_images` (text array, optional)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on `waste_forms` table
    - Add policy for garbage collectors to manage their own forms
    - Add policy for colony managers and government authorities to read all forms
*/

CREATE TABLE IF NOT EXISTS waste_forms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collector_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  colony_name text NOT NULL,
  colony_address text NOT NULL,
  waste_types text[] NOT NULL DEFAULT '{}',
  weight numeric NOT NULL CHECK (weight > 0),
  waste_images text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE waste_forms ENABLE ROW LEVEL SECURITY;

-- Garbage collectors can manage their own forms
CREATE POLICY "Collectors can manage own forms"
  ON waste_forms
  FOR ALL
  TO authenticated
  USING (collector_id = auth.uid());

-- Colony managers can read all forms
CREATE POLICY "Colony managers can read all forms"
  ON waste_forms
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles up
      WHERE up.id = auth.uid() AND up.role = 'colony_manager'
    )
  );

-- Government authorities can read all forms
CREATE POLICY "Government authorities can read all forms"
  ON waste_forms
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles up
      WHERE up.id = auth.uid() AND up.role = 'government_authority'
    )
  );