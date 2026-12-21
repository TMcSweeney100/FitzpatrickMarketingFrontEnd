export const site = {
  name: "Fitzpatrick Marketing",
  url: "https://fitzpatrickmarketing.org",
  email: "fitzpatrick_marketing@outlook.com",
  phone: { display: "083 203 8680", href: "tel:+353832038680" },
  whatsapp: "https://wa.me/353832038680",
  enquiry: "/contact#enquiry",
  area: "Limerick, Ireland",
  nav: [
    { href: "/get-online", label: "Get online" },
    { href: "/marketing", label: "Marketing" },
    { href: "/work", label: "Our work" },
    { href: "/about", label: "About" },
  ],
  social: [
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61583426980077" },
    { label: "Instagram", href: "https://www.instagram.com/fitzpatrickmarketing/" },
    { label: "TikTok", href: "https://www.tiktok.com/@fitzpatrickmarketing" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/fitzpatrick-marketing" },
  ],
} as const;
