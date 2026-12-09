CREATE TABLE trips (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  user_vehicle_id UUID NOT NULL REFERENCES user_vehicles(id) ON DELETE CASCADE,
  origin VARCHAR(255) NOT NULL,
  destination VARCHAR(255) NOT NULL,
  distance_km DECIMAL(10,2) NOT NULL,
  fuel_type VARCHAR(20) NOT NULL,
  fuel_price_per_liter DECIMAL(10,2) NOT NULL,
  liters_needed DECIMAL(10,2) NOT NULL,   -- distance_km / km_per_liter
  estimated_cost DECIMAL(10,2) NOT NULL,  -- liters_needed * fuel_price_per_liter
  route_type VARCHAR(20) DEFAULT 'mixed',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);