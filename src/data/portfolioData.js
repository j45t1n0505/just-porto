import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub, FaFigma } from 'react-icons/fa'
import { FiCode } from 'react-icons/fi'
import { SiVite } from 'react-icons/si'

export const heroPhrases = ['Web Developer', 'UI Engineer', 'React Specialist', 'Creative Technologist']

export const skillGroups = [
  {
    title: 'Frontend',
    items: [
      { name: 'HTML', value: 95, icon: FaHtml5 },
      { name: 'CSS', value: 92, icon: FaCss3Alt },
      { name: 'JavaScript', value: 94, icon: FaJs },
      { name: 'React', value: 96, icon: FaReact },
      { name: 'Vite', value: 90, icon: SiVite },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', value: 91, icon: FaGitAlt },
      { name: 'GitHub', value: 89, icon: FaGithub },
      { name: 'VS Code', value: 93, icon: FiCode },
      { name: 'Figma', value: 87, icon: FaFigma },
    ],
  },
]

export const projects = [
  {
    title: 'Nova Commerce',
    description: 'Marketplace premium dengan checkout cerdas, visual premium, dan pengalaman belanja yang terasa futuristik.',
    stack: ['React', 'Framer Motion', 'CSS'],
    github: '#',
    demo: '#',
    accent: 'linear-gradient(135deg, #ff003c 0%, #1a0d1f 100%)',
  },
  {
    title: 'Neon Studio',
    description: 'Landing page agency dengan efek hologram, parallax halus, dan integrasi animasi yang elegan.',
    stack: ['Vite', 'GSAP', 'React'],
    github: '#',
    demo: '#',
    accent: 'linear-gradient(135deg, #2d0208 0%, #ff003c 100%)',
  },
  {
    title: 'Pulse Dashboard',
    description: 'Dashboard AI untuk analitik real-time dengan UI modular dan kartu data yang sangat interaktif.',
    stack: ['React', 'Charting', 'CSS'],
    github: '#',
    demo: '#',
    accent: 'linear-gradient(135deg, #120305 0%, #ff4d6d 100%)',
  },
  {
    title: 'Cipher Lab',
    description: 'Sistem presentasi digital dengan animasi transisi modern, layout canggih, dan branding premium.',
    stack: ['Vite', 'Motion', 'React'],
    github: '#',
    demo: '#',
    accent: 'linear-gradient(135deg, #ff003c 0%, #090909 100%)',
  },
  {
    title: 'Orbit AI',
    description: 'Platform eksperimen AI dengan UI futuristik, panel interaktif, dan navigasi yang terasa sangat premium.',
    stack: ['React', 'Tailwind', 'Motion'],
    github: '#',
    demo: '#',
    accent: 'linear-gradient(135deg, #4a0711 0%, #ff003c 100%)',
  },
  {
    title: 'Rogue Port',
    description: 'Portofolio personal dengan tema cyber, interface tajam, dan micro-interaction yang sangat polished.',
    stack: ['Vite', 'React', 'Motion'],
    github: '#',
    demo: '#',
    accent: 'linear-gradient(135deg, #ff003c 0%, #14090d 100%)',
  },
]

export const educationTimeline = [
  {
    school: 'SMKS AL - MADANI',
    role: 'Student · Software & Web Development',
    period: '2023 - Present',
    description: 'Membangun fondasi kuat dalam pemrograman, desain web, dan pengalaman pengguna modern.',
  },
]

export const services = [
  {
    title: 'Web Development',
    description: 'Membangun aplikasi web modern, cepat, dan scalable dengan arsitektur yang rapi.',
  },
  {
    title: 'UI Design',
    description: 'Mendesain interface premium yang memadukan estetika futuristik dan pengalaman nyata.',
  },
  {
    title: 'Responsive Website',
    description: 'Website yang tampil sempurna di desktop, tablet, dan mobile tanpa mengorbankan kualitas.',
  },
  {
    title: 'Landing Page',
    description: 'Landing page conversion-focused dengan layout modern, CTA kuat, dan animasi berkelas.',
  },
]

export const stats = [
  { label: 'Projects', value: 24, suffix: '+' },
  { label: 'Experience', value: 4, suffix: 'Y' },
  { label: 'Clients', value: 12, suffix: '+' },
  { label: 'Coffee', value: 480, suffix: '+' },
]

export const testimonials = [
  {
    quote: 'Sangat detail, elegan, dan terasa premium dari setiap sudut. Situsnya benar-benar terasa seperti produk kelas atas.',
    name: 'Alya Putri',
    role: 'Product Designer',
  },
  {
    quote: 'Animasi sangat halus, performa kuat, dan desainnya punya karakter yang sangat jelas.',
    name: 'Rian Damar',
    role: 'Startup Founder',
  },
  {
    quote: 'Portal yang modern dan futuristik. Saya sangat suka konsistensi visual dan nuansa cyber-red-nya.',
    name: 'Nadia Faris',
    role: 'Brand Strategist',
  },
]

export const socials = [
  { label: 'GitHub', href: 'https://github.com', icon: FaGithub },
  { label: 'Instagram', href: 'https://instagram.com', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: FaGithub },
  { label: 'Email', href: 'mailto:justinekhalid@example.com', icon: FaGithub },
]
