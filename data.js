// Campus information database for chatbot and modules

const campusData = {
    academic: {
        schedules: [
            { course: "Math 101", time: "Mon/Wed/Fri 9:00 AM - 10:00 AM" },
            { course: "Physics 201", time: "Tue/Thu 11:00 AM - 12:30 PM" },
            { course: "Chemistry 301", time: "Mon/Wed 2:00 PM - 3:30 PM" }
        ]
    },
    facilities: {
        timings: {
            library: "8:00 AM - 10:00 PM",
            gym: "6:00 AM - 9:00 PM",
            cafeteria: "7:00 AM - 8:00 PM",
            adminOffice: "9:00 AM - 5:00 PM"
        }
    },
    events: [
        { name: "Orientation Day", date: "2024-09-01", location: "Main Auditorium" },
        { name: "Science Fair", date: "2024-10-15", location: "Exhibition Hall" },
        { name: "Sports Meet", date: "2024-11-20", location: "Sports Complex" }
    ],
    dining: {
        services: [
            "Main Cafeteria: Breakfast, Lunch, Dinner",
            "Coffee Shop: 8:00 AM - 6:00 PM",
            "Vending Machines: Available 24/7"
        ]
    },
    library: {
        resources: [
            "Online Catalog",
            "Study Rooms",
            "Research Assistance",
            "E-books and Journals"
        ]
    },
    admin: {
        procedures: [
            "Registration: Online portal available from Aug 1 to Aug 31",
            "Fee Payment: Due by Sept 15",
            "Transcript Requests: Submit form at admin office",
            "Graduation Application: Apply by March 1"
        ]
    }
};
