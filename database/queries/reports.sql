-- Faisal Movers TMS - Report Queries

-- 1. Daily Revenue Report
SELECT 
    DATE(payment_date) as report_date,
    SUM(amount) as total_revenue,
    COUNT(payment_id) as total_transactions
FROM payments
WHERE payment_status = 'paid'
GROUP BY DATE(payment_date);

-- 2. Bus Occupancy Report
SELECT 
    b.bus_number,
    r.origin,
    r.destination,
    s.departure_time,
    (b.total_seats - s.available_seats) as booked_seats,
    ROUND(((b.total_seats - s.available_seats) / b.total_seats) * 100, 2) as occupancy_percentage
FROM schedules s
JOIN buses b ON s.bus_id = b.bus_id
JOIN routes r ON s.route_id = r.route_id;

-- 3. Top Routes by Popularity
SELECT 
    r.origin,
    r.destination,
    COUNT(bk.booking_id) as total_bookings
FROM bookings bk
JOIN schedules s ON bk.schedule_id = s.schedule_id
JOIN routes r ON s.route_id = r.route_id
GROUP BY r.route_id
ORDER BY total_bookings DESC;

-- 4. Search for Available Seats
-- SELECT s.schedule_id, b.bus_number, s.available_seats
-- FROM schedules s
-- JOIN buses b ON s.bus_id = b.bus_id
-- WHERE s.route_id = ? AND s.departure_time > NOW() AND s.available_seats > 0;
