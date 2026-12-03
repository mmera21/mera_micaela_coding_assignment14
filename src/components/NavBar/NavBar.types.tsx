export interface NavItem {
  label: string;
  to: string;
}

export interface NavBarProps {
  brand: string;
  links: NavItem[];
  backgroundColor?: string;
}
