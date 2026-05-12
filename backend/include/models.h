#ifndef MODELS_H
#define MODELS_H

#include <string>
#include <vector>

namespace FaisalMovers {

    struct Passenger {
        int id;
        std::string name;
        std::string email;
        std::string phone;
    };

    struct Bus {
        int id;
        std::string busNumber;
        std::string type; // Standard, Executive, Business
        int capacity;
        int availableSeats;
    };

    struct Route {
        int id;
        std::string origin;
        std::string destination;
        double fare;
    };

    struct Booking {
        int id;
        int passengerId;
        int busId;
        int routeId;
        int seatNumber;
        std::string status; // Confirmed, Pending, Cancelled
    };

}

#endif
