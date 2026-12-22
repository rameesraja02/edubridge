export const categories = ['Internship', 'Hackathon', 'Scholarship', 'Online Course', 'Certification'] as const
export interface Opportunity {
  id: string; title: string; org: string; category: (typeof categories)[number]
  location: string; eligibility: string; deadline: string; description: string
  link?: string; skills?: string[]; careers?: string[]
}
