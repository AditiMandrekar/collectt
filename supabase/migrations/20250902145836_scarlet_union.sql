/*
  # Create colonies table

  1. New Tables
    - `colonies`
      - `id` (uuid, primary key)
      - `manager_id` (uuid, references user_profiles)
      - `colony_name` (text)
      - `address` (text)
      - `maintenance_society_name` (text)
      - `ward_number` (text)
      - `zone_number` (text)
      - `president_name` (text)
      - `president_contact` (text)
      - `president_email` (text)
      - `secretary_name` (text)
      - `secretary_contact` (text)
      - `secretary_email` (text)
      - `buildings_count` (integer)
      - `occupied_units` (integer)
      - `unoccupied_units` (integer)
      - `offices_count` (integer)
      - `shops_count` (integer)
      - `eateries_count` (integer)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on `colonies` table
    - Add policy for colony managers to manage their own colonies
    - Add policy for government authorities to read all colonies
*/

CREATE TABLE IF NOT EXISTS colonies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  manager_id uuid NOT NULL REFERENCES user_profiles(id) ON DELETE CASCADE,
  colony_name text NOT NULL,
  address text NOT NULL,
  maintenance_society_name text NOT NULL,
  ward_number text NOT NULL,
  zone_number text NOT NULL,
  president_name text NOT NULL,
  president_contact text NOT NULL,
  president_email text NOT NULL,
  secretary_name text NOT NULL,
  secretary_contact text NOT NULL,
  secretary_email text NOT NULL,
  buildings_count integer DEFAULT 0 CHECK (buildings_count >= 0),
  occupied_units integer DEFAULT 0 CHECK (occupied_units >= 0),
  unoccupied_units integer DEFAULT 0 CHECK (unoccupied_units >= 0),
  offices_count integer DEFAULT 0 CHECK (offices_count >= 0),
  shops_count integer DEFAULT 0 CHECK (shops_count >= 0),
  eateries_count integer DEFAULT 0 CHECK (eateries_count >= 0),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE colonies ENABLE ROW LEVEL SECURITY;

-- Colony managers can manage their own colonies
CREATE POLICY "Managers can manage own colonies"
  ON colonies
  FOR ALL
  TO authenticated
  USING (manager_id = auth.uid());

-- Government authorities can read all colonies
CREATE POLICY "Government authorities can read all colonies"
  ON colonies
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles up
      WHERE up.id = auth.uid() AND up.role = 'government_authority'
    )
  );

-- Garbage collectors can read colony information
CREATE POLICY "Collectors can read colony info"
  ON colonies
  FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM user_profiles up
      WHERE up.id = auth.uid() AND up.role = 'garbage_collector'
    )
  );