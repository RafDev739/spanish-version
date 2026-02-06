export interface NavItem {
  labelKey: string;
  href: string;
  submenu?: NavItem[];
}

export const mainNavigation: NavItem[] = [
  {
    labelKey: 'navigation.services',
    href: '/services',
    submenu: [
      {
        labelKey: 'navigation.submenu.photoScanning',
        href: '/services/scan-photos',
      },
      {
        labelKey: 'navigation.submenu.photoOrganization',
        href: '/services/organize',
      },
      {
        labelKey: 'navigation.submenu.bringMemoriesToLife',
        href: '/services/bring-to-life',
      },
      {
        labelKey: 'navigation.submenu.allAboutPhotos',
        href: '/services/all-about-photos',
      },
      {
        labelKey: 'navigation.submenu.viewAllServices',
        href: '/services/all',
      },
    ],
  },
  {
    labelKey: 'navigation.photoGalleries',
    href: '/galleries',
    submenu: [
      {
        labelKey: 'navigation.submenu.restorations',
        href: '/galleries/restorations',
      },
      {
        labelKey: 'navigation.submenu.alterations',
        href: '/galleries/alterations',
      },
      {
        labelKey: 'navigation.submenu.organization',
        href: '/galleries/organization',
      },
      {
        labelKey: 'navigation.submenu.expressYourFeelings',
        href: '/galleries/express-feelings',
      },
      {
        labelKey: 'navigation.submenu.photoAlbums',
        href: '/galleries/albums',
      },
      {
        labelKey: 'navigation.submenu.viewAll',
        href: '/galleries',
      },
    ],
  },
  {
    labelKey: 'navigation.process',
    href: '/process',
    submenu: [
      {
        labelKey: 'navigation.submenu.howItWorks',
        href: '/process#how-it-works',
      },
      {
        labelKey: 'navigation.submenu.workshops',
        href: '/training',
      },
      {
        labelKey: 'navigation.submenu.resources',
        href: '/resources',
      },
    ],
  },
  {
    labelKey: 'navigation.reviews',
    href: '/testimonials',
  },
  {
    labelKey: 'navigation.contact',
    href: '/contact',
  },
];

export const footerNavigation = {
  services: [
    { labelKey: 'navigation.submenu.photoScanning', href: '/services/scan-photos' },
    { labelKey: 'navigation.submenu.photoOrganization', href: '/services/organize' },
    { labelKey: 'navigation.submenu.bringMemoriesToLife', href: '/services/bring-to-life' },
    { labelKey: 'navigation.submenu.allAboutPhotos', href: '/services/all-about-photos' },
    { labelKey: 'navigation.submenu.viewAllServices', href: '/services/all' },
  ],
  quickLinks: [
    { labelKey: 'navigation.photoGalleries', href: '/galleries' },
    { labelKey: 'navigation.process', href: '/process' },
    { labelKey: 'navigation.reviews', href: '/testimonials' },
    { labelKey: 'navigation.aboutUs', href: '/about' },
    { labelKey: 'navigation.contact', href: '/contact' },
  ],
};
