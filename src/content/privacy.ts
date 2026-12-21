import { finn } from "./finn";

export const privacy = {
  title: "Privacy",
  sections: [
    {
      title: "What we collect",
      text: "When you send us a message through this site, we get the name, business name, phone number, email address and message you type in. We use them to reply to you and nothing else.",
    },
    {
      title: "Who handles it",
      text: "Resend delivers the message to our email. Cloudflare Turnstile checks that you’re a person, and Vercel hosts the site. We don’t sell or share your details.",
    },
    { title: "How long we keep it", text: finn.enquiryKeep },
    {
      title: "Your rights",
      text: "You can ask to see, correct or delete what we hold about you. Email us and we’ll do it. You can also complain to the Data Protection Commission.",
    },
  ],
};
