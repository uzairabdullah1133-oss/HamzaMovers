#include "../include/models.h"
#include <iostream>
#include <vector>
#include <algorithm>
#include <iomanip>

namespace FaisalMovers {

    class BookingSystem {
    private:
        std::vector<Bus> fleet;
        std::vector<Route> routes;
        std::vector<Booking> bookings;
        int nextBookingId = 1;

    public:
        BookingSystem() {
            // Initialize with some dummy data for demo
            fleet.push_back({101, "FM-101", "Business", 30, 30});
            fleet.push_back({102, "FM-102", "Executive", 45, 45});
            
            routes.push_back({1, "Lahore", "Islamabad", 1500.0});
            routes.push_back({2, "Lahore", "Karachi", 4500.0});
        }

        bool bookTicket(int passengerId, int busId, int routeId, int seatNumber) {
            auto it = std::find_if(fleet.begin(), fleet.end(), [busId](const Bus& b) {
                return b.id == busId;
            });

            if (it != fleet.end() && it->availableSeats > 0) {
                it->availableSeats--;
                bookings.push_back({nextBookingId++, passengerId, busId, routeId, seatNumber, "Confirmed"});
                return true;
            }
            return false;
        }

        void generateReport() {
            std::cout << "\n==========================================" << std::endl;
            std::cout << "      FAISAL MOVERS - BOOKING REPORT      " << std::endl;
            std::cout << "==========================================" << std::endl;
            std::cout << std::left << std::setw(10) << "ID" 
                      << std::setw(12) << "Passenger" 
                      << std::setw(10) << "Bus" 
                      << std::setw(10) << "Status" << std::endl;
            
            for (const auto& b : bookings) {
                std::cout << std::left << std::setw(10) << b.id 
                          << std::setw(12) << b.passengerId 
                          << std::setw(10) << b.busId 
                          << std::setw(10) << b.status << std::endl;
            }
            std::cout << "==========================================\n" << std::endl;
        }

        std::vector<Bus> getAvailableBuses() { return fleet; }
    };
}
