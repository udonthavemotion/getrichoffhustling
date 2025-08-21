// Brand Configuration Template
// Rich Off Hustling (ROH) - Premium Streetwear for the Relentless

export const brandConfig = {
  // Brand Identity
  brand: {
    name: "ROH",
    fullName: "RICH OFF HUSTLING",
    tagline: "THE HUSTLER'S UNIFORM",
    secondaryTagline: "Premium streetwear for grinders who turn ambition into reality. Not just fashion — proof of the hustle.",
    motto: "Success isn't given — it's earned.",
    vision: "ROH isn't just clothing. It's armor for the relentless. Every piece tells the story of late nights, early mornings, and the unshakeable belief that your grind will pay off. We're building more than a brand — we're building a movement of hustlers who refuse to settle for anything less than extraordinary.",
    quote: "The hustle doesn't sleep. Neither do we.",
    founder: "ROH Collective",
    location: "Born from the Streets, Built for Success"
  },

  // Website Configuration
  site: {
    title: "ROH - Rich Off Hustling | The Hustler's Uniform | Premium Streetwear",
    description: "ROH (Rich Off Hustling): Premium streetwear that embodies the spirit of relentless hustle, determination, and triumph. Elevate your grind with clothing designed for those who turn ambition into empire.",
    keywords: "streetwear, ROH, Rich Off Hustling, premium fashion, hustle wear, motivational clothing, success mindset, entrepreneur fashion, grind culture, ambition wear, luxury streetwear, hustler uniform",
    url: "https://richoffhustling.com",
    image: "/images/roh-hero-main.jpg",
    logo: "/images/roh-logo.png",
    favicon: "/favicon.svg"
  },

  // Social Media
  social: {
    instagram: "https://www.instagram.com/richoffhustlinfitz2023/",
    twitter: "@richoffhustling",
    instagramHandle: "@richoffhustlinfitz2023",
    followText: "Come get rich with us"
  },

  // Password Gate
  access: {
    password: "hustle2025",
    sessionHours: 24,
    emailSignupText: "Get exclusive access to ROH drops. For hustlers only.",
    passwordPlaceholder: "Enter the hustle code",
    emailPlaceholder: "Your email"
  },

  // Products Configuration
  products: {
    collectionName: "THE GRIND COLLECTION",
    currency: "$",
    limitedText: "LIMITED DROP",
    batchText: "HUSTLER SERIES: GONE WHEN IT'S GONE"
  },

  // Cart Messages
  cart: {
    addedMessage: "Added to your arsenal. Keep building, hustler.",
    emptyMessage: "Your cart is empty. Time to invest in your success — ROH got you.",
    emptyIcon: "💼"
  },

  // Email Marketing
  email: {
    footerSignupText: "Come get rich with us. Get exclusive access to new drops and hustler inspiration.",
    signupButtonText: "COME GET RICH WITH US",
    thankYouMessage: "Welcome to the movement! You'll be first to access new ROH drops.",
    exclusiveListMessage: "You're in! Welcome to the ROH collective. Check your email for exclusive updates."
  },

  // Footer
  footer: {
    copyright: "© 2025 Rich Off Hustling (ROH). All rights reserved. Born from the grind. Built for success. Worn by hustlers."
  },

  // Theme Colors (CSS Custom Properties)
  theme: {
    primaryBlack: "#000000",
    primaryWhite: "#ffffff",
    accentGold: "#DC143C",
    accentRed: "#B22222",
    accentLight: "#f5f5f5",
    accentDark: "#1a1a1a",
    textGray: "#cccccc",
    borderGray: "#333333"
  },

  // Animation Settings
  animations: {
    enableGradientBackground: true,
    enablePulseEffects: true,
    enableLevitation: true,
    enableAnimatedPeriod: true
  }
};

// Product Data Template - Real ROH Product Photos
export const productTemplate = [
  {
    id: 1,
    name: 'ROH Signature Track Suit — GRIND Collection',
    price: 185,
    frontImg: '/images/richoffhustlinfitz2023_1755477236_3701533804817435712_59061657775.jpg',
    backImg: '/images/richoffhustlinfitz2023_1755477236_3701533804834134534_59061657775.jpg',
    desc: 'For those built different. Crafted with precision, the ROH Grind Track Suit blends comfort and status. Premium fleece material, embroidered RICH OFF HUSTLIN logos, and a tailored athletic fit — made for movement and mindset. Available in Black, Grey, and White.',
    sizes: ['S', 'M', 'L', 'XL'],
    colorways: [
      {
        color: 'Black',
        frontImg: '/images/richoffhustlinfitz2023_1755477236_3701533804817435712_59061657775.jpg',
        backImg: '/images/richoffhustlinfitz2023_1755477236_3701533804834134534_59061657775.jpg'
      },
      {
        color: 'Grey',
        frontImg: '/images/richoffhustlinfitz2023_1755477236_3701533804834191668_59061657775.jpg',
        backImg: '/images/richoffhustlinfitz2023_1755477236_3701533804834288595_59061657775.jpg'
      },
      {
        color: 'White',
        frontImg: '/images/richoffhustlinfitz2023_1755477236_3701533804960027568_59061657775.jpg',
        backImg: '/images/richoffhustlinfitz2023_1755477236_3701533804993678679_59061657775.jpg'
      }
    ]
  },
  {
    id: 2,
    name: 'ROH Foundation Tees — RICH OFF HUSTLIN',
    price: 65,
    frontImg: '/images/SIG SHIRT.jpg',
    backImg: '/images/richoffhustlin_transparent.png',
    desc: 'Your uniform for the grind. These heavyweight cotton tees feature our bold RICH OFF HUSTLIN print across vibrant colorways. Designed for daily wear and all-season hustle. Available in Black, Red, Pink, Blue, White, and more.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colorways: [
      {
        color: 'Black',
        frontImg: '/images/SIG SHIRT.jpg',
        backImg: '/images/richoffhustlin_transparent.png'
      },
      {
        color: 'Red',
        frontImg: '/images/SIG SHIRT.jpg',
        backImg: '/images/richoffhustlin_transparent.png'
      },
      {
        color: 'Pink',
        frontImg: '/images/SIG SHIRT.jpg',
        backImg: '/images/richoffhustlin_transparent.png'
      },
      {
        color: 'Blue',
        frontImg: '/images/SIG SHIRT.jpg',
        backImg: '/images/richoffhustlin_transparent.png'
      },
      {
        color: 'White',
        frontImg: '/images/SIG SHIRT.jpg',
        backImg: '/images/richoffhustlin_transparent.png'
      }
    ]
  }
];

// Hero Images Template
export const heroTemplate = {
  centerpiece: {
    src: '/images/richoffhustlin_transparent.png?v=' + Date.now(),
    alt: 'ROH Collection - The Hustler\'s Uniform'
  }
};
