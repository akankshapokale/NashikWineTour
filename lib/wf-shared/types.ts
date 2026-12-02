export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  href: string;
  icon: string;
}

export interface ContactInfo {
  location: string;
  phone: string[];
  email: string;
  emails?: string[];
  contactPerson?: string;
  hours?: string;
}
