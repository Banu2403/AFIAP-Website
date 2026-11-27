export const brand = { logo: "/brand/afiap-logo.png", logoWidth: 1070, logoHeight: 620, logoPlate: false };

export const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#what-we-do", label: "What We Do" },
  { href: "#competitions", label: "Competitions" },
  { href: "#partnerships", label: "Partnerships" },
  { href: "#team", label: "Our Team" },
  { href: "#contact", label: "Contact" },
];

export const email = "your-email@example.com";

export const social = [
  { id: "instagram", label: "Instagram", href: "#" },
  { id: "facebook", label: "Facebook", href: "#" },
  { id: "linkedin", label: "LinkedIn", href: "#" },
  { id: "email", label: "Email", href: `mailto:${email}` },
];

export const about = [
  { title: "Our Mission", text: "To connect talented Azerbaijani students with international technology and innovation competitions." },
  { title: "Our Vision", text: "An Azerbaijan whose young innovators compete, collaborate, and lead on the global stage." },
  { title: "Our Story", text: "AFIAP is a youth-driven initiative that helps Azerbaijani students prepare for international competitions, form teams, and find the right opportunities. The full founding story will be added here." },
];

export const activities = [
  { id: "robotics", title: "Robotics & Autonomous Systems", text: "Sensors, control, and autonomy: from competition robots to self-driving platforms.", color: "#5B8CFF" },
  { id: "ai", title: "Artificial Intelligence", text: "Machine learning, computer vision, and applied AI projects that solve real problems.", color: "#7FA6FF" },
  { id: "cyber", title: "Cybersecurity", text: "Defensive thinking, secure systems, and ethical hacking from the ground up.", color: "#3FB5FF" },
  { id: "cs", title: "Computer Science", text: "Algorithms and programming, the foundation every other field builds on.", color: "#9DB8FF" },
  { id: "prep", title: "International Competition Preparation", text: "Training plans, rules, and practice so teams arrive ready.", color: "#2F5BEA" },
  { id: "students", title: "Supporting Azerbaijani students in international competitions", text: "Team formation, guidance, and access to the events themselves.", color: "#6C8CFF" },
];

export const competitions = [
  { name: "MRC", text: "Competition description and AFIAP participation details will be added here.", wide: false },
  { name: "IWISE", text: "Competition description and AFIAP participation details will be added here.", wide: false },
  { name: "Other competitions", text: "Further robotics, STEM, and innovation competitions that AFIAP supports students in.", wide: true },
];

export const partners = [
  { name: "IWISE", href: "", logo: null },
  { name: "ITINNOVATIONS", href: "", logo: null },
  { name: "Azerbaijan Innovation Center (AIM)", href: "", logo: null },
  { name: "YourVisaAssistant", href: "", logo: null },
  { name: "ADNSU", href: "", logo: null },
  { name: "RSMedia", href: "", logo: null },
];

const person = (role) => ({ name: "Full name", role, photo: null, linkedin: "#" });

export const team = [
  { title: "Founders", members: [person("Founder"), person("Founder")] },
  { title: "Leadership", members: [person("Position"), person("Position")] },
  { title: "Core team", members: [person("Position"), person("Position"), person("Position"), person("Position")] },
  { title: "Departments", members: [{ ...person("Department lead"), name: "Department name" }, { ...person("Department lead"), name: "Department name" }, { ...person("Department lead"), name: "Department name" }] },
];
