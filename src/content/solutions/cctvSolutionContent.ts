import { recentSecurityCameraInstallationsContent } from "@/content/recent-installations/security-cameras";
import type { SolutionPageTemplateProps } from "@/components/solutions/types";

export const cctvSolutionContent: SolutionPageTemplateProps = {
  recentWork: {
    eyebrow: "Recent security camera installations",
    title: "See our recent security camera installations across Perth",
    href: "/recent-installations/security-cameras",
    installations: recentSecurityCameraInstallationsContent.completedJobs.slice(
      0,
      3,
    ),
  },
  specialOffer: {
    title:
      "Western Australian Seniors Card members can now claimOn up to $400 per household on a new CCTV system",
    price: "",
  },
  headline:
    "Security Cameras Installed Properly. Explained Clearly. Supported Locally.",
  subHeadline:
    "Get the confidence of knowing your security system has been installed properly, with transparent pricing, honest advice and no hidden surprises along the way. From your first quote through to installation, phone setup and ongoing support, you'll know exactly what to expect at every stage.",
  bulletPoints: [
    "Clear quotes with no hidden fees or surprise charges",
    "Advice on camera placement for the best coverage around your property",
    "Full phone setup and step-by-step handover before we leave",
    "Easy access to live footage and recordings from your mobile phone",
    "Clean, professional installation with tidy workmanship throughout",
    "Ongoing local support if you need help after installation",
  ],
  heroEyebrow: "ATTENTION PERTH HOMEOWNERS",
  heroBackgroundImage: "/images/solutions/cctv/security-camera-hero.webp",
  heroDesktopImageClassName:
    "object-center lg:w-[130%] lg:max-w-none lg:object-[center_44%]",
  heroImageAlt:
    "Dahua security camera installed on an exterior brick wall with its warning light illuminated",
  // heroImage: "/images/solutions/cctv/blake_installation.jpg",
  // heroImageAlt: "Security camera installation by Blake Smart Solutions",

  heroSocialProof: {
    eyebrow: "Google review",
    ratingLabel: "Five star Google review",
    quote:
      "I wanted a camera system that I didn’t have to pay for subscription and Blake had come up with a commercial grade option for me.",
    author: "Juan B",
  },

  heroReviewStrip: {
    heading: "Trusted by Perth Homeowners and Businesses",
    reviewCount: 3,
  },

  primaryCta: {
    label: "Get a Security Camera Quote",
    action: "enquiry",
  },
  secondaryCta: {
    label: "Call 0477 948 079",
    action: "link",
    href: "tel:0477948079",
  },

  problemSolutionEyebrow: "",

  problemSolutionTitle:
    "Why many security camera systems leave people with false confidence",

  problemSolutionIntro:
    "A security camera system should help you feel safer, more aware and more confident about what's happening around your property. Unfortunately, many systems suffer from poor camera placement, blind spots, weak night footage or complicated setups that don't deliver when they're needed most.",

  problemSolutionCards: [
    {
      title: "The Wrong Cameras In The Wrong Places",
      problem:
        "Many security issues start before the first camera is installed. Generic packages and poor camera placement can leave blind spots, miss important activity and create a false sense of security. Every property is different, which is why coverage should be designed around the way the space is actually used.",
      solution:
        "We take the time to understand your property, identify the areas that matter most and recommend camera locations that provide practical coverage, not just cameras on walls.",
      image: "/images/solutions/cctv/poorly_placed_cctv.jpg",
      imageAlt: "Security camera placement and coverage planning",
    },

    {
      title: "Footage That Doesn't Help When It Matters Most",
      problem:
        "Most incidents happen after dark, yet many systems struggle in low light. Blurry footage, poor night performance and difficult-to-identify images can make it hard to understand what actually happened when you need answers.",
      solution:
        "We recommend cameras based on the environment, lighting conditions and what you're trying to achieve, helping you capture clearer footage and more useful evidence day and night.",
      image: "/images/solutions/cctv/poor-cctv.jpeg",
      imageAlt: "Poor CCTV footage at night",
    },

    {
      title: "Systems That Are Difficult To Use",
      problem:
        "A security system shouldn't require a manual every time you want to check footage. Many buyers worry about complicated apps, confusing settings and being left to figure everything out themselves. That's why proper setup, clear explanations and support after installation matter just as much as the cameras themselves.",
      solution:
        "We set everything up on your phone, explain it step by step and make sure you're comfortable using the system before we leave. If you need help later, we're only a phone call away.",
      image: "/images/solutions/cctv/home_job_cctv.jpeg",
      imageAlt: "Easy to use security camera system with mobile access",
    },
  ],

  approachSteps: [
    {
      title: "Review The Property And Coverage Goals",
      icon: "requirements",
    },
    {
      title: "Recommend Camera Locations And System Options",
      icon: "recommend",
    },
    {
      title: "Install Cameras, Recorder And Phone Access",
      icon: "install",
    },
    {
      title: "Walk You Through How to Use Your System",
      icon: "support",
    },
  ],

  faqsEyebrow: "FAQ",
  faqsTitle: "Security camera installation Perth FAQs",
  faqsIntro:
    "Common questions about CCTV design, camera placement and smart security features.",
  faqs: [
    {
      question: "Do I have to pay for a subscription?",
      answer:
        "Not necessarily. Many systems can record footage locally without ongoing monthly fees. We'll explain the available recording and remote access options so you can choose what suits your property and budget.",
    },
    {
      question: "Can I access the footage easily on my phone?",
      answer:
        "Yes. Remote viewing is a standard feature on most modern systems. We set everything up on your phone and make sure you can view live footage, recordings and alerts before the installation is complete.",
    },
    {
      question: "Will you show me how to use the app before you leave?",
      answer:
        "Absolutely. We don't just install the system and leave. We'll walk you through the app step by step, show you how to access footage and answer any questions so you're comfortable using it.",
    },

    {
      question: "What's included in the quote?",
      answer:
        "Most quotes include system design, equipment, installation, app setup, handover and ongoing support after installation. We'll explain exactly what's included and discuss any site-specific factors upfront, so you know what to expect before work starts.",
    },
    {
      question: "Where should the cameras go for the best coverage?",
      answer:
        "Camera placement is one of the most important parts of the design process. We assess entry points, access routes, lighting conditions and the areas you want to monitor before recommending camera locations.",
    },
    {
      question: "What support do I get after installation?",
      answer:
        "If you need help after installation, we're only a phone call away. Whether it's app assistance, system changes or general questions, we provide ongoing local support after the job is complete.",
    },
  ],

  finalCtaEyebrow: "Talk to Blake Smart Solutions",
  finalCtaTitle:
    "Need security cameras in Perth? Let’s design a system that actually protects the property",
  finalCtaIntro:
    "Whether you need a simple home camera setup, better coverage around a business, or a smarter CCTV system with active deterrence, Blake Smart Solutions can help you work out the right solution for the site.",
  finalCtaButton: {
    label: "Send an Enquiry",
    action: "enquiry",
  },
};

export const cctvSolutionTrustItems = [
  "WA Police Licensed & Insured",
  "Locally Owned & Operated",
  "5-Star Google Reviews",
  "Ongoing Local Support",
];

export const whyChooseUsSecurity = {
  whySection: {
    eyebrow: "WHY BLAKE SMART SOLUTIONS",
    image: {
      src: "/images/me_and_charlotte.png",
      alt: "Daniel from Blake Smart Solutions with Charlotte",
    },
    title: "Security systems installed with a practical, professional approach",
    paragraph:
      "Blake Smart Solutions is built on more than 20 years of experience working with communications and technology systems across military, industrial and commercial environments. In those industries, systems are expected to perform reliably, planning matters, and attention to detail is essential. That same approach is applied to every installation, delivering practical solutions that are designed to work reliably in the real world.",
    bullets: [
      "Clear recommendations based on your needs, not sales targets.",
      "Clean, professional installations with attention to detail.",
      "Reliable systems designed for long-term performance.",
      "Local Perth support before, during and after installation.",
      "Straightforward communication and honest advice.",
      "One trusted provider for security, connectivity and smart technology.",
    ],
    reviewsHeading: "Recent customer feedback",
    reviews: [
      {
        name: "Sue Haynes",
        text: "Daniel arrived on time and installed our replacement system without problems. Neat and tidy install. No hesitation to recommend Daniel for your Starlink installations.",
      },
      {
        name: "Alan Star",
        text: "Daniel did a great job installing my setup and helped me out to route another data cable while he was at it. Recommended, thank you.",
      },
      {
        name: "Paris Rose",
        text: "Great experience, he replied to my initial email very quickly. Friendly and prompt service.",
      },
      {
        name: "Mark Lumacang",
        text: "Good communication and clean work.",
      },
      {
        name: "Lesley Middleton",
        text: "Came over at the appointed time and fixed my security camera system efficiently. Really went above and beyond.",
      },
      {
        name: "Sid Chahal",
        text: "recently had Blake install my Starlink system at my property, and I couldn’t be happier with the service. From the first call to the final cleanup, Blake was professional, knowledgeable, and incredibly efficient.",
      },
    ],
  },
};
