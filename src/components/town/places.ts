import {
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Code2,
  FlaskConical,
  GraduationCap,
  Home,
  Library,
  Mail,
  Medal,
  School,
  Wrench,
} from "lucide-react";

export const places = [
  { id: "home", title: "Home", icon: Home, x: 0, y: 0, style: "cottage" },
  { id: "education", title: "Education", icon: GraduationCap, x: -210, y: 0, style: "school" },
  { id: "experience", title: "Experience", icon: BriefcaseBusiness, x: 210, y: 0, style: "office" },
  { id: "school", title: "Class X", icon: School, x: -420, y: -240, style: "school" },
  { id: "higher", title: "Class XII", icon: BookOpen, x: -210, y: -240, style: "college" },
  { id: "btech", title: "B.Tech", icon: Building2, x: 0, y: -240, style: "campus" },
  { id: "phd", title: "Ph.D.", icon: GraduationCap, x: 210, y: -240, style: "university" },
  { id: "certificates", title: "Certificates", icon: Medal, x: 420, y: -240, style: "gallery" },
  { id: "projects", title: "Projects", icon: Code2, x: -210, y: 264, style: "garage" },
  { id: "skills", title: "Skills", icon: Wrench, x: 0, y: 264, style: "workshop" },
  { id: "research", title: "Research", icon: FlaskConical, x: 210, y: 264, style: "lab" },
  { id: "writing", title: "Writing", icon: Library, x: -420, y: 0, style: "bookshop" },
  { id: "contact", title: "Contact", icon: Mail, x: 420, y: 0, style: "post" },
] as const;
export type Place = (typeof places)[number];
export type Stop = Place["id"];
export const streets = [-315, -105, 105, 315];
export const avenues = [-240, 0, 264];
export const findPlace = (id: string) => places.find((p) => p.id === id);
