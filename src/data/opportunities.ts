import type { Opportunity } from '../types/opportunity'
// Sample data only. No application links, so nothing looks like a live opening.
const make = (id: string, title: string, org: string, category: Opportunity['category'], location: string, eligibility: string, deadline: string, description: string): Opportunity =>
  ({ id, title, org, category, location, eligibility, deadline, description })
export const opportunities = [
  make('1', 'Frontend Internship', 'Sample Labs', 'Internship', 'Remote', '2nd to 4th year students', '2027-02-15', 'Build React interfaces with a mentor.'),
  make('2', 'Campus Build Hackathon', 'Demo College', 'Hackathon', 'Chennai', 'Any degree, teams of 2 to 4', '2027-01-20', 'A 36-hour product building event.'),
  make('3', 'Merit Scholarship', 'Example Trust', 'Scholarship', 'India', 'Undergraduates with CGPA 8 or higher', '2027-03-31', 'Tuition support for one academic year.'),
  make('4', 'Python for Data', 'Sample Academy', 'Online Course', 'Remote', 'Open to all', '2027-04-10', 'Pandas, charts and a final project.'),
  make('5', 'Cloud Basics Certificate', 'Demo Institute', 'Certification', 'Remote', 'Basic networking knowledge', '2027-02-28', 'Core cloud concepts with a timed assessment.'),
]
