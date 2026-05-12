#include "business_logic/BookingSystem.cpp"
#include <iostream>

using namespace FaisalMovers;

int main() {
    BookingSystem system;

    std::cout << "Starting Faisal Movers Transport Management System Backend..." << std::endl;
    
    // Simulate some bookings
    std::cout << "Booking Ticket for Passenger 1..." << std::endl;
    if (system.bookTicket(1, 101, 1, 5)) {
        std::cout << "Booking Successful!" << std::endl;
    }

    std::cout << "Booking Ticket for Passenger 2..." << std::endl;
    if (system.bookTicket(2, 101, 1, 6)) {
        std::cout << "Booking Successful!" << std::endl;
    }

    // Generate Report
    system.generateReport();

    return 0;
}
