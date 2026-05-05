/* ===================== EVENT DATA ===================== */
const EVENTS = [
  {
    id: 1, title: "AI & Machine Learning Summit 2026",
    type: "Conference", category: "Technology",
    date: "2026-06-15", time: "09:00 AM",
    location: "Mumbai Convention Centre", city: "Mumbai",
    price: 2499, seats: 300, bookedSeats: 180,
    emoji: "🤖",
    speaker: "Dr. Aryan Mehta",
    description: "A premier gathering of AI researchers, practitioners, and business leaders. Explore the latest breakthroughs in machine learning, deep learning, and generative AI. Network with industry leaders and attend hands-on workshops.",
    color: "#1e3a5f"
  },
  {
    id: 2, title: "UX Design Systems Workshop",
    type: "Workshop", category: "Design",
    date: "2026-06-03", time: "10:00 AM",
    location: "91springboard, HSR Layout", city: "Bangalore",
    price: 1299, seats: 50, bookedSeats: 42,
    emoji: "🎨",
    speaker: "Priya Shankar",
    description: "A full-day hands-on workshop on building scalable design systems. Learn how leading product teams structure their component libraries, tokens, and documentation to ship faster with consistency.",
    color: "#3b1a4a"
  },
  {
    id: 3, title: "FinTech Futures Seminar",
    type: "Seminar", category: "Finance",
    date: "2026-06-20", time: "11:00 AM",
    location: "Hotel Taj, Connaught Place", city: "Delhi",
    price: 999, seats: 150, bookedSeats: 60,
    emoji: "💰",
    speaker: "Ravi Gupta",
    description: "A curated seminar exploring the future of fintech in India. Topics include UPI evolution, embedded finance, regulatory sandboxes, and the rise of neo-banks. Ideal for finance professionals and startup founders.",
    color: "#1a3d2b"
  },
  {
    id: 4, title: "Leadership Masterclass",
    type: "Seminar", category: "Leadership",
    date: "2026-07-05", time: "09:30 AM",
    location: "IIM Ahmedabad Campus", city: "Ahmedabad",
    price: 3499, seats: 80, bookedSeats: 65,
    emoji: "🌟",
    speaker: "Nandita Rao",
    description: "An intensive one-day masterclass with top CXOs and executive coaches. Develop your leadership identity, learn to navigate ambiguity, and build high-performing teams through immersive exercises.",
    color: "#3d2a1a"
  },
  {
    id: 5, title: "Web3 & Blockchain Bootcamp",
    type: "Workshop", category: "Technology",
    date: "2026-07-12", time: "10:00 AM",
    location: "T-Hub, Hyderabad", city: "Hyderabad",
    price: 1799, seats: 60, bookedSeats: 28,
    emoji: "⛓️",
    speaker: "Vikram Shah",
    description: "A 2-day deep-dive bootcamp into Web3 fundamentals. Build your first dApp, understand smart contracts with Solidity, and explore NFT and DeFi ecosystems. Suitable for developers and tech enthusiasts.",
    color: "#1a2a3d"
  },
  {
    id: 6, title: "Mental Health in the Workplace",
    type: "Webinar", category: "Health",
    date: "2026-06-25", time: "03:00 PM",
    location: "Online (Zoom)", city: "Online",
    price: 0, seats: 500, bookedSeats: 210,
    emoji: "🧠",
    speaker: "Dr. Kavita Menon",
    description: "A live online session on building mentally healthy workplaces. Covers burnout prevention, psychological safety, mindfulness practices, and how managers can support their teams' well-being.",
    color: "#1a3a2e"
  },
  {
    id: 7, title: "Growth Marketing Conference",
    type: "Conference", category: "Business",
    date: "2026-07-18", time: "09:00 AM",
    location: "NIMHANS Convention Centre", city: "Bangalore",
    price: 1999, seats: 200, bookedSeats: 140,
    emoji: "📈",
    speaker: "Ankit Joshi",
    description: "A packed one-day conference for growth marketers, product managers, and startup founders. Sessions on SEO, paid acquisition, lifecycle marketing, and analytics-driven growth strategies.",
    color: "#2a1a3d"
  },
  {
    id: 8, title: "Public Speaking for Professionals",
    type: "Workshop", category: "Leadership",
    date: "2026-08-02", time: "10:00 AM",
    location: "Toastmasters Centre, Pune", city: "Pune",
    price: 799, seats: 30, bookedSeats: 12,
    emoji: "🎤",
    speaker: "Sheela Thomas",
    description: "Conquer the fear of public speaking and develop a powerful executive presence. Through real-time practice, feedback, and storytelling frameworks, you'll leave ready to speak on any stage.",
    color: "#3d1a1a"
  },
  {
    id: 9, title: "Python for Data Science – Bootcamp",
    type: "Workshop", category: "Technology",
    date: "2026-08-10", time: "09:00 AM",
    location: "IIT Madras Research Park", city: "Chennai",
    price: 2199, seats: 40, bookedSeats: 18,
    emoji: "🐍",
    speaker: "Prof. Suresh Babu",
    description: "A 2-day intensive bootcamp covering Python, pandas, NumPy, matplotlib, and sklearn. Walk away with 3 end-to-end data science projects and the confidence to tackle real-world datasets.",
    color: "#1d3a1a"
  },
  {
    id: 10, title: "Startup Funding & Investor Relations",
    type: "Seminar", category: "Business",
    date: "2026-08-15", time: "11:00 AM",
    location: "WeWork BKC, Mumbai", city: "Mumbai",
    price: 0, seats: 100, bookedSeats: 45,
    emoji: "🚀",
    speaker: "Meera Iyer",
    description: "An insider seminar on raising your first round. Learn how to craft a compelling pitch, build investor relationships, understand term sheets, and navigate the due diligence process. Free to attend.",
    color: "#3a2a1a"
  },
  {
    id: 11, title: "Yoga & Mindfulness Retreat",
    type: "Seminar", category: "Health",
    date: "2026-09-01", time: "07:00 AM",
    location: "Rishikesh Wellness Centre", city: "Rishikesh",
    price: 4999, seats: 25, bookedSeats: 10,
    emoji: "🧘",
    speaker: "Guru Prakash",
    description: "A weekend retreat blending yoga, breathwork, and mindfulness meditation. Reconnect with yourself amidst the Himalayas. Includes accommodation, meals, and all workshop materials.",
    color: "#2a3a1a"
  },
  {
    id: 12, title: "Cloud Architecture & DevOps Summit",
    type: "Conference", category: "Technology",
    date: "2026-09-10", time: "09:00 AM",
    location: "Hyderabad International Convention Centre", city: "Hyderabad",
    price: 2999, seats: 400, bookedSeats: 220,
    emoji: "☁️",
    speaker: "Raj Pillai",
    description: "A premier summit for cloud architects, DevOps engineers, and platform engineers. Sessions on AWS, Azure, GCP, Kubernetes, CI/CD best practices, and platform engineering trends.",
    color: "#1a2a3d"
  }
];
