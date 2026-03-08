// ============================================================
// NASSAA UTH HUB — Supabase Configuration
// Replace the values below with your actual Supabase project
// ============================================================

const SUPABASE_URL = 'https://YOUR_PROJECT_REF.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY_HERE';

// To set up Supabase:
// 1. Go to https://supabase.com and create a free project
// 2. Go to Settings > API and copy your URL and anon key
// 3. Replace the values above
// 4. Run these SQL queries in Supabase SQL Editor:

/*
-- Create bookings table
CREATE TABLE bookings (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  game TEXT NOT NULL,
  game_icon TEXT,
  date DATE NOT NULL,
  time TEXT NOT NULL,
  players INTEGER DEFAULT 1,
  price TEXT,
  status TEXT DEFAULT 'Pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create events table
CREATE TABLE events (
  id SERIAL PRIMARY KEY,
  icon TEXT,
  name TEXT NOT NULL,
  tag TEXT,
  date TEXT NOT NULL,
  time TEXT,
  registered INTEGER DEFAULT 0,
  capacity INTEGER DEFAULT 32,
  prize TEXT,
  description TEXT,
  banner_class TEXT DEFAULT 'b1',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create games table
CREATE TABLE games (
  id TEXT PRIMARY KEY,
  icon TEXT,
  name TEXT NOT NULL,
  description TEXT,
  price TEXT,
  price_unit TEXT,
  badge TEXT,
  badge_class TEXT,
  available BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0
);

-- Enable Row Level Security
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE games ENABLE ROW LEVEL SECURITY;

-- Allow anyone to INSERT bookings (public booking)
CREATE POLICY "Anyone can book" ON bookings FOR INSERT WITH CHECK (true);

-- Allow anyone to SELECT events and games
CREATE POLICY "Public events" ON events FOR SELECT USING (true);
CREATE POLICY "Public games" ON games FOR SELECT USING (true);

-- Only authenticated admin can do everything else
CREATE POLICY "Admin all bookings" ON bookings FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin all events" ON events FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin all games" ON games FOR ALL USING (auth.role() = 'authenticated');
*/
