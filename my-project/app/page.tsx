"use client";

import HeroSection from "@/components/sections/HeroSection";
import OffersBanner from "@/components/sections/OffersBanner";
import SmartMenu from "@/components/sections/SmartMenu";
import ChefSection from "@/components/sections/ChefSection";
import MealBuilder from "@/components/sections/MealBuilder";
import ComboSection from "@/components/sections/ComboSection";
import ReelsSection from "@/components/sections/ReelsSection";
import RandomizerSection from "@/components/sections/RandomizerSection";
import InstagramSection from "@/components/sections/InstagramSection";
import ReservationSection from "@/components/sections/ReservationSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import EventBookingSection from "@/components/sections/EventBookingSection";
import NewsletterSection from "@/components/sections/NewsletterSection";
import ContactFooter from "@/components/sections/ContactFooter";

export default function Home() {
  return (
    <>
      <HeroSection />
      <OffersBanner />
      <SmartMenu />
      <ChefSection />
      <ComboSection />
      <MealBuilder />
      <ReelsSection />
      <RandomizerSection />
      <InstagramSection />
      <ReservationSection />
      <TestimonialsSection />
      <FAQSection />
      <EventBookingSection />
      <NewsletterSection />
      <ContactFooter />
    </>
  );
}
