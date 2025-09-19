import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

interface NavLink {
  label: string;
  href: string;
}

interface NavbarProps {
  logoText: string;
  links: NavLink[];
}

const Navbar = ({ logoText, links }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <header className="py-4 px-10 shadow-md">
      <div className="container mx-auto flex justify-between items-center max-w-6xl">
        <a
          href="/"
          className="text-2xl font-bold text-gray-800 hover:text-primary transition-colors"
        >
          {logoText}
        </a>
        <nav className="hidden md:block">
          <NavigationMenu>
            <NavigationMenuList className="flex space-x-4">
              {links.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <NavigationMenuLink
                    href={link.href}
                    className="px-3 py-2 text-md font-medium hover:text-primary transition-colors rounded-md"
                  >
                    {link.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </nav>
        <div className="md:hidden">
          <button
            className="w-6 h-6 hover:text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="text-primary" /> : <Menu />}
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden mt-4 flex justify-center">
          <NavigationMenu>
            <NavigationMenuList className="flex flex-col space-y-2">
              {links.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <NavigationMenuLink
                    href={link.href}
                    className="px-3 py-2 text-md font-medium hover:text-primary transition-colors rounded-md"
                  >
                    {link.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
      )}
    </header>
  );
};

export default Navbar;
