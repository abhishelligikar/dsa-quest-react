import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

interface MenuItem {
  label: string
  icon: string
  href?: string
  children?: MenuItem[]
  onClick?: () => void
}

/**
 * Recursive menu item that renders itself and its children as a collapsible tree node.
 */
function MenuTreeNode({ item, depth = 0, activePath }: { item: MenuItem; depth?: number; activePath?: string }) {
  const [expanded, setExpanded] = useState(item.children ? false : false)
  const navigate = useNavigate()
  const location = useLocation()
  const hasChildren = item.children && item.children.length > 0
  const isActive = item.href ? location.pathname === item.href : false
  const hasActiveChild = item.children?.some((child) => location.pathname === child.href || location.pathname.startsWith(child.href + '/'))

  const handleClick = (e: React.MouseEvent) => {
    if (item.href) {
      navigate(item.href)
    }
    if (item.onClick) {
      item.onClick()
    }
    if (hasChildren) {
      e.stopPropagation()
      setExpanded((prev) => !prev)
    }
  }

  return (
    <li key={item.label} className="mb-0.5">
      {hasChildren ? (
        <div
          onClick={handleClick}
          className={`flex items-center gap-2 rounded-lg border-2 px-3 py-2 text-sm font-bold transition-all ${
            isActive || hasActiveChild
              ? 'border-grape-400 bg-grape-100 text-grape-700 shadow-[0_3px_0_#ece2ff]'
              : 'border-transparent bg-white/50 text-ink-soft hover:border-grape-200 hover:bg-grape-50 hover:text-ink'
          }`}
          role="button"
          aria-expanded={expanded}
          aria-label={item.label}
        >
          <span aria-hidden>{item.icon}</span>
          <span className="flex-1">{item.label}</span>
          <span className={`text-[10px] transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}>
            ▾
          </span>
        </div>
      ) : (
        <Link
          to={item.href!}
          onClick={handleClick}
          className={`flex items-center gap-2 rounded-lg border-2 px-3 py-2 text-sm font-bold transition-all ${
            isActive
              ? 'border-grape-400 bg-grape-100 text-grape-700 shadow-[0_3px_0_#ece2ff]'
              : 'border-transparent bg-white text-ink-soft hover:border-grape-200 hover:bg-grape-50 hover:text-ink'
          }`}
        >
          <span aria-hidden>{item.icon}</span>
          <span className="flex-1">{item.label}</span>
        </Link>
      )}

      {hasChildren && expanded && item.children && (
        <ul className="mt-1.5 pl-4 space-y-1 border-l-2 border-grape-200/50">
          {item.children.map((child) => (
            <MenuTreeNode key={child.label} item={child} depth={depth + 1} activePath={activePath} />
          ))}
        </ul>
      )}
    </li>
  )
}

interface MenuProps {
  className?: string
}

/**
 * Main application menu with hierarchical tree structure.
 * Organizes all features into categories with sub-items.
 */
export default function Menu({ className = '' }: MenuProps) {
  const menuItems: MenuItem[] = [
    {
      label: 'Learn',
      icon: '📚',
      children: [
        { label: 'Quests Map', icon: '🗺', href: '/' },
        { label: 'Lessons', icon: '📖', href: '/' },
        { label: 'Code Trace', icon: '🐛', href: '/trace' },
        { label: 'Flashcards', icon: '🃏', href: '/flashcards' },
        { label: 'Daily Byte', icon: '☀️', href: '/daily-byte' },
      ],
    },
    {
      label: 'Patterns',
      icon: '🧩',
      children: [
        { label: 'Pattern Library', icon: '📖', href: '/patterns' },
        { label: 'Pattern Comparison', icon: '⚖️', href: '/pattern-comparison' },
        { label: 'Pattern Dependency Map', icon: '🗺️', href: '/pattern-dependency-map' },
        { label: 'Pattern Boilerplate', icon: '📋', href: '/pattern-boilerplate' },
      ],
    },
    {
      label: 'Practice',
      icon: '🎯',
      children: [
        { label: "Striver's 180", icon: '🎯', href: '/striver' },
        { label: 'NeetCode 250', icon: '🔵', href: '/neetcode' },
        { label: 'Bug Hunter', icon: '🐛', href: '/bug-hunter' },
        { label: 'Race Mode', icon: '⏱', href: '/race' },
      ],
    },
    {
      label: 'Progress',
      icon: '📊',
      children: [
        { label: 'Progress Grid', icon: '📈', href: '/progress' },
        { label: 'Learning Library', icon: '📖', href: '/learning' },
      ],
    },
    {
      label: 'More',
      icon: '⚙️',
      children: [
        { label: 'Reset Progress', icon: '🔄', href: '#', onClick: () => {} },
        { label: 'Theme', icon: '🌓', href: '#', onClick: () => {} },
        { label: 'Sound', icon: '🔊', href: '#', onClick: () => {} },
      ],
    },
  ]

  return (
    <nav className={`${className} w-full`} aria-label="Main navigation">
      <ul className="space-y-1">
        {menuItems.map((item) => (
          <MenuTreeNode key={item.label} item={item} depth={0} />
        ))}
      </ul>
    </nav>
  )
}
