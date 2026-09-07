import Carousel from "../common/Carousel.jsx";
import promoAirtime from "../../assets/carousel/promo-airtime.svg";
import promoData from "../../assets/carousel/promo-data.svg";
import promoReferral from "../../assets/carousel/promo-referral.svg";
import promoSecurity from "../../assets/carousel/promo-security.svg";

/**
 * Promo slide data for the homepage hero carousel.
 *
 * To add, remove, or swap a promo: drop a new image into
 * `src/assets/carousel/`, import it above, and add/edit an entry here.
 * The Carousel component itself needs no changes.
 */
const heroSlides = [
  {
    id: "airtime",
    image: promoAirtime,
    alt: "Instant airtime top-up promotion",
    title: "Instant Airtime Top-Up",
    description: "MTN, Airtel, Glo & 9mobile — delivered in seconds.",
    ctaLabel: "Recharge now",
    ctaHref: "/register",
  },
  {
    id: "data",
    image: promoData,
    alt: "Affordable data bundles promotion",
    title: "Cheap Data, Every Network",
    description: "Daily, weekly and monthly bundles at the best rates.",
    ctaLabel: "Browse plans",
    ctaHref: "/register",
  },
  {
    id: "referral",
    image: promoReferral,
    alt: "Referral bonus promotion",
    title: "Refer Friends, Earn Rewards",
    description: "Get wallet credit every time a friend joins Mopay.",
    ctaLabel: "Invite now",
    ctaHref: "/register",
  },
  {
    id: "security",
    image: promoSecurity,
    alt: "Account security promotion",
    title: "Your Money, Fully Protected",
    description: "Bank-grade encryption — no card details ever stored.",
    ctaLabel: "Learn more",
    ctaHref: "#security",
  },
];

export default function HeroCarousel() {
  return (
    <Carousel
      slides={heroSlides}
      interval={5000}
      aspectClassName="aspect-[4/3] sm:aspect-[16/7] md:aspect-[21/9]"
      className="mt-14 md:mt-20"
    />
  );
}
