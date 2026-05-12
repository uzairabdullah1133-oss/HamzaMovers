#include <string>
#include <map>

namespace FaisalMovers {

    class AuthSystem {
    private:
        std::map<std::string, std::string> users; // username -> password (simplified)

    public:
        AuthSystem() {
            // Default admin account
            users["admin"] = "admin123";
        }

        bool login(std::string username, std::string password) {
            if (users.find(username) != users.end()) {
                return users[username] == password;
            }
            return false;
        }

        bool registerUser(std::string username, std::string password) {
            if (users.find(username) == users.end()) {
                users[username] = password;
                return true;
            }
            return false;
        }
    };
}
