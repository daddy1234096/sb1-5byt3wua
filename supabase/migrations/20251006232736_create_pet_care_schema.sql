/*
  # Pet Care App Schema

  ## Overview
  Creates a system for managing virtual pets (animals and plants) that users can adopt and care for.

  ## New Tables
  
  ### `pets`
  Stores all available pets (both animals and plants) that users can adopt
  - `id` (uuid, primary key) - Unique identifier for each pet
  - `name` (text) - Name of the pet species/type
  - `type` (text) - Either 'animal' or 'plant'
  - `icon` (text) - Emoji or icon representation
  - `description` (text) - Description of the pet
  - `created_at` (timestamptz) - When the pet type was added
  
  ### `user_pets`
  Tracks pets that users have adopted and their current status
  - `id` (uuid, primary key) - Unique identifier
  - `user_id` (uuid) - Owner of the pet (currently not enforced, for future auth)
  - `pet_id` (uuid, foreign key) - Reference to the pet type
  - `nickname` (text) - Custom name given by user
  - `health` (integer) - Health stat (0-100)
  - `happiness` (integer) - Happiness stat (0-100)
  - `hunger` (integer) - Hunger level (0-100, lower is hungrier)
  - `last_fed` (timestamptz) - Last time the pet was fed
  - `last_watered` (timestamptz) - Last time watered (for plants)
  - `last_played` (timestamptz) - Last time played with (for animals)
  - `adopted_at` (timestamptz) - When the pet was adopted
  - `created_at` (timestamptz) - Record creation time

  ## Security
  - Enable RLS on both tables
  - Currently allow public access since no auth is implemented
  - Policies can be restricted later when authentication is added

  ## Initial Data
  - Populate pets table with sample animals and plants
*/

-- Create pets table
CREATE TABLE IF NOT EXISTS pets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  type text NOT NULL CHECK (type IN ('animal', 'plant')),
  icon text NOT NULL,
  description text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create user_pets table
CREATE TABLE IF NOT EXISTS user_pets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  pet_id uuid REFERENCES pets(id) ON DELETE CASCADE,
  nickname text NOT NULL,
  health integer DEFAULT 100 CHECK (health >= 0 AND health <= 100),
  happiness integer DEFAULT 100 CHECK (happiness >= 0 AND happiness <= 100),
  hunger integer DEFAULT 100 CHECK (hunger >= 0 AND hunger <= 100),
  last_fed timestamptz DEFAULT now(),
  last_watered timestamptz DEFAULT now(),
  last_played timestamptz DEFAULT now(),
  adopted_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_pets ENABLE ROW LEVEL SECURITY;

-- Create policies for pets table (public read access)
CREATE POLICY "Anyone can view available pets"
  ON pets FOR SELECT
  TO anon
  USING (true);

-- Create policies for user_pets table (public access for now)
CREATE POLICY "Anyone can view adopted pets"
  ON user_pets FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can adopt pets"
  ON user_pets FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can update their pets"
  ON user_pets FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete pets"
  ON user_pets FOR DELETE
  TO anon
  USING (true);

-- Insert sample pets
INSERT INTO pets (name, type, icon, description) VALUES
  ('Dog', 'animal', '🐕', 'A loyal and playful companion who loves treats and walks'),
  ('Cat', 'animal', '🐈', 'An independent feline friend who enjoys naps and play'),
  ('Rabbit', 'animal', '🐰', 'A gentle hopper who loves carrots and cuddles'),
  ('Hamster', 'animal', '🐹', 'A tiny ball of energy that runs on its wheel'),
  ('Fish', 'animal', '🐠', 'A colorful swimmer who brings calm to your space'),
  ('Bird', 'animal', '🐦', 'A cheerful singer who brightens your day'),
  ('Succulent', 'plant', '🌵', 'A low-maintenance desert plant that stores water'),
  ('Fern', 'plant', '🌿', 'A lush green plant that loves humidity and shade'),
  ('Sunflower', 'plant', '🌻', 'A bright and cheerful plant that follows the sun'),
  ('Cactus', 'plant', '🌵', 'A spiky friend that thrives with minimal care'),
  ('Rose', 'plant', '🌹', 'A beautiful flowering plant that needs regular care'),
  ('Bamboo', 'plant', '🎋', 'A lucky plant symbolizing strength and flexibility')
ON CONFLICT DO NOTHING;