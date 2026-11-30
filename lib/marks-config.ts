// Certificate categories and marks configuration

export const CERTIFICATE_CATEGORIES = {
  ACADEMIC: "Academic",
  SPORTS: "Sports",
  CULTURAL: "Cultural",
  SOCIAL_SERVICE: "Social Service",
  LEADERSHIP: "Leadership",
  TECHNICAL: "Technical",
} as const

export const ACTIVITY_TYPES = {
  // Academic
  RESEARCH_PAPER: { category: "Academic", name: "Research Paper Published", marks: 50 },
  CONFERENCE: { category: "Academic", name: "Conference Presentation", marks: 30 },
  WORKSHOP: { category: "Academic", name: "Workshop/Seminar Attended", marks: 10 },
  ONLINE_COURSE: { category: "Academic", name: "Online Course Completion", marks: 15 },
  
  // Sports
  SPORTS_INTERNATIONAL: { category: "Sports", name: "International Level", marks: 50 },
  SPORTS_NATIONAL: { category: "Sports", name: "National Level", marks: 40 },
  SPORTS_STATE: { category: "Sports", name: "State Level", marks: 30 },
  SPORTS_UNIVERSITY: { category: "Sports", name: "University Level", marks: 20 },
  
  // Cultural
  CULTURAL_INTERNATIONAL: { category: "Cultural", name: "International Event", marks: 40 },
  CULTURAL_NATIONAL: { category: "Cultural", name: "National Event", marks: 30 },
  CULTURAL_UNIVERSITY: { category: "Cultural", name: "University Event", marks: 15 },
  
  // Social Service
  NGO_WORK: { category: "Social Service", name: "NGO Work (>100 hrs)", marks: 40 },
  BLOOD_DONATION: { category: "Social Service", name: "Blood Donation", marks: 10 },
  COMMUNITY_SERVICE: { category: "Social Service", name: "Community Service", marks: 20 },
  
  // Leadership
  CLUB_PRESIDENT: { category: "Leadership", name: "Club President", marks: 30 },
  EVENT_ORGANIZER: { category: "Leadership", name: "Event Organizer", marks: 20 },
  VOLUNTEER_COORDINATOR: { category: "Leadership", name: "Volunteer Coordinator", marks: 15 },
  
  // Technical
  HACKATHON_WINNER: { category: "Technical", name: "Hackathon Winner", marks: 40 },
  HACKATHON_PARTICIPANT: { category: "Technical", name: "Hackathon Participant", marks: 20 },
  PROJECT_COMPETITION: { category: "Technical", name: "Project Competition", marks: 25 },
  INTERNSHIP: { category: "Technical", name: "Internship Completion", marks: 30 },
} as const

export const MAX_TOTAL_MARKS = 100

export function calculateTotalMarks(certificates: { marksAwarded: number }[]): number {
  const total = certificates.reduce((sum, cert) => sum + cert.marksAwarded, 0)
  return Math.min(total, MAX_TOTAL_MARKS)
}

export function getActivityTypesByCategory(category: string) {
  return Object.entries(ACTIVITY_TYPES)
    .filter(([_, value]) => value.category === category)
    .map(([key, value]) => ({ key, ...value }))
}
