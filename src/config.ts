/**
 * Change the academy's identity and contact details here.
 * The WhatsApp number must use international format with no +, spaces or leading zero.
 */
export const academy = {
  name: "Young Programmers Club",
  shortName: "YPC",
  tagline: "Think. Code. Build.",
  description:
    "We teach children and teenagers how to think logically, solve problems and build real things with programming.",
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || "2348107824884",
  email: "hello@youracademy.com",
  locationLabel: "Online · West Africa Time (WAT)",
  founderName: "Frank Adeleye",
  founderRole: "Founder & Lead Instructor",
  founderBio:
    "I believe children should learn more than how to use technology. They should learn how to understand it, question it and create with it. My teaching approach puts problem-solving first, then turns those ideas into code through practical, guided projects.",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${academy.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
