import { SiGithub, SiX } from "react-icons/si"
import { FaLinkedin } from "react-icons/fa6"
import { Link2 } from "lucide-react"

const icons = {
  GitHub: SiGithub,
  LinkedIn: FaLinkedin,
  X: SiX,
}

const SocialIcon = ({ label, className }: { label: string; className?: string }) => {
  const Icon = icons[label as keyof typeof icons] ?? Link2
  return <Icon className={className} aria-hidden />
}

export default SocialIcon
