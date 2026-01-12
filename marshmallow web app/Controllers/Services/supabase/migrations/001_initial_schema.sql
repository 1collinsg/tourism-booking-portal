-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create clients table
CREATE TABLE clients (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    phone TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create consultants table
CREATE TABLE consultants (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    whatsapp TEXT,
    photo_url TEXT,
    bio TEXT
);

-- Create trips table
CREATE TYPE trip_status AS ENUM ('planning', 'confirmed', 'completed');

CREATE TABLE trips (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    client_id UUID REFERENCES clients(id) ON DELETE CASCADE NOT NULL,
    consultant_id UUID REFERENCES consultants(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    travelers_count INTEGER NOT NULL DEFAULT 2,
    status trip_status DEFAULT 'planning',
    why_this_works TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create itinerary_days table
CREATE TABLE itinerary_days (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    trip_id UUID REFERENCES trips(id) ON DELETE CASCADE NOT NULL,
    day_number INTEGER NOT NULL,
    date DATE NOT NULL,
    title TEXT NOT NULL,
    location TEXT NOT NULL,
    description TEXT,
    accommodation TEXT,
    meal_plan TEXT,
    drive_time TEXT,
    responsible_party TEXT,
    contingency_notes TEXT,
    highlights TEXT[]
);

-- Create bookings table
CREATE TYPE booking_type AS ENUM ('accommodation', 'flight', 'transfer', 'activity');
CREATE TYPE booking_status AS ENUM ('requested', 'reserved', 'confirmed');

CREATE TABLE bookings (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    trip_id UUID REFERENCES trips(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    type booking_type NOT NULL,
    status booking_status DEFAULT 'requested',
    confirmation_number TEXT,
    notes TEXT
);

-- Create payments table
CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'overdue');

CREATE TABLE payments (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    trip_id UUID REFERENCES trips(id) ON DELETE CASCADE NOT NULL,
    description TEXT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    currency TEXT DEFAULT 'USD',
    due_date DATE NOT NULL,
    paid_date DATE,
    status payment_status DEFAULT 'pending',
    receipt_url TEXT
);

-- Create documents table
CREATE TYPE document_type AS ENUM ('visa', 'insurance', 'receipt', 'itinerary', 'other');

CREATE TABLE documents (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    trip_id UUID REFERENCES trips(id) ON DELETE CASCADE NOT NULL,
    name TEXT NOT NULL,
    type document_type NOT NULL,
    file_url TEXT NOT NULL,
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create emergency_contacts table
CREATE TABLE emergency_contacts (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    phone TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    available_hours TEXT NOT NULL DEFAULT '24/7'
);

-- Enable Row Level Security
ALTER TABLE clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE itinerary_days ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- Create RLS Policies
-- Clients can only see their own data
CREATE POLICY "Clients can view own data" ON clients
    FOR SELECT USING (auth.uid()::text = id::text);

-- Trips policy: clients can only see their trips
CREATE POLICY "Clients can view own trips" ON trips
    FOR SELECT USING (client_id = auth.uid());

-- Itinerary days policy
CREATE POLICY "Clients can view own itinerary" ON itinerary_days
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM trips 
            WHERE trips.id = itinerary_days.trip_id 
            AND trips.client_id = auth.uid()
        )
    );

-- Bookings policy
CREATE POLICY "Clients can view own bookings" ON bookings
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM trips 
            WHERE trips.id = bookings.trip_id 
            AND trips.client_id = auth.uid()
        )
    );

-- Payments policy
CREATE POLICY "Clients can view own payments" ON payments
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM trips 
            WHERE trips.id = payments.trip_id 
            AND trips.client_id = auth.uid()
        )
    );

-- Documents policy
CREATE POLICY "Clients can view own documents" ON documents
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM trips 
            WHERE trips.id = documents.trip_id 
            AND trips.client_id = auth.uid()
        )
    );

-- Emergency contacts are public
ALTER TABLE emergency_contacts DISABLE ROW LEVEL SECURITY;

-- Create indexes for better performance
CREATE INDEX idx_trips_client_id ON trips(client_id);
CREATE INDEX idx_itinerary_days_trip_id ON itinerary_days(trip_id);
CREATE INDEX idx_bookings_trip_id ON bookings(trip_id);
CREATE INDEX idx_payments_trip_id ON payments(trip_id);
CREATE INDEX idx_documents_trip_id ON documents(trip_id);