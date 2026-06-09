// Left-rail navigation items — Design Plan §4.
// `id` matches the corresponding section element id (scroll-spy target).
export interface NavItem {
  id: string;
  label: string;
}

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'heritage', label: 'Heritage' },
  { id: 'projects', label: 'Projects' },
  { id: 'tourist', label: 'Tourist Info' },
  { id: 'properties', label: 'Properties' },
  { id: 'contact', label: 'Contact' },
];
