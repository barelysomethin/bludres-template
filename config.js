/**
 * LUXE BARBERSHOP & SALON - TEMPLATE CONFIGURATION
 * 
 * This file controls all text, colors, active theme, links, and section visibility.
 * Edit this file to customize your website. No HTML/CSS knowledge required!
 */

const salonConfig = {
  // ==========================================
  // THEME & COLOR SETTINGS
  // ==========================================
  // Choose your theme: 'espresso' (Warm Dark), 'sage' (Organic Light), or 'charcoal' (Sleek Dark)
  // Or define 'custom' to use the colors specified in the customTheme block below.
  activeTheme: 'espresso',

  // Pre-configured Theme Color Palettes
  themes: {
    espresso: {
      bgPrimary: '#1e1513',      // Deep Espresso Dark Background
      bgSecondary: '#2b201c',    // Warm Cocoa Card/Section Background
      textPrimary: '#fefcfa',    // Soft Cream Heading Text
      textMuted: '#beaa9e',      // Muted Sand Body Text
      accent: '#c8a27b',         // Rich Amber Accent (buttons, active states)
      accentHover: '#b58e67',    // Slightly darker amber for hover
      borderColor: 'rgba(190, 170, 158, 0.15)',
      fontHeading: "'Cinzel', serif",
      fontBody: "'Montserrat', sans-serif"
    },
    sage: {
      bgPrimary: '#f7f9f6',      // Premium Soft Off-White (Aesop inspired)
      bgSecondary: '#ffffff',    // Crisp Layered White Cards
      textPrimary: '#1a2b22',    // Deep Forest Charcoal Heading
      textMuted: '#57675f',      // Slate Green Body Text
      accent: '#82937e',         // Soft Muted Sage Green Accent
      accentHover: '#6a7b66',    // Darker Muted Green for hover
      borderColor: 'rgba(130, 147, 126, 0.15)',
      fontHeading: "'Cinzel', serif",
      fontBody: "'Montserrat', sans-serif"
    },
    charcoal: {
      bgPrimary: '#121212',      // True Matte Dark Background
      bgSecondary: '#1d1d1f',    // Obsidian Card Background
      textPrimary: '#ffffff',    // Crisp White Heading Text
      textMuted: '#8e8e93',      // Slate Gray Body Text
      accent: '#d2d2d7',         // Clean Silver Accent
      accentHover: '#a1a1a6',    // Darker Silver for hover
      borderColor: 'rgba(255, 255, 255, 0.1)',
      fontHeading: "'Cinzel', serif",
      fontBody: "'Montserrat', sans-serif"
    },
    custom: {
      bgPrimary: '#1e1513',
      bgSecondary: '#2b201c',
      textPrimary: '#fefcfa',
      textMuted: '#beaa9e',
      accent: '#c8a27b',
      accentHover: '#b58e67',
      borderColor: 'rgba(190, 170, 158, 0.15)',
      fontHeading: "'Cinzel', serif",
      fontBody: "'Montserrat', sans-serif"
    }
  },

  // ==========================================
  // GENERAL & BRAND SETTINGS
  // ==========================================
  general: {
    businessName: 'LUXE BARBER STUDIO',
    logoText: 'LUXE',
    ctaLink: '#booking-section',  // Link for the main Book Appointment action
    // Add your social media links here. They will automatically render in the footer.
    socialLinks: {
      instagram: 'https://instagram.com/luxebarberstudio',
      facebook: 'https://facebook.com/luxebarberstudio',
      twitter: 'https://twitter.com/luxebarberstudio'
    }
  },

  // ==========================================
  // HERO SECTION
  // ==========================================
  hero: {
    title: 'Grooming For The Modern Gentleman',
    subtitle: 'A premium grooming experience combining traditional barbering heritage with contemporary styling.',
    ctaText: 'Book Appointment',
    bgImage: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1950&q=80'
  },

  // ==========================================
  // SERVICES SECTION
  // ==========================================
  // Add as many services as you want. Categories help organize the items.
  services: {
    title: 'Services & Pricing',
    subtitle: 'Our signature treatments crafted for excellence',
    categories: ['All', 'Haircuts', 'Shaves & Beard', 'Combos'],
    items: [
      {
        name: 'Classic Precision Cut',
        category: 'Haircuts',
        description: 'Tailored scissor and clipper cut, hot towel rinse, style and texturizing advice.',
        price: '$45'
      },
      {
        name: 'Signature Hot Towel Shave',
        category: 'Shaves & Beard',
        description: 'Traditional straight razor shave, pre-shave oil, two hot towels, and post-shave balm.',
        price: '$40'
      },
      {
        name: 'Beard Trim & Razor Lineup',
        category: 'Shaves & Beard',
        description: 'Beard sculpting, clean neckline detailing with straight razor, and beard conditioning oil.',
        price: '$30'
      },
      {
        name: 'The Luxe Experience (Combo)',
        category: 'Combos',
        description: 'Classic Precision Cut + Signature Hot Towel Shave. Includes deep scalp massage and facial massage.',
        price: '$80'
      },
      {
        name: 'Buzz Cut & Cleanse',
        category: 'Haircuts',
        description: 'One length all over clipper cut, refreshing scalp wash, and standard hot towel.',
        price: '$25'
      },
      {
        name: 'Kids Grooming (Under 12)',
        category: 'Haircuts',
        description: 'Clean modern styling for the younger gentlemen, followed by a sweet treat.',
        price: '$30'
      }
    ]
  },

  // ==========================================
  // ABOUT SECTION
  // ==========================================
  about: {
    title: 'Crafting Style Since 2018',
    text1: 'Founded on the belief that grooming is an art form, Luxe Barber Studio combines the time-honored traditions of the barber shop with modern techniques to deliver custom styling for every client.',
    text2: 'Our space is designed as a sanctuary where you can sit back, relax, and enjoy a premium espresso or whiskey while our master barbers focus on the small details that make a massive difference.',
    image: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1000&q=80'
  },

  // ==========================================
  // GALLERY SECTION
  // ==========================================
  // Provide 6 URLs to photos showcasing your work.
  gallery: {
    title: 'In The Shop',
    subtitle: 'Recent cuts and styling from our team',
    images: [
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1512864084360-7c0c4d0a0845?auto=format&fit=crop&w=600&q=80'
    ]
  },

  // ==========================================
  // TESTIMONIALS SECTION
  // ==========================================
  // Provide exactly 3 reviews for the layout slider.
  testimonials: {
    title: 'What Clients Say',
    subtitle: 'Word of mouth from our regular guests',
    reviews: [
      {
        name: 'James Harrington',
        role: 'Loyal Client',
        quote: 'Finding a barber who truly understands texture is rare. Luxe Barber Studio delivers a flawless haircut every single visit. The espresso is just a bonus.',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        name: 'Marcus Vance',
        role: 'Regular Guest',
        quote: 'The straight razor hot towel shave here is pure relaxation. It feels less like a simple haircut and more like a therapeutic experience.',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80'
      },
      {
        name: 'Tyler Reed',
        role: 'Monthly Member',
        quote: 'Highly professional team, incredible design, and a relaxing vibe. Their beard trim and line-up are second to none in the city.',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
      }
    ]
  },

  // ==========================================
  // CONTACT & BOOKING SECTION
  // ==========================================
  contact: {
    title: 'Visit The Studio',
    subtitle: 'Book your chair or drop by today',
    address: '128 Espresso Way, Suite B, New York, NY 10001',
    phone: '(212) 555-0199',
    email: 'appointments@luxebarberstudio.com',
    hours: [
      { days: 'Monday – Friday', hours: '9:00 AM – 8:00 PM' },
      { days: 'Saturday', hours: '9:00 AM – 6:00 PM' },
      { days: 'Sunday', hours: '10:00 AM – 4:00 PM' }
    ],
    // ==========================================================
    // INDUSTRY STANDARD FORM RECEIVER (EMAIL DELIVERY)
    // ==========================================================
    // To receive bookings via email, register a free form handler (e.g. at https://formspree.io/ or https://web3forms.com/)
    // and paste your unique form action URL here. 
    // Example: 'https://formspree.io/f/xbjwpore'
    // If left empty, the booking form will run in offline simulation mode.
    formActionUrl: ''
  },

  // ==========================================
  // VISIBILITY & STRUCTURE CONTROLS
  // ==========================================
  // Toggle sections ON (true) or OFF (false) to fit different customer needs
  visibility: {
    hero: true,
    services: true,
    about: true,
    gallery: true,
    testimonials: true,
    contact: true
  }
};

// Export the config if using modular JS, otherwise it's loaded as a global script.
if (typeof module !== 'undefined' && module.exports) {
  module.exports = salonConfig;
}
