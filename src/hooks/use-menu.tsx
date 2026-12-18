import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { useTheme } from "./use-theme"
import { IoLogoGithub, IoLogoLinkedin } from "react-icons/io";
import generateDocxFromJson from "@/lib/docx";
import type { Links } from "@/types/cv";
import { FaDownload } from "react-icons/fa6";
import { FaWineGlassAlt } from "react-icons/fa";
import { MdDarkMode, MdLightMode } from "react-icons/md";

export interface MenuAction {
	key: string
	title: string
	icon: ReactNode
	href?: string
	onClick?: () => void
	pressed?: boolean
}

export function useMenuActions(links: Links): MenuAction[] {
	const {
		isDark,
		toggleTheme,
		glassEnabled,
		setGlassEnabled
	} = useTheme()
	const iconClass = "h-5 w-5 sm:h-4 sm:w-4"
	return [
		{
			key: "github",
			title: "GitHub",
			icon: <IoLogoGithub className={iconClass} />,
			href: links.github
		},
		{
			key: "linkedin",
			title: "LinkedIn",
			icon: <IoLogoLinkedin className={iconClass} />,
			href: links.linkedin
		},
		{
			key: "download",
			title: "Download CV",
			icon: <FaDownload className={iconClass} />,
			onClick: generateDocxFromJson
		},
		{
			key: "glass-effect",
			title: glassEnabled ? "Turn glass effect off" : "Turn glass effect on",
			icon: <FaWineGlassAlt className={iconClass} />,
			onClick: () => setGlassEnabled(!glassEnabled),
			pressed: glassEnabled
		},
		{
			key: "theme",
			title: "Toggle theme",
			icon: isDark ? <MdLightMode className={iconClass} /> : <MdDarkMode color="black" className={iconClass} />,
			onClick: toggleTheme
		}
	]
}

export default function useMenu(links: Links) {
	const actions = useMenuActions(links)
	const menuButtons = actions.map((action) =>
		action.href ? (
			<Button asChild variant="ghost" size="icon" title={action.title} key={action.key}>
				<a href={action.href} aria-label={action.title}>
					{action.icon}
				</a>
			</Button>
		) : (
			<Button
				size="icon"
				variant="ghost"
				onClick={action.onClick}
				title={action.title}
				aria-label={action.title}
				aria-pressed={action.pressed}
				key={action.key}
			>
				{action.icon}
			</Button>
		)
	)
    return menuButtons
}
