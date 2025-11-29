# Data Templates

Reference templates for JSON data structures used in service website generation.

## locations.json

```json
{
  "serviceArea": "Port Orange, Florida",
  "radius": "15 miles",
  "totalLocations": 48,
  "cities": [
    {
      "name": "Port Orange",
      "type": "city",
      "slug": "port-orange",
      "coordinates": {
        "lat": 29.1383,
        "lng": -81.0006
      },
      "distance": 0,
      "population": 63000,
      "isPrimary": true
    },
    {
      "name": "Daytona Beach",
      "type": "city",
      "slug": "daytona-beach",
      "coordinates": {
        "lat": 29.2108,
        "lng": -81.0228
      },
      "distance": 5.2,
      "population": 72000,
      "isPrimary": false
    }
  ],
  "neighborhoods": [
    {
      "name": "Spruce Creek Fly-In",
      "type": "neighborhood",
      "slug": "spruce-creek-fly-in",
      "parentCity": "Port Orange",
      "coordinates": {
        "lat": 29.0789,
        "lng": -81.0472
      },
      "distance": 4.5,
      "description": "Upscale fly-in community"
    }
  ]
}
```

## service-schema-template.json

```json
{
  "niche": "Pressure Washing",
  "businessType": "service",
  "totalServices": 15,
  "services": {
    "residential": [
      {
        "name": "House Washing",
        "slug": "house-washing",
        "shortDescription": "Professional exterior house cleaning",
        "category": "residential",
        "averagePrice": "$200-$500",
        "duration": "2-4 hours",
        "keywords": ["house washing", "exterior cleaning", "siding cleaning"]
      }
    ],
    "commercial": [
      {
        "name": "Commercial Building Washing",
        "slug": "commercial-building-washing",
        "shortDescription": "Professional commercial property cleaning",
        "category": "commercial",
        "averagePrice": "$500-$2000",
        "duration": "4-8 hours",
        "keywords": ["commercial pressure washing", "building cleaning"]
      }
    ],
    "specialty": [
      {
        "name": "Graffiti Removal",
        "slug": "graffiti-removal",
        "shortDescription": "Professional graffiti removal services",
        "category": "specialty",
        "averagePrice": "$150-$400",
        "duration": "1-3 hours",
        "keywords": ["graffiti removal", "vandalism cleanup"]
      }
    ]
  },
  "pageSchema": {
    "required": [
      "id", "service", "serviceSlug", "location", "locationSlug",
      "pageTitle", "metaDescription", "heroHeadline", "description",
      "benefits", "process", "faq", "images"
    ],
    "optional": [
      "pricingInfo", "qualifications", "guarantees", "testimonials"
    ]
  }
}
```

## Service+Location Page JSON (pages/*.json)

```json
{
  "id": "house-washing-port-orange",
  "service": "House Washing",
  "serviceSlug": "house-washing",
  "location": "Port Orange",
  "locationSlug": "port-orange",
  "pageTitle": "House Washing Port Orange FL | Professional Exterior Cleaning",
  "metaDescription": "Expert house washing services in Port Orange, FL. Safe soft washing for vinyl, stucco, brick. Licensed & insured. Free estimates. Call (386) 555-0123!",
  "heroHeadline": "Professional House Washing in Port Orange",
  "heroSubheadline": "Restore Your Home's Curb Appeal with Expert Exterior Cleaning",
  "description": "Our professional house washing service in Port Orange uses advanced soft washing techniques to safely clean your home's exterior...",
  "benefits": [
    {
      "title": "Increases Curb Appeal",
      "description": "Removes years of dirt, mold, and mildew buildup",
      "icon": "sparkles"
    },
    {
      "title": "Protects Your Investment",
      "description": "Prevents damage from algae and organic growth",
      "icon": "shield"
    }
  ],
  "process": [
    {
      "step": 1,
      "title": "Free Inspection",
      "description": "We assess your home's exterior and identify problem areas"
    },
    {
      "step": 2,
      "title": "Prepare the Area",
      "description": "Protect plants, cover outlets, and prepare surfaces"
    }
  ],
  "pricingInfo": {
    "startingPrice": "$199",
    "averageRange": "$200-$500",
    "factors": ["Square footage", "Number of stories", "Condition"],
    "freeEstimate": true
  },
  "serviceArea": {
    "primary": "Port Orange",
    "nearby": ["South Daytona", "Daytona Beach", "Ponce Inlet"]
  },
  "qualifications": [
    "Licensed and Insured",
    "5+ Years Experience",
    "PWNA Certified",
    "Eco-Friendly Products",
    "Satisfaction Guaranteed"
  ],
  "guarantees": [
    "100% Satisfaction Guarantee",
    "No Damage Promise",
    "On-Time Arrival",
    "Transparent Pricing"
  ],
  "images": {
    "hero": {
      "url": "https://images.unsplash.com/photo-...",
      "alt": "House washing service in Port Orange FL",
      "credit": "Unsplash"
    },
    "gallery": [
      {
        "url": "https://images.unsplash.com/photo-...",
        "alt": "Before and after house washing",
        "credit": "Unsplash"
      }
    ]
  },
  "h2Headings": [
    "Why Choose Our House Washing Service in Port Orange?",
    "Our House Washing Process",
    "House Washing Pricing in Port Orange",
    "Service Areas Near Port Orange",
    "Frequently Asked Questions",
    "Ready to Transform Your Home?"
  ],
  "faq": [
    {
      "question": "How often should I have my house washed?",
      "answer": "In Port Orange's humid climate, we recommend annual house washing to prevent mold and mildew buildup..."
    },
    {
      "question": "Is pressure washing safe for my siding?",
      "answer": "We use soft washing techniques that are safe for all siding types including vinyl, stucco, and brick..."
    }
  ],
  "keywords": [
    "house washing port orange",
    "exterior cleaning port orange fl",
    "pressure washing near me"
  ],
  "localKeywords": [
    "house washing port orange fl",
    "port orange pressure washing",
    "exterior cleaning volusia county"
  ],
  "ctaPhone": "(386) 555-0123",
  "schema": {
    "@type": "Service",
    "serviceType": "House Washing",
    "areaServed": "Port Orange, FL"
  }
}
```

## business-profile.json (Optional)

```json
{
  "businessName": "Port Orange Pressure Washing Pro",
  "legalName": "Port Orange Pressure Washing Pro LLC",
  "founded": 2018,
  "owner": "John Smith",
  "about": "Family-owned pressure washing company serving Volusia County...",
  "mission": "To provide exceptional exterior cleaning services...",
  "certifications": [
    "PWNA Certified",
    "UAMCC Member",
    "Licensed Contractor #12345"
  ],
  "insurance": {
    "liability": "$1,000,000",
    "workersComp": true
  },
  "contact": {
    "phone": "(386) 555-0123",
    "email": "info@portorangepressurewashing.com",
    "address": "123 Main St, Port Orange, FL 32127"
  },
  "socialMedia": {
    "facebook": "https://facebook.com/...",
    "instagram": "https://instagram.com/...",
    "google": "https://g.page/..."
  },
  "reviews": {
    "averageRating": 4.9,
    "totalReviews": 127,
    "source": "Google"
  },
  "uniqueSellingPoints": [
    "Same-day service available",
    "Eco-friendly cleaning solutions",
    "100% satisfaction guarantee"
  ],
  "team": [
    {
      "name": "John Smith",
      "role": "Owner/Operator",
      "experience": "15+ years"
    }
  ]
}
```

## Prisma Schema Reference

```prisma
model ContactForm {
  id        String   @id @default(cuid())
  name      String
  email     String
  phone     String?
  message   String
  service   String?
  location  String?
  source    String?  // Which page they came from
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([email])
  @@index([createdAt])
}

model QuoteRequest {
  id           String   @id @default(cuid())
  name         String
  email        String
  phone        String
  address      String?
  service      String
  location     String?
  propertyType String?  // residential, commercial
  squareFootage String?
  preferredDate String?
  notes        String?
  status       String   @default("new") // new, contacted, quoted, booked
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  @@index([status])
  @@index([service])
}

model CallbackRequest {
  id           String   @id @default(cuid())
  name         String
  phone        String
  preferredTime String?
  service      String?
  location     String?
  source       String?
  status       String   @default("pending")
  createdAt    DateTime @default(now())

  @@index([status])
}
```

## NextJS Dynamic Page Props

```typescript
// app/[slug]/page.tsx

interface ServicePageData {
  id: string;
  service: string;
  serviceSlug: string;
  location: string;
  locationSlug: string;
  pageTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  description: string;
  benefits: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  process: Array<{
    step: number;
    title: string;
    description: string;
  }>;
  pricingInfo: {
    startingPrice: string;
    averageRange: string;
    factors: string[];
    freeEstimate: boolean;
  };
  images: {
    hero: {
      url: string;
      alt: string;
    };
    gallery: Array<{
      url: string;
      alt: string;
    }>;
  };
  faq: Array<{
    question: string;
    answer: string;
  }>;
  ctaPhone: string;
}
```
