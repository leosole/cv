import { useState } from "react"
import type { Links } from "@/types/cv";
import { useMenuActions } from "@/hooks/use-menu";
import MenuIcon from "@/svgs/menu-icon";
import { IoClose } from "react-icons/io5";
import Chat from "./chat/chat";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { followGlass } from "@/components/liquid-glass/glass-layer";
import { useRef, useEffect } from "react";

interface FooterProps {
    links: Links,
    onSkillsHighlighted: (skills: string[]) => void,
}

export default function Footer({links, onSkillsHighlighted}: FooterProps) {
    const menuActions = useMenuActions(links)
    const [chatOpen, setChatOpen] = useState(true)
    const [menuOpen, setMenuOpen] = useState(false)
    const menuHostRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        if ((menuOpen || chatOpen) && menuHostRef.current) followGlass(menuHostRef.current, 0.4)
    }, [menuOpen, chatOpen])

    return (
        <div className="flex justify-end fixed right-0 bottom-0 z-100 p-6 flex-col gap-4 items-end">
            <div className="sm:hidden z-120">
                <GlassCard
                    ref={menuHostRef}
                    material="clear"
                    tint={menuOpen ? 0.7 : 0.5}
                    optics={menuOpen ? undefined : { tintColor: 'var(--chat-launcher)' }}
                    data-open={menuOpen}
                    className={`glass-menu-surface relative flex flex-col overflow-hidden transition-all duration-300 ease-out origin-bottom-right ${menuOpen ? '!w-54 !h-[18rem] !rounded-3xl !p-1.5' : '!h-14 !w-14 !rounded-[28px] cursor-pointer glass-floating-trigger'}`}
                    onClick={() => { if (!menuOpen) setMenuOpen(true); }}
                    aria-label="Open menu"
                >
                    <div className={`absolute inset-0 flex flex-col transition-opacity duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                        {menuActions.map((action) => (
                            <button
                                key={action.key}
                                aria-label={action.title}
                                aria-pressed={action.pressed}
                                onClick={() => {
                                    if (action.href) window.location.href = action.href
                                    else action.onClick?.()
                                }}
                                className="relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none hover:bg-current/10"
                            >
                                <span className="size-4">{action.icon}</span>
                                <span>{action.title}</span>
                            </button>
                        ))}
                        <div className="mx-3.5 my-1 h-px shrink-0 bg-current/15" />
                        <button
                            onClick={() => setMenuOpen(false)}
                            className="relative flex h-10 cursor-pointer items-center gap-2.5 rounded-2xl px-3.5 font-medium whitespace-nowrap outline-none select-none hover:bg-current/10"
                        >
                            <IoClose className="opacity-0 size-4" />
                            <span>Close menu</span>
                        </button>
                    </div>
                    <span className={`pointer-events-none absolute z-20 inline-flex items-center justify-center transition-all duration-300 ease-out [&_svg]:!size-6 ${menuOpen ? 'bottom-[9px] left-3.5 text-neutral-900 dark:text-white' : 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white'}`}>
                        <MenuIcon state={menuOpen} />
                    </span>
                </GlassCard>
            </div>
            <Chat onSkillsHighlighted={onSkillsHighlighted} onOpenChange={setChatOpen} />
        </div>
    )
}