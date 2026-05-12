-- Seed Data for Faisal Movers TMS

-- 1. Insert Buses
INSERT INTO buses (bus_number, bus_type, total_seats, status) VALUES
('FM-101', 'Business', 30, 'active'),
('FM-102', 'Executive', 45, 'active'),
('FM-103', 'Standard', 55, 'active');

-- 2. Insert Routes
INSERT INTO routes (origin, destination, distance_km, base_fare) VALUES
('Lahore', 'Islamabad', 375.50, 1500.00),
('Lahore', 'Karachi', 1210.00, 4500.00),
('Multan', 'Lahore', 340.00, 1200.00);

-- 3. Insert Schedules
INSERT INTO schedules (bus_id, route_id, departure_time, arrival_time, available_seats) VALUES
(1, 1, '2026-05-10 08:00:00', '2026-05-10 12:30:00', 30),
(2, 2, '2026-05-10 20:00:00', '2026-05-11 14:00:00', 45);

-- 4. Sample Search Query (Find flights from Lahore to Islamabad)
-- SELECT s.schedule_id, b.bus_number, r.origin, r.destination, s.departure_time, s.available_seats, r.base_fare
-- FROM schedules s
-- JOIN buses b ON s.bus_id = b.bus_id
-- JOIN routes r ON s.route_id = r.route_id
-- WHERE r.origin = 'Lahore' AND r.destination = 'Islamabad';
