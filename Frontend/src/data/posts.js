// Blog posts — shared by the home page, /blog and /blog/:slug. Managed in the admin (Blog) once
// the backend is connected. `cover` is the post's picture (the admin's "Cover image").
// SAMPLE CONTENT: the sample posts reuse site photos from /images/bg/ to preview the layout.
export const BLOG_POSTS = [
  {
    id: 1,
    slug: 'nass-science-symposium-2025',
    cover: '/images/bg/executives.jpg',
    category: 'Academic',
    title: 'NASS Holds Annual Science Symposium: Groundbreaking Research Presented',
    date: 'May 15, 2025',
    author: 'Adebayo Okon',
    authorDept: 'Physics',
    readTime: '5 min read',
    excerpt:
      'The 2025 NASS Annual Science Symposium brought together over 400 students and faculty members for three days of intensive research presentations, panel discussions, and scientific exhibitions across all 12 departments.',
  },
  {
    id: 2,
    slug: 'chemistry-wins-research-grant',
    cover: '/images/bg/gallery.jpg',
    category: 'Science News',
    title: 'OAU Chemistry Department Wins National Research Grant Worth N5 Million',
    date: 'May 8, 2025',
    author: 'Chidinma Eze',
    authorDept: 'Biochemistry',
    readTime: '4 min read',
    excerpt:
      'The Department of Chemistry has been awarded a prestigious national research grant to fund cutting-edge studies in organic synthesis and pharmaceutical chemistry, a landmark achievement for OAU sciences.',
  },
  {
    id: 3,
    slug: 'nass-week-2025-theme',
    cover: '/images/bg/home-hero.jpg',
    category: 'Events',
    title: 'NASS Week 2025 Theme Unveiled: "Science Without Borders"',
    date: 'April 28, 2025',
    author: 'Emeka Nwosu',
    authorDept: 'Computer Science',
    readTime: '3 min read',
    excerpt:
      "The theme for this year's flagship NASS Week has been officially announced as \"Science Without Borders\", celebrating cross-disciplinary collaboration and the universal language of science.",
  },
  {
    id: 4,
    slug: 'departmental-games-preview',
    cover: '/images/bg/sports.jpg',
    category: 'Sports',
    title: 'Departmental Games 2025: Who Will Claim the Overall Trophy?',
    date: 'April 20, 2025',
    author: 'Yusuf Balogun',
    authorDept: 'Zoology',
    readTime: '6 min read',
    excerpt:
      'With Physics defending their title and Computer Science hungry for their first championship, the 2025 NASS Departmental Games promises to be the most fiercely contested in a decade.',
  },
  {
    id: 5,
    slug: 'microbiology-outreach',
    cover: '/images/bg/contact.jpg',
    category: 'Announcements',
    title: 'Microbiology Students Conduct Free Health Screening in Ile-Ife',
    date: 'April 12, 2025',
    author: 'Ngozi Eze',
    authorDept: 'Microbiology',
    readTime: '4 min read',
    excerpt:
      'Over 200 community members benefited from a free health screening exercise organized by NASS Microbiology representatives in partnership with OAU Teaching Hospital.',
  },
  {
    id: 6,
    slug: 'alumni-mentorship-programme',
    cover: '/images/bg/alumni.jpg',
    category: 'Academic',
    title: 'NASS Launches Alumni Mentorship Programme: 30 Alumni Mentors Confirmed',
    date: 'April 5, 2025',
    author: 'Adaeze Nwofor',
    authorDept: 'Biology',
    readTime: '5 min read',
    excerpt:
      'Thirty distinguished NASS alumni from across industries have signed up to mentor current students through the newly launched NASS Mentorship Programme, bridging the gap between academia and industry.',
  },
]
