import { Home, Pizza, Utensils } from 'lucide-react'

import { Separator } from './ui/separator'

import { NavLink } from './nav-link'
import { AccountMenu } from './account-menu'

import { ThemeToggle } from './theme/theme-toggle'

export function Header() {
  return (
    <div className="border-b">
      <div className="flex h-16 items-center gap-6 px-6">
        <Pizza className="size-6" />

        <Separator orientation="vertical" className="h-6" />

        <nav className="flex items-center space-x-4 lg:space-x-6">
          <NavLink to="/">
            <Home className="size-4" />
            Início
          </NavLink>

          <NavLink to="/orders">
            <Utensils className="size-4" />
            Pedidos
          </NavLink>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <ThemeToggle />

          <AccountMenu />
        </div>
      </div>
    </div>
  )
}
