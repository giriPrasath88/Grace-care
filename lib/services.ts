import { Users, Home, Car, Sparkles, HandHeart, Wrench } from "lucide-react"

export type Service = {
  key: string
  title: string
  icon: any
  image: string
  excerpt: string
  bullets: string[]
  tags: string[]
  quickMessage?: string
}

export const services: readonly Service[] = [
  {
    key: "personal-care",
    title: "Personal care",
    icon: HandHeart,
    image: "/images/services/personal-care.png",
    excerpt: "Respectful daily living support — hygiene, mobility, meals, and prompts.",
    bullets: [
      "Assistance with Personal Hygiene",
      "Toileting and Continence Support",
      "Mobility Assistance",
      "Meal Preparation and Feeding",
      "Medication Support (Prompting/Reminders)",
      "Basic Health Monitoring (if applicable)",
    ],
    tags: ["daily-living", "independence", "in-home"],
    quickMessage:
      "I’m enquiring about Personal care — hygiene, mobility, meals, and medication prompts for daily routines.",
  },
  {
    key: "domestic-assistance",
    title: "Domestic Assistance",
    icon: Sparkles,
    image: "/images/services/domestic-assistance.png",
    excerpt: "Keep your home comfortable — cleaning, laundry, linens, and errands.",
    bullets: [
      "General Cleaning",
      "Laundry Services",
      "Kitchen Cleaning",
      "Bathroom and Toilet Cleaning",
      "Bed Making and Linen Changes",
      "Waste Management",
      "Meal Preparation Support",
      "Grocery Shopping and Errands",
    ],
    tags: ["home", "cleaning", "comfort"],
    quickMessage: "I’d like Domestic Assistance — cleaning, laundry, and grocery support to keep my home comfortable.",
  },
  {
    key: "home-in-care",
    title: "Home in Care",
    icon: Home,
    image: "/images/services/home-in-care.png",
    excerpt: "Companionship, respite, and wellbeing in the comfort of home.",
    bullets: [
      "Companionship & Emotional Support",
      "Mobility & Transfer Support",
      "Continence Care",
      "Respite Support",
      "Monitoring Wellbeing",
    ],
    tags: ["companionship", "respite", "in-home"],
    quickMessage: "I’m interested in Home in Care — companionship, respite, and wellbeing monitoring at home.",
  },
  {
    key: "cleaning-maintenance",
    title: "Cleaning and maintenance",
    icon: Wrench,
    image: "/images/services/cleaning-maintenance.png",
    excerpt: "Clean, safe spaces — general cleaning, safety checks, light gardening.",
    bullets: [
      "General House Cleaning",
      "Bathroom & Toilet Cleaning",
      "Kitchen Cleaning",
      "Window and Surface Cleaning",
      "Rubbish Removal",
      "Home Safety Maintenance Checks",
      "Light Gardening",
    ],
    tags: ["cleaning", "safety", "home"],
    quickMessage: "Please help with Cleaning and maintenance — home cleaning, safety checks, and light gardening.",
  },
  {
    key: "transport-travel",
    title: "Transport and Travel",
    icon: Car,
    image: "/images/services/transport-travel.png",
    excerpt: "Get there with confidence — appointments, shopping, social outings.",
    bullets: [
      "Pick-Up and Drop-Off Services",
      "Medical Appointments",
      "Shopping Trips",
      "Social and Recreational Outings",
      "Community Participation",
      "School, Work, or Day Programs",
      "Assistance During Travel",
      "Flexible Travel Scheduling",
    ],
    tags: ["community", "appointments", "independence"],
    quickMessage: "I need Transport and Travel — pickups for appointments, shopping, and community activities.",
  },
  {
    key: "community-participation",
    title: "Community Participation",
    icon: Users,
    image: "/images/services/community-participation.png",
    excerpt: "Connect and grow — social, cultural, hobbies, education, and skills.",
    bullets: [
      "Social Outings",
      "Hobbies & Interests",
      "Educational Programs",
      "Group Activities",
      "Cultural & Religious Activities",
      "Recreational Trips",
      "Confidence Building",
    ],
    tags: ["community", "skills", "confidence"],
    quickMessage:
      "I’m enquiring about Community Participation — social, cultural, hobbies, and skill-building activities.",
  },
]
