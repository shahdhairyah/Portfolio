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
  "bhu-nexa": {
    "mark": "BN",
    "color": "#e6ca92",
    "flow": [
      "Citizen / Officer",
      "Role-aware React portal",
      "Supabase records & workflows",
      "GIS / approvals"
    ],
    "db": [
      "Project → Land parcels",
      "Parcel → Landowner",
      "Acquisition → Compensation / approvals"
    ],
    "roadmap": [
      "Validate GIS and land record integration",
      "Improve compensation audit trails",
      "Test offline field synchronization"
    ]
  },
  "virasat-atlas": {
    "mark": "VA",
    "color": "#f2bfa4",
    "flow": [
      "Archive contributor",
      "Document ingestion / OCR",
      "Structured heritage records",
      "Search & discovery"
    ],
    "db": [
      "Heritage site → Archive items",
      "Item → Media / metadata",
      "Item → Tags"
    ],
    "roadmap": [
      "Validate OCR on diverse archival sources",
      "Add provenance and review workflows",
      "Improve search and multilingual discovery"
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
  "agritech": {
    "mark": "AG",
    "color": "#b8e3a2",
    "flow": [
      "Platform users",
      "React role dashboards",
      "Supabase API & auth",
      "PostgreSQL / storage"
    ],
    "db": [
      "Profile → Role",
      "User → Records",
      "Record → Attachments"
    ],
    "roadmap": [
      "Validate database policies and image storage",
      "Complete role workflows",
      "Test mobile access and operational data"
    ]
  },
  "roadshow": {
    "mark": "RS",
    "color": "#f0b3ac",
    "flow": [
      "Traffic footage",
      "YOLOv8 detection",
      "ByteTrack trajectories",
      "Risk analysis & reports"
    ],
    "db": [
      "Video → Track",
      "Track → Risk event",
      "Event → Evidence"
    ],
    "roadmap": [
      "Measure detection accuracy",
      "Evaluate near-miss thresholds",
      "Test privacy-preserving reporting"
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
  },
  "techx-renewable": {
    "mark": "TX",
    "color": "#dbdf9b",
    "flow": [
      "Wind / solar inputs",
      "Data processing",
      "AI exploration",
      "Intelligence dashboard"
    ],
    "db": [
      "Energy source → Observations",
      "Observation → Analysis"
    ],
    "roadmap": [
      "Validate data quality",
      "Evaluate model outputs",
      "Document limitations"
    ]
  }
};
projectDetails["virasat-atlas"].diagrams = [{src:"/images/projects/virasat-architecture.png",label:"Architecture diagram from project repository"},{src:"/images/projects/virasat-erd.png",label:"ER diagram from project repository"}];
