"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Heart, Sparkles, Tag, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="mediumSizeLargeTitles"
        background="circleGradient"
        cardStyle="inset"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Shop",
          id: "#shop",
        },
        {
          name: "Reviews",
          id: "#testimonials",
        },
        {
          name: "FAQs",
          id: "#faqs",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="VibeWear"
    />
  </div>

  <div id="home" data-section="home">
      <HeroLogo
      logoText="VibeWear"
      description="Express Your Vibe. Dress Your Truth. Discover the latest Gen-Z fashion that speaks to you."
      buttons={[
        {
          text: "Shop New Arrivals",
          href: "#shop",
        },
        {
          text: "Discover Our Story",
          href: "#about",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/portrait-beautiful-model-sexy-female-dressed-summer-hipster-checkered-shirt-jeans-trendy-woman-posing-near-wall-street_158538-17215.jpg"
      imageAlt="Gen-Z model wearing trendy VibeWear clothing"
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Crafting Styles, ",
        },
        {
          type: "text",
          content: "Building Community",
        },
      ]}
      buttons={[
        {
          text: "Our Mission",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="scale-rotate"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          icon: Sparkles,
          title: "Authentic Expression",
          description: "Find pieces that truly reflect your unique personality and vibe. Stand out, be you.",
        },
        {
          icon: Heart,
          title: "Sustainable Style",
          description: "Look good, feel good. Our ethical production means fashion that cares for the planet.",
        },
        {
          icon: Users,
          title: "Community Driven",
          description: "Join our global community of trendsetters. Connect, share, and inspire each other's style.",
        },
        {
          icon: Tag,
          title: "Always Trending",
          description: "Stay ahead of the curve with fresh drops and curated collections that define the moment.",
        },
      ]}
      title="Why VibeWear?"
      description="We're not just selling clothes; we're fostering a movement. Discover what makes VibeWear unique."
    />
  </div>

  <div id="shop" data-section="shop">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "CloudNine Hoodie",
          price: "$65.00",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-with-skateboard_23-2149053565.jpg",
          imageAlt: "Model wearing CloudNine Hoodie",
        },
        {
          id: "p2",
          name: "Rebel Denim Jeans",
          price: "$78.00",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-with-afro-dreadlocks-walking_23-2149462082.jpg",
          imageAlt: "Model wearing Rebel Denim Jeans",
        },
        {
          id: "p3",
          name: "Vibe Check Jacket",
          price: "$90.00",
          imageSrc: "http://img.b2bpic.net/free-photo/blonde-girl-with-long-coat-flowered-room_1237851-3.jpg",
          imageAlt: "Model wearing Vibe Check Jacket",
        },
        {
          id: "p4",
          name: "Electric Dreams Dress",
          price: "$55.00",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-posing-stylish-summer-fashion-bag-colorful-mood_285396-524.jpg",
          imageAlt: "Model wearing Electric Dreams Dress",
        },
        {
          id: "p5",
          name: "Bold Statement Tee",
          price: "$35.00",
          imageSrc: "http://img.b2bpic.net/free-photo/scared-women-with-speech-balloons_23-2147766805.jpg",
          imageAlt: "Model wearing Bold Statement Tee",
        },
        {
          id: "p6",
          name: "Chill Vibe Sweatshirt",
          price: "$50.00",
          imageSrc: "http://img.b2bpic.net/free-photo/young-male-performer-dancing-building-stairs_23-2149344057.jpg",
          imageAlt: "Model wearing Chill Vibe Sweatshirt",
        },
      ]}
      title="Shop Our Latest Drops"
      description="Fresh styles, just for you. Explore the newest additions to the VibeWear collection."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          title: "My New Go-To Brand!",
          quote: "VibeWear gets it! The clothes are super comfy and actually reflect my style. Finally, a brand that understands Gen-Z.",
          name: "Skylar J.",
          role: "Student & Content Creator",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-happy-long-haired-blonde-girl-sincere-smiling-touching-her-head_197531-4479.jpg",
          imageAlt: "Skylar J.",
        },
        {
          id: "t2",
          title: "Quality and Style Combined",
          quote: "Seriously impressed with the quality. These pieces aren't just trendy; they're built to last. My closet's getting a VibeWear takeover!",
          name: "Leo C.",
          role: "Gamer & Trendsetter",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-man-looking-camera_197531-33408.jpg",
          imageAlt: "Leo C.",
        },
        {
          id: "t3",
          title: "Express Yourself!",
          quote: "I love how VibeWear encourages me to be myself. Their unique designs let me express who I am without saying a word. 10/10 recommend!",
          name: "Zara M.",
          role: "Artist & Fashion Lover",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-smiling-happy-hipster-pretty-woman-checkered-shirt-posing-isolated-emotional_285396-15.jpg",
          imageAlt: "Zara M.",
        },
        {
          id: "t4",
          title: "Always Fresh Drops",
          quote: "Every time I check VibeWear, there's something new and exciting. Their drops are always on point, keeping my style game strong.",
          name: "Kai R.",
          role: "Music Producer",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-smiling-brunette-model-dressed-summer-hipster-jacket-jeans-clothes_158538-1628.jpg",
          imageAlt: "Kai R.",
        },
        {
          id: "t5",
          title: "Ethical Fashion, Finally",
          quote: "It's hard to find trendy clothes that are also sustainable. VibeWear nails it! I feel good knowing my fashion choices are responsible.",
          name: "Chloe S.",
          role: "Environmental Advocate",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-with-universe-projection-texture_23-2149581255.jpg",
          imageAlt: "Chloe S.",
        },
        {
          id: "t6",
          title: "My Friends and I are Obsessed!",
          quote: "VibeWear is our squad's favorite brand. We love matching pieces and creating our own unique looks. It's more than clothes, it's a lifestyle!",
          name: "The Vibe Crew",
          role: "Student Collective",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-two-friends-2000s-fashion-style-posing-together_23-2149442890.jpg",
          imageAlt: "The Vibe Crew",
        },
      ]}
      title="What Our Fam Says"
      description="Don't just take our word for it. Hear what real VibeWear customers are saying."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "TikTok Trends",
        "Vogue Teens",
        "Hypebeast Magazine",
        "Youth Culture Blog",
        "StyleStreet",
        "GenZ Fashion Daily",
        "Influencer's Choice",
        "Urban Chic Life",
        "Fashion Nova Next",
      ]}
      title="Seen On & Loved By"
      description="Our styles are making waves across the internet and beyond."
    />
  </div>

  <div id="faqs" data-section="faqs">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "faq1",
          title: "What's your sizing like?",
          content: "Our clothes are designed with a modern, inclusive fit. Check out our detailed size guide on each product page for measurements and recommendations. We believe in comfort and style for every body!",
        },
        {
          id: "faq2",
          title: "Do you offer international shipping?",
          content: "Yes, we ship globally! Shipping times and costs vary depending on your location. You can find more details and track your order in our shipping policy section.",
        },
        {
          id: "faq3",
          title: "What's your return policy?",
          content: "Not feeling the vibe? No worries! We offer hassle-free returns within 30 days of purchase for unworn items. Visit our returns page for full instructions.",
        },
        {
          id: "faq4",
          title: "How do I care for my VibeWear items?",
          content: "To keep your VibeWear looking fresh, we recommend checking the care label on each garment. Generally, machine wash cold with like colors and tumble dry low. Avoid harsh chemicals.",
        },
      ]}
      title="Got Qs? We've Got As!"
      description="Find quick answers to common questions about VibeWear."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      text="Wanna connect? Drop us a line, slide into our DMs, or just say hey! We're here for all your VibeWear questions and feedback."
      buttons={[
        {
          text: "Email Us",
          href: "mailto:hello@vibewear.com",
        },
        {
          text: "DM on Instagram",
          href: "https://instagram.com/vibewear",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="VibeWear"
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "New Arrivals",
              href: "#shop",
            },
            {
              label: "Tops",
              href: "#",
            },
            {
              label: "Bottoms",
              href: "#",
            },
            {
              label: "Outerwear",
              href: "#",
            },
          ],
        },
        {
          title: "About",
          items: [
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Sustainability",
              href: "#",
            },
            {
              label: "Community",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "FAQs",
              href: "#faqs",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "Shipping & Returns",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 VibeWear. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
