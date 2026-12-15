export const projectDetails = {
  "entrygo": {
    "mark": "EG",
    "color": "#8cebd8",
    "flow": [
      "Event organizer",
      "Event & CSV roster",
      "QR pass generation",
      "Gate verification"
    ],
    "db": [
      "Event → Attendees",
      "Attendee → QR pass",
      "Pass → Check-in"
    ],
    "roadmap": [
      "Test duplicate scans and expired passes",
      "Improve accessibility and check-in reporting",
      "Validate access controls and data retention"
    ]
  },
  "iti-skilltrack": {
    "mark": "IT",
    "color": "#b2d5ff",
    "flow": [
      "Student / Instructor",
      "Role-based portal",
      "Centralized skill records",
      "State administrator"
    ],
    "db": [
      "ITI → Students / Instructors",
      "Student → Skill records",
      "State admin → ITI oversight"
    ],
    "roadmap": [
      "Validate role-based permissions",
      "Pilot skill progress workflows",
      "Evaluate state-level reporting with stakeholders"
    ]
  },
  "adit-cms": {
    "mark": "AD",
    "color": "#b3e1ff",
    "flow": [
      "Student / Staff / Admin",
      "React interface",
      "PHP REST API",
      "MySQL content store"
    ],
    "db": [
      "User → Role",
      "Department → Content",
      "Content → Media / notices"
    ],
    "roadmap": [
      "Expand content accessibility checks",
      "Audit authorization and backups",
      "Add content review and publishing analytics"
    ]
  },
  "foodzip": {
    "mark": "FZ",
    "color": "#f3cb96",
    "flow": [
      "Customer",
      "React menu and cart",
      "Node REST API",
      "MongoDB orders"
    ],
    "db": [
      "Menu → Items",
      "Order → Items",
      "Customer → Orders"
    ],
    "roadmap": [
      "Validate ordering edge cases",
      "Improve accessibility",
      "Review order security"
    ]
  },
  "centralized-dashboard": {
    "mark": "CD",
    "color": "#a3c2e8",
    "flow": [
      "Staff / Admin",
      "Dashboard UI",
      "PHP application",
      "MySQL records"
    ],
    "db": [
      "Department → Users",
      "User → Role",
      "Department → Records"
    ],
    "roadmap": [
      "Review permissions",
      "Improve reporting",
      "Test backup recovery"
    ]
  },
  "smart-home-system": {
    "mark": "SH",
    "color": "#b3d7c4",
    "flow": [
      "User command",
      "ESP8266 controller",
      "Arduino logic",
      "Appliance relay"
    ],
    "db": [],
    "roadmap": [
      "Test hardware fail-safe behavior",
      "Improve local control",
      "Document wiring and tests"
    ]
  },
  "weather-application": {
    "mark": "WX",
    "color": "#a6ceef",
    "flow": [
      "Location query",
      "Browser interface",
      "Weather REST API",
      "Forecast display"
    ],
    "db": [],
    "roadmap": [
      "Handle unavailable forecasts",
      "Improve caching",
      "Test responsive states"
    ]
  }
};
