export const projectDetails = {
  "entrygo": {
    "mark": "EG",
    "color": "#8cebd8",
    "flow": [
      "Organiser SPA / attendee wallet / gate terminal",
      "Shared JavaScript, CSV and QR modules",
      "Supabase Auth + PostgREST / RPC",
      "PostgreSQL constraints, RLS and atomic admission",
      "Realtime updates and status polling"
    ],
    "db": [
      "auth.users → gp_events (event ownership)",
      "gp_events → gp_passes (issued credentials)",
      "gp_events → gp_scans (admission activity)",
      "gp_passes → gp_scans (first / repeat records)",
      "Event sessions, registration applications and team memberships (migration-backed modules)"
    ],
    "roadmap": [
      "Validate production migrations and authenticated role-specific flows in a staging database.",
      "Expand concurrent gate, mobile camera and physical print regression coverage.",
      "Evaluate per-day or session-specific admission policies.",
      "Improve rate limiting, audit retention and privacy-minimised RPC responses.",
      "Extend reporting, calendar and optional wallet integrations."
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
