// Location versions of the startup page: mskeditors.com/startups/<slug>
// Each entry becomes its own page automatically (see App.jsx).
// Covers: Austin, Bermuda (all 9 parishes on one page), all 50 US states + Washington, D.C.,
// the 4 UK nations and 12 UK startup cities.
// To add or remove a place, add or delete its block here and its line in public/sitemap.xml.

import { STARTER_PRICE } from "./startups";

export const startupLocations = [
  {
    "slug": "austin",
    "city": "Austin",
    "region": "Texas",
    "seo": {
      "title": `Startup Marketing Agency in Austin, TX | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Austin startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Austin startups",
      "titleStart": "We Help Austin Startups Build a",
      "text": `A complete growth marketing team for Austin founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Austin, Texas",
      "title": "Built for Austin's startup scene",
      "text": "Austin is one of the fastest-growing startup hubs in the US, which means more competition for every customer, every click and every hire. We help Austin founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in Austin",
          "text": "Local SEO and Google Business Profile so customers searching in Austin find you before your competitors."
        },
        {
          "title": "Ads that target Texas",
          "text": "Google and Meta campaigns aimed at Austin, Texas or the whole US, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Big local moments",
          "text": "Campaigns and content planned around Austin's busiest seasons, like SXSW, when attention is easiest to win."
        }
      ],
      "links": [
        {
          "label": "SEO Services in Austin",
          "to": "/seo-services-austin"
        },
        {
          "label": "Austin Google Ads Agency",
          "to": "/austin-google-ads-agency"
        },
        {
          "label": "B2B Lead Generation in Austin",
          "to": "/business-lead-generation-austin-texas"
        },
        {
          "label": "Google Business Profile in Austin",
          "to": "/google-business-profile-austin"
        },
        {
          "label": "Automation & AI Agents in Austin",
          "to": "/business-process-automation-austin-ai-agents"
        }
      ]
    },
    "faq": {
      "q": "Do you only work with startups based in Austin?",
      "a": "No. We work with startups across Texas, the US and worldwide. For Austin founders we add local SEO, Google Business Profile and Austin-targeted ads, and we schedule calls in Central Time."
    }
  },
  {
    "slug": "bermuda",
    "city": "Bermuda",
    "region": "Hamilton",
    "seo": {
      "title": `Startup Marketing Agency in Bermuda | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Bermuda startups and small businesses in every parish: strategy, content, SEO, ads and lead generation from $${STARTER_PRICE}/month, with an office in Hamilton.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Bermuda startups",
      "titleStart": "We Help Bermuda Startups Build a",
      "text": `A complete growth marketing team for Bermuda founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Hamilton, Bermuda",
      "title": "Your growth team, right here in Bermuda",
      "text": "Bermuda businesses compete in a small local market and against international brands at the same time. We know both sides: we have an office in Hamilton and we've already helped a Bermuda business grow to 150 bookings a month. We work with startups in every parish: Sandys, Southampton, Warwick, Paget, Pembroke, Devonshire, Smith's, Hamilton and St. George's.",
      "points": [
        {
          "title": "Proven in Bermuda",
          "text": "Custom Mechanics Ltd reached 150 service bookings a month and $600K in revenue in one year with our booking funnels."
        },
        {
          "title": "Every parish, island-wide",
          "text": "Local SEO and ads that reach customers from Sandys to St. George's, plus the US, UK and other markets you sell into."
        },
        {
          "title": "An office in Hamilton",
          "text": "A real local presence, so you're working with a team that understands the Bermuda market."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Atlantic Time, so we work around your day."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with businesses in Bermuda?",
      "a": "No. We work with startups across Bermuda, the US, the UK and beyond. For Bermuda founders we add island-wide local SEO, Bermuda-targeted ads and calls in Atlantic Time."
    }
  },
  {
    "slug": "alabama",
    "city": "Alabama",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Alabama | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Alabama startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Alabama startups",
      "titleStart": "We Help Alabama Startups Build a",
      "text": `A complete growth marketing team for Alabama founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Alabama, USA",
      "title": "Built for Alabama's startup scene",
      "text": "Alabama's startup scene is growing fast in Birmingham, Huntsville, Montgomery and Mobile. That means more competition for every customer and every click. We help Alabama founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in Alabama",
          "text": "Local SEO and Google Business Profile so customers searching in Birmingham, Huntsville, Montgomery and Mobile find you before your competitors."
        },
        {
          "title": "Ads aimed at Alabama",
          "text": "Google and Meta campaigns targeted at Alabama, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for aerospace and more",
          "text": "Messaging and campaigns shaped for buyers in aerospace, healthcare and manufacturing, the industries driving Alabama's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Alabama?",
      "a": "No. We work with startups across the US and worldwide. For Alabama founders we add local SEO, Alabama-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "alaska",
    "city": "Alaska",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Alaska | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Alaska startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Alaska startups",
      "titleStart": "We Help Alaska Startups Build a",
      "text": `A complete growth marketing team for Alaska founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Alaska, USA",
      "title": "Growth marketing for Alaska founders",
      "text": "Founders across Alaska, in Anchorage, Fairbanks and Juneau, are building in energy, tourism and logistics and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in Alaska",
          "text": "Local SEO and Google Business Profile so customers searching in Anchorage, Fairbanks and Juneau find you before your competitors."
        },
        {
          "title": "Ads aimed at Alaska",
          "text": "Google and Meta campaigns targeted at Alaska, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Alaska Time, so we work around your day, not ours."
        },
        {
          "title": "Made for energy and more",
          "text": "Messaging and campaigns shaped for buyers in energy, tourism and logistics, the industries driving Alaska's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Alaska?",
      "a": "No. We work with startups across the US and worldwide. For Alaska founders we add local SEO, Alaska-targeted ads and calls in Alaska Time."
    }
  },
  {
    "slug": "arizona",
    "city": "Arizona",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Arizona | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Arizona startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Arizona startups",
      "titleStart": "We Help Arizona Startups Build a",
      "text": `A complete growth marketing team for Arizona founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Arizona, USA",
      "title": "Your growth team for Arizona",
      "text": "Whether you're building in Phoenix, Scottsdale, Tempe or Tucson, winning customers in Arizona takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in Arizona",
          "text": "Local SEO and Google Business Profile so customers searching in Phoenix, Scottsdale, Tempe and Tucson find you before your competitors."
        },
        {
          "title": "Ads aimed at Arizona",
          "text": "Google and Meta campaigns targeted at Arizona, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Mountain Standard Time, so we work around your day, not ours."
        },
        {
          "title": "Made for semiconductors and more",
          "text": "Messaging and campaigns shaped for buyers in semiconductors, fintech and healthcare, the industries driving Arizona's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Arizona?",
      "a": "No. We work with startups across the US and worldwide. For Arizona founders we add local SEO, Arizona-targeted ads and calls in Mountain Standard Time."
    }
  },
  {
    "slug": "arkansas",
    "city": "Arkansas",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Arkansas | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Arkansas startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Arkansas startups",
      "titleStart": "We Help Arkansas Startups Build a",
      "text": `A complete growth marketing team for Arkansas founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Arkansas, USA",
      "title": "Helping Arkansas startups win customers",
      "text": "Across Little Rock, Fayetteville and Bentonville, Arkansas startups in retail tech, logistics and agtech need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Arkansas",
          "text": "Local SEO and Google Business Profile so customers searching in Little Rock, Fayetteville and Bentonville find you before your competitors."
        },
        {
          "title": "Ads aimed at Arkansas",
          "text": "Google and Meta campaigns targeted at Arkansas, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for retail tech and more",
          "text": "Messaging and campaigns shaped for buyers in retail tech, logistics and agtech, the industries driving Arkansas's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Arkansas?",
      "a": "No. We work with startups across the US and worldwide. For Arkansas founders we add local SEO, Arkansas-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "california",
    "city": "California",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in California | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for California startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for California startups",
      "titleStart": "We Help California Startups Build a",
      "text": `A complete growth marketing team for California founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "California, USA",
      "title": "Built for California's startup scene",
      "text": "California's startup scene is growing fast in San Francisco, San Jose, Los Angeles and San Diego. That means more competition for every customer and every click. We help California founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in California",
          "text": "Local SEO and Google Business Profile so customers searching in San Francisco, San Jose, Los Angeles and San Diego find you before your competitors."
        },
        {
          "title": "Ads aimed at California",
          "text": "Google and Meta campaigns targeted at California, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Pacific Time, so we work around your day, not ours."
        },
        {
          "title": "Made for SaaS and more",
          "text": "Messaging and campaigns shaped for buyers in SaaS, AI and consumer apps, the industries driving California's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in California?",
      "a": "No. We work with startups across the US and worldwide. For California founders we add local SEO, California-targeted ads and calls in Pacific Time."
    }
  },
  {
    "slug": "colorado",
    "city": "Colorado",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Colorado | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Colorado startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Colorado startups",
      "titleStart": "We Help Colorado Startups Build a",
      "text": `A complete growth marketing team for Colorado founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Colorado, USA",
      "title": "Growth marketing for Colorado founders",
      "text": "Founders across Colorado, in Denver, Boulder and Colorado Springs, are building in SaaS, aerospace and outdoor brands and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in Colorado",
          "text": "Local SEO and Google Business Profile so customers searching in Denver, Boulder and Colorado Springs find you before your competitors."
        },
        {
          "title": "Ads aimed at Colorado",
          "text": "Google and Meta campaigns targeted at Colorado, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Mountain Time, so we work around your day, not ours."
        },
        {
          "title": "Made for SaaS and more",
          "text": "Messaging and campaigns shaped for buyers in SaaS, aerospace and outdoor brands, the industries driving Colorado's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Colorado?",
      "a": "No. We work with startups across the US and worldwide. For Colorado founders we add local SEO, Colorado-targeted ads and calls in Mountain Time."
    }
  },
  {
    "slug": "connecticut",
    "city": "Connecticut",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Connecticut | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Connecticut startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Connecticut startups",
      "titleStart": "We Help Connecticut Startups Build a",
      "text": `A complete growth marketing team for Connecticut founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Connecticut, USA",
      "title": "Your growth team for Connecticut",
      "text": "Whether you're building in Hartford, Stamford or New Haven, winning customers in Connecticut takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in Connecticut",
          "text": "Local SEO and Google Business Profile so customers searching in Hartford, Stamford and New Haven find you before your competitors."
        },
        {
          "title": "Ads aimed at Connecticut",
          "text": "Google and Meta campaigns targeted at Connecticut, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for insurtech and more",
          "text": "Messaging and campaigns shaped for buyers in insurtech, fintech and biotech, the industries driving Connecticut's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Connecticut?",
      "a": "No. We work with startups across the US and worldwide. For Connecticut founders we add local SEO, Connecticut-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "delaware",
    "city": "Delaware",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Delaware | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Delaware startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Delaware startups",
      "titleStart": "We Help Delaware Startups Build a",
      "text": `A complete growth marketing team for Delaware founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Delaware, USA",
      "title": "Helping Delaware startups win customers",
      "text": "Across Wilmington, Dover and Newark, Delaware startups in fintech, banking and chemicals need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Delaware",
          "text": "Local SEO and Google Business Profile so customers searching in Wilmington, Dover and Newark find you before your competitors."
        },
        {
          "title": "Ads aimed at Delaware",
          "text": "Google and Meta campaigns targeted at Delaware, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, banking and chemicals, the industries driving Delaware's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Delaware?",
      "a": "No. We work with startups across the US and worldwide. For Delaware founders we add local SEO, Delaware-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "washington-dc",
    "city": "Washington, D.C.",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Washington, D.C. | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Washington, D.C. startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Washington, D.C. startups",
      "titleStart": "We Help Washington, D.C. Startups Build a",
      "text": `A complete growth marketing team for Washington, D.C. founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Washington, D.C., USA",
      "title": "Built for Washington, D.C.'s startup scene",
      "text": "Washington, D.C.'s startup scene is growing fast in Washington, Georgetown and Navy Yard. That means more competition for every customer and every click. We help Washington, D.C. founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in Washington, D.C.",
          "text": "Local SEO and Google Business Profile so customers searching in Washington, Georgetown and Navy Yard find you before your competitors."
        },
        {
          "title": "Ads aimed at Washington, D.C.",
          "text": "Google and Meta campaigns targeted at Washington, D.C., the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for govtech and more",
          "text": "Messaging and campaigns shaped for buyers in govtech, policy tech and edtech, the industries driving Washington, D.C.'s startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Washington, D.C.?",
      "a": "No. We work with startups across the US and worldwide. For Washington, D.C. founders we add local SEO, Washington, D.C.-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "florida",
    "city": "Florida",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Florida | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Florida startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Florida startups",
      "titleStart": "We Help Florida Startups Build a",
      "text": `A complete growth marketing team for Florida founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Florida, USA",
      "title": "Growth marketing for Florida founders",
      "text": "Founders across Florida, in Miami, Tampa, Orlando and Jacksonville, are building in fintech, proptech and travel and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in Florida",
          "text": "Local SEO and Google Business Profile so customers searching in Miami, Tampa, Orlando and Jacksonville find you before your competitors."
        },
        {
          "title": "Ads aimed at Florida",
          "text": "Google and Meta campaigns targeted at Florida, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, proptech and travel, the industries driving Florida's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Florida?",
      "a": "No. We work with startups across the US and worldwide. For Florida founders we add local SEO, Florida-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "georgia",
    "city": "Georgia",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Georgia | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Georgia startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Georgia startups",
      "titleStart": "We Help Georgia Startups Build a",
      "text": `A complete growth marketing team for Georgia founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Georgia, USA",
      "title": "Your growth team for Georgia",
      "text": "Whether you're building in Atlanta, Savannah or Augusta, winning customers in Georgia takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in Georgia",
          "text": "Local SEO and Google Business Profile so customers searching in Atlanta, Savannah and Augusta find you before your competitors."
        },
        {
          "title": "Ads aimed at Georgia",
          "text": "Google and Meta campaigns targeted at Georgia, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, logistics and media, the industries driving Georgia's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Georgia?",
      "a": "No. We work with startups across the US and worldwide. For Georgia founders we add local SEO, Georgia-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "hawaii",
    "city": "Hawaii",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Hawaii | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Hawaii startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Hawaii startups",
      "titleStart": "We Help Hawaii Startups Build a",
      "text": `A complete growth marketing team for Hawaii founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Hawaii, USA",
      "title": "Helping Hawaii startups win customers",
      "text": "Across Honolulu, Hilo and Kailua, Hawaii startups in tourism, clean energy and food brands need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Hawaii",
          "text": "Local SEO and Google Business Profile so customers searching in Honolulu, Hilo and Kailua find you before your competitors."
        },
        {
          "title": "Ads aimed at Hawaii",
          "text": "Google and Meta campaigns targeted at Hawaii, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Hawaii Time, so we work around your day, not ours."
        },
        {
          "title": "Made for tourism and more",
          "text": "Messaging and campaigns shaped for buyers in tourism, clean energy and food brands, the industries driving Hawaii's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Hawaii?",
      "a": "No. We work with startups across the US and worldwide. For Hawaii founders we add local SEO, Hawaii-targeted ads and calls in Hawaii Time."
    }
  },
  {
    "slug": "idaho",
    "city": "Idaho",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Idaho | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Idaho startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Idaho startups",
      "titleStart": "We Help Idaho Startups Build a",
      "text": `A complete growth marketing team for Idaho founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Idaho, USA",
      "title": "Built for Idaho's startup scene",
      "text": "Idaho's startup scene is growing fast in Boise, Idaho Falls and Coeur d'Alene. That means more competition for every customer and every click. We help Idaho founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in Idaho",
          "text": "Local SEO and Google Business Profile so customers searching in Boise, Idaho Falls and Coeur d'Alene find you before your competitors."
        },
        {
          "title": "Ads aimed at Idaho",
          "text": "Google and Meta campaigns targeted at Idaho, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Mountain Time, so we work around your day, not ours."
        },
        {
          "title": "Made for SaaS and more",
          "text": "Messaging and campaigns shaped for buyers in SaaS, agtech and outdoor brands, the industries driving Idaho's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Idaho?",
      "a": "No. We work with startups across the US and worldwide. For Idaho founders we add local SEO, Idaho-targeted ads and calls in Mountain Time."
    }
  },
  {
    "slug": "illinois",
    "city": "Illinois",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Illinois | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Illinois startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Illinois startups",
      "titleStart": "We Help Illinois Startups Build a",
      "text": `A complete growth marketing team for Illinois founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Illinois, USA",
      "title": "Growth marketing for Illinois founders",
      "text": "Founders across Illinois, in Chicago, Naperville and Springfield, are building in fintech, logistics and food tech and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in Illinois",
          "text": "Local SEO and Google Business Profile so customers searching in Chicago, Naperville and Springfield find you before your competitors."
        },
        {
          "title": "Ads aimed at Illinois",
          "text": "Google and Meta campaigns targeted at Illinois, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, logistics and food tech, the industries driving Illinois's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Illinois?",
      "a": "No. We work with startups across the US and worldwide. For Illinois founders we add local SEO, Illinois-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "indiana",
    "city": "Indiana",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Indiana | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Indiana startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Indiana startups",
      "titleStart": "We Help Indiana Startups Build a",
      "text": `A complete growth marketing team for Indiana founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Indiana, USA",
      "title": "Your growth team for Indiana",
      "text": "Whether you're building in Indianapolis, Fort Wayne or Bloomington, winning customers in Indiana takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in Indiana",
          "text": "Local SEO and Google Business Profile so customers searching in Indianapolis, Fort Wayne and Bloomington find you before your competitors."
        },
        {
          "title": "Ads aimed at Indiana",
          "text": "Google and Meta campaigns targeted at Indiana, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for SaaS and more",
          "text": "Messaging and campaigns shaped for buyers in SaaS, life sciences and manufacturing, the industries driving Indiana's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Indiana?",
      "a": "No. We work with startups across the US and worldwide. For Indiana founders we add local SEO, Indiana-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "iowa",
    "city": "Iowa",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Iowa | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Iowa startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Iowa startups",
      "titleStart": "We Help Iowa Startups Build a",
      "text": `A complete growth marketing team for Iowa founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Iowa, USA",
      "title": "Helping Iowa startups win customers",
      "text": "Across Des Moines, Cedar Rapids and Iowa City, Iowa startups in insurtech, agtech and financial services need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Iowa",
          "text": "Local SEO and Google Business Profile so customers searching in Des Moines, Cedar Rapids and Iowa City find you before your competitors."
        },
        {
          "title": "Ads aimed at Iowa",
          "text": "Google and Meta campaigns targeted at Iowa, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for insurtech and more",
          "text": "Messaging and campaigns shaped for buyers in insurtech, agtech and financial services, the industries driving Iowa's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Iowa?",
      "a": "No. We work with startups across the US and worldwide. For Iowa founders we add local SEO, Iowa-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "kansas",
    "city": "Kansas",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Kansas | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Kansas startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Kansas startups",
      "titleStart": "We Help Kansas Startups Build a",
      "text": `A complete growth marketing team for Kansas founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Kansas, USA",
      "title": "Built for Kansas's startup scene",
      "text": "Kansas's startup scene is growing fast in Wichita, Overland Park and Kansas City. That means more competition for every customer and every click. We help Kansas founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in Kansas",
          "text": "Local SEO and Google Business Profile so customers searching in Wichita, Overland Park and Kansas City find you before your competitors."
        },
        {
          "title": "Ads aimed at Kansas",
          "text": "Google and Meta campaigns targeted at Kansas, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for aviation and more",
          "text": "Messaging and campaigns shaped for buyers in aviation, agtech and healthcare, the industries driving Kansas's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Kansas?",
      "a": "No. We work with startups across the US and worldwide. For Kansas founders we add local SEO, Kansas-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "kentucky",
    "city": "Kentucky",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Kentucky | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Kentucky startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Kentucky startups",
      "titleStart": "We Help Kentucky Startups Build a",
      "text": `A complete growth marketing team for Kentucky founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Kentucky, USA",
      "title": "Growth marketing for Kentucky founders",
      "text": "Founders across Kentucky, in Louisville, Lexington and Bowling Green, are building in healthcare, logistics and food & beverage and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in Kentucky",
          "text": "Local SEO and Google Business Profile so customers searching in Louisville, Lexington and Bowling Green find you before your competitors."
        },
        {
          "title": "Ads aimed at Kentucky",
          "text": "Google and Meta campaigns targeted at Kentucky, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for healthcare and more",
          "text": "Messaging and campaigns shaped for buyers in healthcare, logistics and food & beverage, the industries driving Kentucky's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Kentucky?",
      "a": "No. We work with startups across the US and worldwide. For Kentucky founders we add local SEO, Kentucky-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "louisiana",
    "city": "Louisiana",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Louisiana | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Louisiana startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Louisiana startups",
      "titleStart": "We Help Louisiana Startups Build a",
      "text": `A complete growth marketing team for Louisiana founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Louisiana, USA",
      "title": "Your growth team for Louisiana",
      "text": "Whether you're building in New Orleans, Baton Rouge or Lafayette, winning customers in Louisiana takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in Louisiana",
          "text": "Local SEO and Google Business Profile so customers searching in New Orleans, Baton Rouge and Lafayette find you before your competitors."
        },
        {
          "title": "Ads aimed at Louisiana",
          "text": "Google and Meta campaigns targeted at Louisiana, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for energy and more",
          "text": "Messaging and campaigns shaped for buyers in energy, hospitality and creative industries, the industries driving Louisiana's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Louisiana?",
      "a": "No. We work with startups across the US and worldwide. For Louisiana founders we add local SEO, Louisiana-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "maine",
    "city": "Maine",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Maine | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Maine startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Maine startups",
      "titleStart": "We Help Maine Startups Build a",
      "text": `A complete growth marketing team for Maine founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Maine, USA",
      "title": "Helping Maine startups win customers",
      "text": "Across Portland, Bangor and Lewiston, Maine startups in food brands, tourism and marine need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Maine",
          "text": "Local SEO and Google Business Profile so customers searching in Portland, Bangor and Lewiston find you before your competitors."
        },
        {
          "title": "Ads aimed at Maine",
          "text": "Google and Meta campaigns targeted at Maine, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for food brands and more",
          "text": "Messaging and campaigns shaped for buyers in food brands, tourism and marine, the industries driving Maine's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Maine?",
      "a": "No. We work with startups across the US and worldwide. For Maine founders we add local SEO, Maine-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "maryland",
    "city": "Maryland",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Maryland | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Maryland startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Maryland startups",
      "titleStart": "We Help Maryland Startups Build a",
      "text": `A complete growth marketing team for Maryland founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Maryland, USA",
      "title": "Built for Maryland's startup scene",
      "text": "Maryland's startup scene is growing fast in Baltimore, Bethesda and Columbia. That means more competition for every customer and every click. We help Maryland founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in Maryland",
          "text": "Local SEO and Google Business Profile so customers searching in Baltimore, Bethesda and Columbia find you before your competitors."
        },
        {
          "title": "Ads aimed at Maryland",
          "text": "Google and Meta campaigns targeted at Maryland, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for biotech and more",
          "text": "Messaging and campaigns shaped for buyers in biotech, cybersecurity and govtech, the industries driving Maryland's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Maryland?",
      "a": "No. We work with startups across the US and worldwide. For Maryland founders we add local SEO, Maryland-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "massachusetts",
    "city": "Massachusetts",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Massachusetts | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Massachusetts startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Massachusetts startups",
      "titleStart": "We Help Massachusetts Startups Build a",
      "text": `A complete growth marketing team for Massachusetts founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Massachusetts, USA",
      "title": "Growth marketing for Massachusetts founders",
      "text": "Founders across Massachusetts, in Boston, Cambridge and Worcester, are building in biotech, robotics and edtech and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in Massachusetts",
          "text": "Local SEO and Google Business Profile so customers searching in Boston, Cambridge and Worcester find you before your competitors."
        },
        {
          "title": "Ads aimed at Massachusetts",
          "text": "Google and Meta campaigns targeted at Massachusetts, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for biotech and more",
          "text": "Messaging and campaigns shaped for buyers in biotech, robotics and edtech, the industries driving Massachusetts's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Massachusetts?",
      "a": "No. We work with startups across the US and worldwide. For Massachusetts founders we add local SEO, Massachusetts-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "michigan",
    "city": "Michigan",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Michigan | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Michigan startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Michigan startups",
      "titleStart": "We Help Michigan Startups Build a",
      "text": `A complete growth marketing team for Michigan founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Michigan, USA",
      "title": "Your growth team for Michigan",
      "text": "Whether you're building in Detroit, Ann Arbor or Grand Rapids, winning customers in Michigan takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in Michigan",
          "text": "Local SEO and Google Business Profile so customers searching in Detroit, Ann Arbor and Grand Rapids find you before your competitors."
        },
        {
          "title": "Ads aimed at Michigan",
          "text": "Google and Meta campaigns targeted at Michigan, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for mobility and more",
          "text": "Messaging and campaigns shaped for buyers in mobility, manufacturing and healthcare, the industries driving Michigan's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Michigan?",
      "a": "No. We work with startups across the US and worldwide. For Michigan founders we add local SEO, Michigan-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "minnesota",
    "city": "Minnesota",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Minnesota | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Minnesota startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Minnesota startups",
      "titleStart": "We Help Minnesota Startups Build a",
      "text": `A complete growth marketing team for Minnesota founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Minnesota, USA",
      "title": "Helping Minnesota startups win customers",
      "text": "Across Minneapolis, St. Paul and Rochester, Minnesota startups in medtech, retail and fintech need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Minnesota",
          "text": "Local SEO and Google Business Profile so customers searching in Minneapolis, St. Paul and Rochester find you before your competitors."
        },
        {
          "title": "Ads aimed at Minnesota",
          "text": "Google and Meta campaigns targeted at Minnesota, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for medtech and more",
          "text": "Messaging and campaigns shaped for buyers in medtech, retail and fintech, the industries driving Minnesota's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Minnesota?",
      "a": "No. We work with startups across the US and worldwide. For Minnesota founders we add local SEO, Minnesota-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "mississippi",
    "city": "Mississippi",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Mississippi | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Mississippi startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Mississippi startups",
      "titleStart": "We Help Mississippi Startups Build a",
      "text": `A complete growth marketing team for Mississippi founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Mississippi, USA",
      "title": "Built for Mississippi's startup scene",
      "text": "Mississippi's startup scene is growing fast in Jackson, Gulfport and Hattiesburg. That means more competition for every customer and every click. We help Mississippi founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in Mississippi",
          "text": "Local SEO and Google Business Profile so customers searching in Jackson, Gulfport and Hattiesburg find you before your competitors."
        },
        {
          "title": "Ads aimed at Mississippi",
          "text": "Google and Meta campaigns targeted at Mississippi, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for manufacturing and more",
          "text": "Messaging and campaigns shaped for buyers in manufacturing, healthcare and agriculture, the industries driving Mississippi's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Mississippi?",
      "a": "No. We work with startups across the US and worldwide. For Mississippi founders we add local SEO, Mississippi-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "missouri",
    "city": "Missouri",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Missouri | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Missouri startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Missouri startups",
      "titleStart": "We Help Missouri Startups Build a",
      "text": `A complete growth marketing team for Missouri founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Missouri, USA",
      "title": "Growth marketing for Missouri founders",
      "text": "Founders across Missouri, in Kansas City, St. Louis and Springfield, are building in fintech, agtech and healthcare and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in Missouri",
          "text": "Local SEO and Google Business Profile so customers searching in Kansas City, St. Louis and Springfield find you before your competitors."
        },
        {
          "title": "Ads aimed at Missouri",
          "text": "Google and Meta campaigns targeted at Missouri, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, agtech and healthcare, the industries driving Missouri's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Missouri?",
      "a": "No. We work with startups across the US and worldwide. For Missouri founders we add local SEO, Missouri-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "montana",
    "city": "Montana",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Montana | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Montana startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Montana startups",
      "titleStart": "We Help Montana Startups Build a",
      "text": `A complete growth marketing team for Montana founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Montana, USA",
      "title": "Your growth team for Montana",
      "text": "Whether you're building in Bozeman, Missoula or Billings, winning customers in Montana takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in Montana",
          "text": "Local SEO and Google Business Profile so customers searching in Bozeman, Missoula and Billings find you before your competitors."
        },
        {
          "title": "Ads aimed at Montana",
          "text": "Google and Meta campaigns targeted at Montana, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Mountain Time, so we work around your day, not ours."
        },
        {
          "title": "Made for SaaS and more",
          "text": "Messaging and campaigns shaped for buyers in SaaS, outdoor brands and tourism, the industries driving Montana's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Montana?",
      "a": "No. We work with startups across the US and worldwide. For Montana founders we add local SEO, Montana-targeted ads and calls in Mountain Time."
    }
  },
  {
    "slug": "nebraska",
    "city": "Nebraska",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Nebraska | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Nebraska startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Nebraska startups",
      "titleStart": "We Help Nebraska Startups Build a",
      "text": `A complete growth marketing team for Nebraska founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Nebraska, USA",
      "title": "Helping Nebraska startups win customers",
      "text": "Across Omaha, Lincoln and Grand Island, Nebraska startups in insurtech, agtech and logistics need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Nebraska",
          "text": "Local SEO and Google Business Profile so customers searching in Omaha, Lincoln and Grand Island find you before your competitors."
        },
        {
          "title": "Ads aimed at Nebraska",
          "text": "Google and Meta campaigns targeted at Nebraska, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for insurtech and more",
          "text": "Messaging and campaigns shaped for buyers in insurtech, agtech and logistics, the industries driving Nebraska's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Nebraska?",
      "a": "No. We work with startups across the US and worldwide. For Nebraska founders we add local SEO, Nebraska-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "nevada",
    "city": "Nevada",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Nevada | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Nevada startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Nevada startups",
      "titleStart": "We Help Nevada Startups Build a",
      "text": `A complete growth marketing team for Nevada founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Nevada, USA",
      "title": "Built for Nevada's startup scene",
      "text": "Nevada's startup scene is growing fast in Las Vegas, Reno and Henderson. That means more competition for every customer and every click. We help Nevada founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in Nevada",
          "text": "Local SEO and Google Business Profile so customers searching in Las Vegas, Reno and Henderson find you before your competitors."
        },
        {
          "title": "Ads aimed at Nevada",
          "text": "Google and Meta campaigns targeted at Nevada, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Pacific Time, so we work around your day, not ours."
        },
        {
          "title": "Made for hospitality and more",
          "text": "Messaging and campaigns shaped for buyers in hospitality, gaming and logistics, the industries driving Nevada's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Nevada?",
      "a": "No. We work with startups across the US and worldwide. For Nevada founders we add local SEO, Nevada-targeted ads and calls in Pacific Time."
    }
  },
  {
    "slug": "new-hampshire",
    "city": "New Hampshire",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in New Hampshire | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for New Hampshire startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for New Hampshire startups",
      "titleStart": "We Help New Hampshire Startups Build a",
      "text": `A complete growth marketing team for New Hampshire founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "New Hampshire, USA",
      "title": "Growth marketing for New Hampshire founders",
      "text": "Founders across New Hampshire, in Manchester, Nashua and Portsmouth, are building in SaaS, manufacturing and healthcare and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in New Hampshire",
          "text": "Local SEO and Google Business Profile so customers searching in Manchester, Nashua and Portsmouth find you before your competitors."
        },
        {
          "title": "Ads aimed at New Hampshire",
          "text": "Google and Meta campaigns targeted at New Hampshire, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for SaaS and more",
          "text": "Messaging and campaigns shaped for buyers in SaaS, manufacturing and healthcare, the industries driving New Hampshire's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in New Hampshire?",
      "a": "No. We work with startups across the US and worldwide. For New Hampshire founders we add local SEO, New Hampshire-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "new-jersey",
    "city": "New Jersey",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in New Jersey | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for New Jersey startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for New Jersey startups",
      "titleStart": "We Help New Jersey Startups Build a",
      "text": `A complete growth marketing team for New Jersey founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "New Jersey, USA",
      "title": "Your growth team for New Jersey",
      "text": "Whether you're building in Newark, Jersey City or Princeton, winning customers in New Jersey takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in New Jersey",
          "text": "Local SEO and Google Business Profile so customers searching in Newark, Jersey City and Princeton find you before your competitors."
        },
        {
          "title": "Ads aimed at New Jersey",
          "text": "Google and Meta campaigns targeted at New Jersey, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for pharma and more",
          "text": "Messaging and campaigns shaped for buyers in pharma, fintech and logistics, the industries driving New Jersey's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in New Jersey?",
      "a": "No. We work with startups across the US and worldwide. For New Jersey founders we add local SEO, New Jersey-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "new-mexico",
    "city": "New Mexico",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in New Mexico | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for New Mexico startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for New Mexico startups",
      "titleStart": "We Help New Mexico Startups Build a",
      "text": `A complete growth marketing team for New Mexico founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "New Mexico, USA",
      "title": "Helping New Mexico startups win customers",
      "text": "Across Albuquerque, Santa Fe and Las Cruces, New Mexico startups in aerospace, film and energy need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in New Mexico",
          "text": "Local SEO and Google Business Profile so customers searching in Albuquerque, Santa Fe and Las Cruces find you before your competitors."
        },
        {
          "title": "Ads aimed at New Mexico",
          "text": "Google and Meta campaigns targeted at New Mexico, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Mountain Time, so we work around your day, not ours."
        },
        {
          "title": "Made for aerospace and more",
          "text": "Messaging and campaigns shaped for buyers in aerospace, film and energy, the industries driving New Mexico's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in New Mexico?",
      "a": "No. We work with startups across the US and worldwide. For New Mexico founders we add local SEO, New Mexico-targeted ads and calls in Mountain Time."
    }
  },
  {
    "slug": "new-york",
    "city": "New York",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in New York | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for New York startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for New York startups",
      "titleStart": "We Help New York Startups Build a",
      "text": `A complete growth marketing team for New York founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "New York, USA",
      "title": "Built for New York's startup scene",
      "text": "New York's startup scene is growing fast in New York City, Buffalo and Rochester. That means more competition for every customer and every click. We help New York founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in New York",
          "text": "Local SEO and Google Business Profile so customers searching in New York City, Buffalo and Rochester find you before your competitors."
        },
        {
          "title": "Ads aimed at New York",
          "text": "Google and Meta campaigns targeted at New York, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, media and e-commerce, the industries driving New York's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in New York?",
      "a": "No. We work with startups across the US and worldwide. For New York founders we add local SEO, New York-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "north-carolina",
    "city": "North Carolina",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in North Carolina | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for North Carolina startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for North Carolina startups",
      "titleStart": "We Help North Carolina Startups Build a",
      "text": `A complete growth marketing team for North Carolina founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "North Carolina, USA",
      "title": "Growth marketing for North Carolina founders",
      "text": "Founders across North Carolina, in Raleigh, Durham and Charlotte, are building in fintech, biotech and SaaS and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in North Carolina",
          "text": "Local SEO and Google Business Profile so customers searching in Raleigh, Durham and Charlotte find you before your competitors."
        },
        {
          "title": "Ads aimed at North Carolina",
          "text": "Google and Meta campaigns targeted at North Carolina, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, biotech and SaaS, the industries driving North Carolina's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in North Carolina?",
      "a": "No. We work with startups across the US and worldwide. For North Carolina founders we add local SEO, North Carolina-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "north-dakota",
    "city": "North Dakota",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in North Dakota | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for North Dakota startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for North Dakota startups",
      "titleStart": "We Help North Dakota Startups Build a",
      "text": `A complete growth marketing team for North Dakota founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "North Dakota, USA",
      "title": "Your growth team for North Dakota",
      "text": "Whether you're building in Fargo, Bismarck or Grand Forks, winning customers in North Dakota takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in North Dakota",
          "text": "Local SEO and Google Business Profile so customers searching in Fargo, Bismarck and Grand Forks find you before your competitors."
        },
        {
          "title": "Ads aimed at North Dakota",
          "text": "Google and Meta campaigns targeted at North Dakota, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for agtech and more",
          "text": "Messaging and campaigns shaped for buyers in agtech, energy and software, the industries driving North Dakota's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in North Dakota?",
      "a": "No. We work with startups across the US and worldwide. For North Dakota founders we add local SEO, North Dakota-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "ohio",
    "city": "Ohio",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Ohio | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Ohio startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Ohio startups",
      "titleStart": "We Help Ohio Startups Build a",
      "text": `A complete growth marketing team for Ohio founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Ohio, USA",
      "title": "Helping Ohio startups win customers",
      "text": "Across Columbus, Cleveland and Cincinnati, Ohio startups in insurtech, healthcare and consumer brands need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Ohio",
          "text": "Local SEO and Google Business Profile so customers searching in Columbus, Cleveland and Cincinnati find you before your competitors."
        },
        {
          "title": "Ads aimed at Ohio",
          "text": "Google and Meta campaigns targeted at Ohio, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for insurtech and more",
          "text": "Messaging and campaigns shaped for buyers in insurtech, healthcare and consumer brands, the industries driving Ohio's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Ohio?",
      "a": "No. We work with startups across the US and worldwide. For Ohio founders we add local SEO, Ohio-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "oklahoma",
    "city": "Oklahoma",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Oklahoma | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Oklahoma startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Oklahoma startups",
      "titleStart": "We Help Oklahoma Startups Build a",
      "text": `A complete growth marketing team for Oklahoma founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Oklahoma, USA",
      "title": "Built for Oklahoma's startup scene",
      "text": "Oklahoma's startup scene is growing fast in Oklahoma City, Tulsa and Norman. That means more competition for every customer and every click. We help Oklahoma founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in Oklahoma",
          "text": "Local SEO and Google Business Profile so customers searching in Oklahoma City, Tulsa and Norman find you before your competitors."
        },
        {
          "title": "Ads aimed at Oklahoma",
          "text": "Google and Meta campaigns targeted at Oklahoma, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for energy and more",
          "text": "Messaging and campaigns shaped for buyers in energy, aerospace and logistics, the industries driving Oklahoma's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Oklahoma?",
      "a": "No. We work with startups across the US and worldwide. For Oklahoma founders we add local SEO, Oklahoma-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "oregon",
    "city": "Oregon",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Oregon | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Oregon startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Oregon startups",
      "titleStart": "We Help Oregon Startups Build a",
      "text": `A complete growth marketing team for Oregon founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Oregon, USA",
      "title": "Growth marketing for Oregon founders",
      "text": "Founders across Oregon, in Portland, Eugene and Bend, are building in apparel brands, SaaS and outdoor brands and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in Oregon",
          "text": "Local SEO and Google Business Profile so customers searching in Portland, Eugene and Bend find you before your competitors."
        },
        {
          "title": "Ads aimed at Oregon",
          "text": "Google and Meta campaigns targeted at Oregon, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Pacific Time, so we work around your day, not ours."
        },
        {
          "title": "Made for apparel brands and more",
          "text": "Messaging and campaigns shaped for buyers in apparel brands, SaaS and outdoor brands, the industries driving Oregon's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Oregon?",
      "a": "No. We work with startups across the US and worldwide. For Oregon founders we add local SEO, Oregon-targeted ads and calls in Pacific Time."
    }
  },
  {
    "slug": "pennsylvania",
    "city": "Pennsylvania",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Pennsylvania | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Pennsylvania startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Pennsylvania startups",
      "titleStart": "We Help Pennsylvania Startups Build a",
      "text": `A complete growth marketing team for Pennsylvania founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Pennsylvania, USA",
      "title": "Your growth team for Pennsylvania",
      "text": "Whether you're building in Philadelphia, Pittsburgh or Harrisburg, winning customers in Pennsylvania takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in Pennsylvania",
          "text": "Local SEO and Google Business Profile so customers searching in Philadelphia, Pittsburgh and Harrisburg find you before your competitors."
        },
        {
          "title": "Ads aimed at Pennsylvania",
          "text": "Google and Meta campaigns targeted at Pennsylvania, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for robotics and more",
          "text": "Messaging and campaigns shaped for buyers in robotics, healthcare and fintech, the industries driving Pennsylvania's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Pennsylvania?",
      "a": "No. We work with startups across the US and worldwide. For Pennsylvania founders we add local SEO, Pennsylvania-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "rhode-island",
    "city": "Rhode Island",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Rhode Island | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Rhode Island startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Rhode Island startups",
      "titleStart": "We Help Rhode Island Startups Build a",
      "text": `A complete growth marketing team for Rhode Island founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Rhode Island, USA",
      "title": "Helping Rhode Island startups win customers",
      "text": "Across Providence, Newport and Warwick, Rhode Island startups in design, healthcare and marine need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Rhode Island",
          "text": "Local SEO and Google Business Profile so customers searching in Providence, Newport and Warwick find you before your competitors."
        },
        {
          "title": "Ads aimed at Rhode Island",
          "text": "Google and Meta campaigns targeted at Rhode Island, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for design and more",
          "text": "Messaging and campaigns shaped for buyers in design, healthcare and marine, the industries driving Rhode Island's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Rhode Island?",
      "a": "No. We work with startups across the US and worldwide. For Rhode Island founders we add local SEO, Rhode Island-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "south-carolina",
    "city": "South Carolina",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in South Carolina | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for South Carolina startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for South Carolina startups",
      "titleStart": "We Help South Carolina Startups Build a",
      "text": `A complete growth marketing team for South Carolina founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "South Carolina, USA",
      "title": "Built for South Carolina's startup scene",
      "text": "South Carolina's startup scene is growing fast in Charleston, Greenville and Columbia. That means more competition for every customer and every click. We help South Carolina founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in South Carolina",
          "text": "Local SEO and Google Business Profile so customers searching in Charleston, Greenville and Columbia find you before your competitors."
        },
        {
          "title": "Ads aimed at South Carolina",
          "text": "Google and Meta campaigns targeted at South Carolina, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for SaaS and more",
          "text": "Messaging and campaigns shaped for buyers in SaaS, manufacturing and tourism, the industries driving South Carolina's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in South Carolina?",
      "a": "No. We work with startups across the US and worldwide. For South Carolina founders we add local SEO, South Carolina-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "south-dakota",
    "city": "South Dakota",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in South Dakota | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for South Dakota startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for South Dakota startups",
      "titleStart": "We Help South Dakota Startups Build a",
      "text": `A complete growth marketing team for South Dakota founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "South Dakota, USA",
      "title": "Growth marketing for South Dakota founders",
      "text": "Founders across South Dakota, in Sioux Falls, Rapid City and Aberdeen, are building in financial services, agtech and healthcare and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in South Dakota",
          "text": "Local SEO and Google Business Profile so customers searching in Sioux Falls, Rapid City and Aberdeen find you before your competitors."
        },
        {
          "title": "Ads aimed at South Dakota",
          "text": "Google and Meta campaigns targeted at South Dakota, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for financial services and more",
          "text": "Messaging and campaigns shaped for buyers in financial services, agtech and healthcare, the industries driving South Dakota's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in South Dakota?",
      "a": "No. We work with startups across the US and worldwide. For South Dakota founders we add local SEO, South Dakota-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "tennessee",
    "city": "Tennessee",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Tennessee | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Tennessee startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Tennessee startups",
      "titleStart": "We Help Tennessee Startups Build a",
      "text": `A complete growth marketing team for Tennessee founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Tennessee, USA",
      "title": "Your growth team for Tennessee",
      "text": "Whether you're building in Nashville, Memphis, Knoxville or Chattanooga, winning customers in Tennessee takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in Tennessee",
          "text": "Local SEO and Google Business Profile so customers searching in Nashville, Memphis, Knoxville and Chattanooga find you before your competitors."
        },
        {
          "title": "Ads aimed at Tennessee",
          "text": "Google and Meta campaigns targeted at Tennessee, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for healthcare and more",
          "text": "Messaging and campaigns shaped for buyers in healthcare, music and logistics, the industries driving Tennessee's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Tennessee?",
      "a": "No. We work with startups across the US and worldwide. For Tennessee founders we add local SEO, Tennessee-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "texas",
    "city": "Texas",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Texas | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Texas startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Texas startups",
      "titleStart": "We Help Texas Startups Build a",
      "text": `A complete growth marketing team for Texas founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Texas, USA",
      "title": "Helping Texas startups win customers",
      "text": "Across Austin, Dallas, Houston and San Antonio, Texas startups in SaaS, energy and healthcare need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Texas",
          "text": "Local SEO and Google Business Profile so customers searching in Austin, Dallas, Houston and San Antonio find you before your competitors."
        },
        {
          "title": "Ads aimed at Texas",
          "text": "Google and Meta campaigns targeted at Texas, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for SaaS and more",
          "text": "Messaging and campaigns shaped for buyers in SaaS, energy and healthcare, the industries driving Texas's startup growth."
        }
      ],
      "links": [
        {
          "label": "Austin startups",
          "to": "/startups/austin"
        },
        {
          "label": "SEO Services in Austin",
          "to": "/seo-services-austin"
        },
        {
          "label": "Austin Google Ads Agency",
          "to": "/austin-google-ads-agency"
        }
      ]
    },
    "faq": {
      "q": "Do you only work with startups in Texas?",
      "a": "No. We work with startups across the US and worldwide. For Texas founders we add local SEO, Texas-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "utah",
    "city": "Utah",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Utah | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Utah startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Utah startups",
      "titleStart": "We Help Utah Startups Build a",
      "text": `A complete growth marketing team for Utah founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Utah, USA",
      "title": "Built for Utah's startup scene",
      "text": "Utah's startup scene is growing fast in Salt Lake City, Lehi and Provo. That means more competition for every customer and every click. We help Utah founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in Utah",
          "text": "Local SEO and Google Business Profile so customers searching in Salt Lake City, Lehi and Provo find you before your competitors."
        },
        {
          "title": "Ads aimed at Utah",
          "text": "Google and Meta campaigns targeted at Utah, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Mountain Time, so we work around your day, not ours."
        },
        {
          "title": "Made for SaaS and more",
          "text": "Messaging and campaigns shaped for buyers in SaaS, fintech and consumer brands, the industries driving Utah's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Utah?",
      "a": "No. We work with startups across the US and worldwide. For Utah founders we add local SEO, Utah-targeted ads and calls in Mountain Time."
    }
  },
  {
    "slug": "vermont",
    "city": "Vermont",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Vermont | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Vermont startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Vermont startups",
      "titleStart": "We Help Vermont Startups Build a",
      "text": `A complete growth marketing team for Vermont founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Vermont, USA",
      "title": "Growth marketing for Vermont founders",
      "text": "Founders across Vermont, in Burlington, Montpelier and Rutland, are building in consumer brands, outdoor brands and software and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in Vermont",
          "text": "Local SEO and Google Business Profile so customers searching in Burlington, Montpelier and Rutland find you before your competitors."
        },
        {
          "title": "Ads aimed at Vermont",
          "text": "Google and Meta campaigns targeted at Vermont, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for consumer brands and more",
          "text": "Messaging and campaigns shaped for buyers in consumer brands, outdoor brands and software, the industries driving Vermont's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Vermont?",
      "a": "No. We work with startups across the US and worldwide. For Vermont founders we add local SEO, Vermont-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "virginia",
    "city": "Virginia",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Virginia | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Virginia startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Virginia startups",
      "titleStart": "We Help Virginia Startups Build a",
      "text": `A complete growth marketing team for Virginia founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Virginia, USA",
      "title": "Your growth team for Virginia",
      "text": "Whether you're building in Arlington, Richmond or Virginia Beach, winning customers in Virginia takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in Virginia",
          "text": "Local SEO and Google Business Profile so customers searching in Arlington, Richmond and Virginia Beach find you before your competitors."
        },
        {
          "title": "Ads aimed at Virginia",
          "text": "Google and Meta campaigns targeted at Virginia, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for cybersecurity and more",
          "text": "Messaging and campaigns shaped for buyers in cybersecurity, govtech and cloud, the industries driving Virginia's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Virginia?",
      "a": "No. We work with startups across the US and worldwide. For Virginia founders we add local SEO, Virginia-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "washington",
    "city": "Washington",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Washington | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Washington startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Washington startups",
      "titleStart": "We Help Washington Startups Build a",
      "text": `A complete growth marketing team for Washington founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Washington, USA",
      "title": "Helping Washington startups win customers",
      "text": "Across Seattle, Bellevue and Spokane, Washington startups in cloud, e-commerce and gaming need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Washington",
          "text": "Local SEO and Google Business Profile so customers searching in Seattle, Bellevue and Spokane find you before your competitors."
        },
        {
          "title": "Ads aimed at Washington",
          "text": "Google and Meta campaigns targeted at Washington, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Pacific Time, so we work around your day, not ours."
        },
        {
          "title": "Made for cloud and more",
          "text": "Messaging and campaigns shaped for buyers in cloud, e-commerce and gaming, the industries driving Washington's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Washington?",
      "a": "No. We work with startups across the US and worldwide. For Washington founders we add local SEO, Washington-targeted ads and calls in Pacific Time."
    }
  },
  {
    "slug": "west-virginia",
    "city": "West Virginia",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in West Virginia | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for West Virginia startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for West Virginia startups",
      "titleStart": "We Help West Virginia Startups Build a",
      "text": `A complete growth marketing team for West Virginia founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "West Virginia, USA",
      "title": "Built for West Virginia's startup scene",
      "text": "West Virginia's startup scene is growing fast in Charleston, Morgantown and Huntington. That means more competition for every customer and every click. We help West Virginia founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in West Virginia",
          "text": "Local SEO and Google Business Profile so customers searching in Charleston, Morgantown and Huntington find you before your competitors."
        },
        {
          "title": "Ads aimed at West Virginia",
          "text": "Google and Meta campaigns targeted at West Virginia, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Eastern Time, so we work around your day, not ours."
        },
        {
          "title": "Made for energy and more",
          "text": "Messaging and campaigns shaped for buyers in energy, healthcare and manufacturing, the industries driving West Virginia's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in West Virginia?",
      "a": "No. We work with startups across the US and worldwide. For West Virginia founders we add local SEO, West Virginia-targeted ads and calls in Eastern Time."
    }
  },
  {
    "slug": "wisconsin",
    "city": "Wisconsin",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Wisconsin | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Wisconsin startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Wisconsin startups",
      "titleStart": "We Help Wisconsin Startups Build a",
      "text": `A complete growth marketing team for Wisconsin founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Wisconsin, USA",
      "title": "Growth marketing for Wisconsin founders",
      "text": "Founders across Wisconsin, in Milwaukee, Madison and Green Bay, are building in healthcare IT, manufacturing and food brands and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in Wisconsin",
          "text": "Local SEO and Google Business Profile so customers searching in Milwaukee, Madison and Green Bay find you before your competitors."
        },
        {
          "title": "Ads aimed at Wisconsin",
          "text": "Google and Meta campaigns targeted at Wisconsin, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Central Time, so we work around your day, not ours."
        },
        {
          "title": "Made for healthcare IT and more",
          "text": "Messaging and campaigns shaped for buyers in healthcare IT, manufacturing and food brands, the industries driving Wisconsin's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Wisconsin?",
      "a": "No. We work with startups across the US and worldwide. For Wisconsin founders we add local SEO, Wisconsin-targeted ads and calls in Central Time."
    }
  },
  {
    "slug": "wyoming",
    "city": "Wyoming",
    "region": "USA",
    "seo": {
      "title": `Startup Marketing Agency in Wyoming | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Wyoming startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Wyoming startups",
      "titleStart": "We Help Wyoming Startups Build a",
      "text": `A complete growth marketing team for Wyoming founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Wyoming, USA",
      "title": "Your growth team for Wyoming",
      "text": "Whether you're building in Cheyenne, Jackson or Casper, winning customers in Wyoming takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in Wyoming",
          "text": "Local SEO and Google Business Profile so customers searching in Cheyenne, Jackson and Casper find you before your competitors."
        },
        {
          "title": "Ads aimed at Wyoming",
          "text": "Google and Meta campaigns targeted at Wyoming, the US or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in Mountain Time, so we work around your day, not ours."
        },
        {
          "title": "Made for energy and more",
          "text": "Messaging and campaigns shaped for buyers in energy, tourism and crypto, the industries driving Wyoming's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Wyoming?",
      "a": "No. We work with startups across the US and worldwide. For Wyoming founders we add local SEO, Wyoming-targeted ads and calls in Mountain Time."
    }
  },
  {
    "slug": "england",
    "city": "England",
    "region": "United Kingdom",
    "seo": {
      "title": `Startup Marketing Agency in England | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for England startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for England startups",
      "titleStart": "We Help England Startups Build a",
      "text": `A complete growth marketing team for England founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "England, United Kingdom",
      "title": "Growth marketing for England founders",
      "text": "Founders across England, in London, Manchester, Birmingham, Leeds and Bristol, are building in fintech, e-commerce and AI and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in England",
          "text": "Local SEO and Google Business Profile so customers searching in London, Manchester, Birmingham, Leeds and Bristol find you before your competitors."
        },
        {
          "title": "Ads aimed at England",
          "text": "Google and Meta campaigns targeted at England, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, e-commerce and AI, the industries driving England's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in England?",
      "a": "No. We work with startups across the UK and worldwide. For England founders we add local SEO, England-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "scotland",
    "city": "Scotland",
    "region": "United Kingdom",
    "seo": {
      "title": `Startup Marketing Agency in Scotland | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Scotland startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Scotland startups",
      "titleStart": "We Help Scotland Startups Build a",
      "text": `A complete growth marketing team for Scotland founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Scotland, United Kingdom",
      "title": "Your growth team for Scotland",
      "text": "Whether you're building in Edinburgh, Glasgow, Aberdeen or Dundee, winning customers in Scotland takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in Scotland",
          "text": "Local SEO and Google Business Profile so customers searching in Edinburgh, Glasgow, Aberdeen and Dundee find you before your competitors."
        },
        {
          "title": "Ads aimed at Scotland",
          "text": "Google and Meta campaigns targeted at Scotland, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, energy and gaming, the industries driving Scotland's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Scotland?",
      "a": "No. We work with startups across the UK and worldwide. For Scotland founders we add local SEO, Scotland-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "wales",
    "city": "Wales",
    "region": "United Kingdom",
    "seo": {
      "title": `Startup Marketing Agency in Wales | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Wales startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Wales startups",
      "titleStart": "We Help Wales Startups Build a",
      "text": `A complete growth marketing team for Wales founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Wales, United Kingdom",
      "title": "Helping Wales startups win customers",
      "text": "Across Cardiff, Swansea and Newport, Wales startups in fintech, creative industries and semiconductors need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Wales",
          "text": "Local SEO and Google Business Profile so customers searching in Cardiff, Swansea and Newport find you before your competitors."
        },
        {
          "title": "Ads aimed at Wales",
          "text": "Google and Meta campaigns targeted at Wales, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, creative industries and semiconductors, the industries driving Wales's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Wales?",
      "a": "No. We work with startups across the UK and worldwide. For Wales founders we add local SEO, Wales-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "northern-ireland",
    "city": "Northern Ireland",
    "region": "United Kingdom",
    "seo": {
      "title": `Startup Marketing Agency in Northern Ireland | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Northern Ireland startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Northern Ireland startups",
      "titleStart": "We Help Northern Ireland Startups Build a",
      "text": `A complete growth marketing team for Northern Ireland founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Northern Ireland, United Kingdom",
      "title": "Built for Northern Ireland's startup scene",
      "text": "Northern Ireland's startup scene is growing fast in Belfast, Derry~Londonderry and Lisburn. That means more competition for every customer and every click. We help Northern Ireland founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in Northern Ireland",
          "text": "Local SEO and Google Business Profile so customers searching in Belfast, Derry~Londonderry and Lisburn find you before your competitors."
        },
        {
          "title": "Ads aimed at Northern Ireland",
          "text": "Google and Meta campaigns targeted at Northern Ireland, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for cybersecurity and more",
          "text": "Messaging and campaigns shaped for buyers in cybersecurity, fintech and software, the industries driving Northern Ireland's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Northern Ireland?",
      "a": "No. We work with startups across the UK and worldwide. For Northern Ireland founders we add local SEO, Northern Ireland-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "london",
    "city": "London",
    "region": "England",
    "seo": {
      "title": `Startup Marketing Agency in London | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for London startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for London startups",
      "titleStart": "We Help London Startups Build a",
      "text": `A complete growth marketing team for London founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "London, England",
      "title": "Your growth team for London",
      "text": "Whether you're building in Shoreditch, Canary Wharf or King's Cross, winning customers in London takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in London",
          "text": "Local SEO and Google Business Profile so customers searching in Shoreditch, Canary Wharf and King's Cross find you before your competitors."
        },
        {
          "title": "Ads aimed at London",
          "text": "Google and Meta campaigns targeted at London, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, AI and e-commerce, the industries driving London's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in London?",
      "a": "No. We work with startups across the UK and worldwide. For London founders we add local SEO, London-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "manchester",
    "city": "Manchester",
    "region": "England",
    "seo": {
      "title": `Startup Marketing Agency in Manchester | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Manchester startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Manchester startups",
      "titleStart": "We Help Manchester Startups Build a",
      "text": `A complete growth marketing team for Manchester founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Manchester, England",
      "title": "Helping Manchester startups win customers",
      "text": "Across MediaCity, Northern Quarter and Spinningfields, Manchester startups in digital media, e-commerce and health tech need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Manchester",
          "text": "Local SEO and Google Business Profile so customers searching in MediaCity, Northern Quarter and Spinningfields find you before your competitors."
        },
        {
          "title": "Ads aimed at Manchester",
          "text": "Google and Meta campaigns targeted at Manchester, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for digital media and more",
          "text": "Messaging and campaigns shaped for buyers in digital media, e-commerce and health tech, the industries driving Manchester's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Manchester?",
      "a": "No. We work with startups across the UK and worldwide. For Manchester founders we add local SEO, Manchester-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "birmingham",
    "city": "Birmingham",
    "region": "England",
    "seo": {
      "title": `Startup Marketing Agency in Birmingham | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Birmingham startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Birmingham startups",
      "titleStart": "We Help Birmingham Startups Build a",
      "text": `A complete growth marketing team for Birmingham founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Birmingham, England",
      "title": "Built for Birmingham's startup scene",
      "text": "Birmingham's startup scene is growing fast in the city centre, Digbeth and Jewellery Quarter. That means more competition for every customer and every click. We help Birmingham founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in Birmingham",
          "text": "Local SEO and Google Business Profile so customers searching in the city centre, Digbeth and Jewellery Quarter find you before your competitors."
        },
        {
          "title": "Ads aimed at Birmingham",
          "text": "Google and Meta campaigns targeted at Birmingham, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, manufacturing and health tech, the industries driving Birmingham's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Birmingham?",
      "a": "No. We work with startups across the UK and worldwide. For Birmingham founders we add local SEO, Birmingham-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "bristol",
    "city": "Bristol",
    "region": "England",
    "seo": {
      "title": `Startup Marketing Agency in Bristol | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Bristol startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Bristol startups",
      "titleStart": "We Help Bristol Startups Build a",
      "text": `A complete growth marketing team for Bristol founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Bristol, England",
      "title": "Growth marketing for Bristol founders",
      "text": "Founders across Bristol, in Temple Quarter, Harbourside and Clifton, are building in aerospace, creative tech and cleantech and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in Bristol",
          "text": "Local SEO and Google Business Profile so customers searching in Temple Quarter, Harbourside and Clifton find you before your competitors."
        },
        {
          "title": "Ads aimed at Bristol",
          "text": "Google and Meta campaigns targeted at Bristol, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for aerospace and more",
          "text": "Messaging and campaigns shaped for buyers in aerospace, creative tech and cleantech, the industries driving Bristol's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Bristol?",
      "a": "No. We work with startups across the UK and worldwide. For Bristol founders we add local SEO, Bristol-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "leeds",
    "city": "Leeds",
    "region": "England",
    "seo": {
      "title": `Startup Marketing Agency in Leeds | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Leeds startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Leeds startups",
      "titleStart": "We Help Leeds Startups Build a",
      "text": `A complete growth marketing team for Leeds founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Leeds, England",
      "title": "Your growth team for Leeds",
      "text": "Whether you're building in the city centre, Holbeck or Headingley, winning customers in Leeds takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in Leeds",
          "text": "Local SEO and Google Business Profile so customers searching in the city centre, Holbeck and Headingley find you before your competitors."
        },
        {
          "title": "Ads aimed at Leeds",
          "text": "Google and Meta campaigns targeted at Leeds, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, health tech and digital, the industries driving Leeds's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Leeds?",
      "a": "No. We work with startups across the UK and worldwide. For Leeds founders we add local SEO, Leeds-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "cambridge",
    "city": "Cambridge",
    "region": "England",
    "seo": {
      "title": `Startup Marketing Agency in Cambridge | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Cambridge startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Cambridge startups",
      "titleStart": "We Help Cambridge Startups Build a",
      "text": `A complete growth marketing team for Cambridge founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Cambridge, England",
      "title": "Helping Cambridge startups win customers",
      "text": "Across Cambridge Science Park, the city centre and Cambridge Biomedical Campus, Cambridge startups in deep tech, life sciences and AI need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Cambridge",
          "text": "Local SEO and Google Business Profile so customers searching in Cambridge Science Park, the city centre and Cambridge Biomedical Campus find you before your competitors."
        },
        {
          "title": "Ads aimed at Cambridge",
          "text": "Google and Meta campaigns targeted at Cambridge, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for deep tech and more",
          "text": "Messaging and campaigns shaped for buyers in deep tech, life sciences and AI, the industries driving Cambridge's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Cambridge?",
      "a": "No. We work with startups across the UK and worldwide. For Cambridge founders we add local SEO, Cambridge-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "oxford",
    "city": "Oxford",
    "region": "England",
    "seo": {
      "title": `Startup Marketing Agency in Oxford | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Oxford startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Oxford startups",
      "titleStart": "We Help Oxford Startups Build a",
      "text": `A complete growth marketing team for Oxford founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Oxford, England",
      "title": "Built for Oxford's startup scene",
      "text": "Oxford's startup scene is growing fast in the city centre, Harwell and Oxford Science Park. That means more competition for every customer and every click. We help Oxford founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in Oxford",
          "text": "Local SEO and Google Business Profile so customers searching in the city centre, Harwell and Oxford Science Park find you before your competitors."
        },
        {
          "title": "Ads aimed at Oxford",
          "text": "Google and Meta campaigns targeted at Oxford, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for biotech and more",
          "text": "Messaging and campaigns shaped for buyers in biotech, AI and edtech, the industries driving Oxford's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Oxford?",
      "a": "No. We work with startups across the UK and worldwide. For Oxford founders we add local SEO, Oxford-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "newcastle",
    "city": "Newcastle",
    "region": "England",
    "seo": {
      "title": `Startup Marketing Agency in Newcastle | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Newcastle startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Newcastle startups",
      "titleStart": "We Help Newcastle Startups Build a",
      "text": `A complete growth marketing team for Newcastle founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Newcastle, England",
      "title": "Growth marketing for Newcastle founders",
      "text": "Founders across Newcastle, in the Quayside, Ouseburn and the city centre, are building in gaming, software and energy and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in Newcastle",
          "text": "Local SEO and Google Business Profile so customers searching in the Quayside, Ouseburn and the city centre find you before your competitors."
        },
        {
          "title": "Ads aimed at Newcastle",
          "text": "Google and Meta campaigns targeted at Newcastle, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for gaming and more",
          "text": "Messaging and campaigns shaped for buyers in gaming, software and energy, the industries driving Newcastle's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Newcastle?",
      "a": "No. We work with startups across the UK and worldwide. For Newcastle founders we add local SEO, Newcastle-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "edinburgh",
    "city": "Edinburgh",
    "region": "Scotland",
    "seo": {
      "title": `Startup Marketing Agency in Edinburgh | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Edinburgh startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Edinburgh startups",
      "titleStart": "We Help Edinburgh Startups Build a",
      "text": `A complete growth marketing team for Edinburgh founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Edinburgh, Scotland",
      "title": "Your growth team for Edinburgh",
      "text": "Whether you're building in the Old Town, Leith or the city centre, winning customers in Edinburgh takes more than a great product. We plan, launch and run the marketing so your team can focus on building.",
      "points": [
        {
          "title": "Found first in Edinburgh",
          "text": "Local SEO and Google Business Profile so customers searching in the Old Town, Leith and the city centre find you before your competitors."
        },
        {
          "title": "Ads aimed at Edinburgh",
          "text": "Google and Meta campaigns targeted at Edinburgh, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, data and gaming, the industries driving Edinburgh's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Edinburgh?",
      "a": "No. We work with startups across the UK and worldwide. For Edinburgh founders we add local SEO, Edinburgh-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "glasgow",
    "city": "Glasgow",
    "region": "Scotland",
    "seo": {
      "title": `Startup Marketing Agency in Glasgow | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Glasgow startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Glasgow startups",
      "titleStart": "We Help Glasgow Startups Build a",
      "text": `A complete growth marketing team for Glasgow founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Glasgow, Scotland",
      "title": "Helping Glasgow startups win customers",
      "text": "Across the Merchant City, the West End and the city centre, Glasgow startups in engineering, space tech and creative industries need marketing that works from month one. That's what we build, without onboarding fees or long contracts.",
      "points": [
        {
          "title": "Found first in Glasgow",
          "text": "Local SEO and Google Business Profile so customers searching in the Merchant City, the West End and the city centre find you before your competitors."
        },
        {
          "title": "Ads aimed at Glasgow",
          "text": "Google and Meta campaigns targeted at Glasgow, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for engineering and more",
          "text": "Messaging and campaigns shaped for buyers in engineering, space tech and creative industries, the industries driving Glasgow's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Glasgow?",
      "a": "No. We work with startups across the UK and worldwide. For Glasgow founders we add local SEO, Glasgow-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "cardiff",
    "city": "Cardiff",
    "region": "Wales",
    "seo": {
      "title": `Startup Marketing Agency in Cardiff | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Cardiff startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Cardiff startups",
      "titleStart": "We Help Cardiff Startups Build a",
      "text": `A complete growth marketing team for Cardiff founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Cardiff, Wales",
      "title": "Built for Cardiff's startup scene",
      "text": "Cardiff's startup scene is growing fast in Cardiff Bay, the city centre and Roath. That means more competition for every customer and every click. We help Cardiff founders stand out and grow without paying big-agency prices.",
      "points": [
        {
          "title": "Found first in Cardiff",
          "text": "Local SEO and Google Business Profile so customers searching in Cardiff Bay, the city centre and Roath find you before your competitors."
        },
        {
          "title": "Ads aimed at Cardiff",
          "text": "Google and Meta campaigns targeted at Cardiff, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for fintech and more",
          "text": "Messaging and campaigns shaped for buyers in fintech, creative industries and semiconductors, the industries driving Cardiff's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Cardiff?",
      "a": "No. We work with startups across the UK and worldwide. For Cardiff founders we add local SEO, Cardiff-targeted ads and calls in UK time (GMT/BST)."
    }
  },
  {
    "slug": "belfast",
    "city": "Belfast",
    "region": "Northern Ireland",
    "seo": {
      "title": `Startup Marketing Agency in Belfast | From $${STARTER_PRICE}/month | MSK Editors`,
      "description": `Growth marketing for Belfast startups: strategy, content, SEO, Google & Meta ads and lead generation from $${STARTER_PRICE}/month. No onboarding fee, no yearly contract.`
    },
    "hero": {
      "eyebrow": "Growth marketing for Belfast startups",
      "titleStart": "We Help Belfast Startups Build a",
      "text": `A complete growth marketing team for Belfast founders covering strategy, content, SEO, paid advertising and lead generation, all under one roof, with plans starting at just $${STARTER_PRICE}/month.`
    },
    "local": {
      "eyebrow": "Belfast, Northern Ireland",
      "title": "Growth marketing for Belfast founders",
      "text": "Founders across Belfast, in the Titanic Quarter, the Cathedral Quarter and the city centre, are building in cybersecurity, fintech and software and more. We give them a full growth team at a price that fits an early-stage budget.",
      "points": [
        {
          "title": "Found first in Belfast",
          "text": "Local SEO and Google Business Profile so customers searching in the Titanic Quarter, the Cathedral Quarter and the city centre find you before your competitors."
        },
        {
          "title": "Ads aimed at Belfast",
          "text": "Google and Meta campaigns targeted at Belfast, the UK or worldwide, depending on where your customers are."
        },
        {
          "title": "Your time zone",
          "text": "Calls and updates scheduled in UK time (GMT/BST), so we work around your day, not ours."
        },
        {
          "title": "Made for cybersecurity and more",
          "text": "Messaging and campaigns shaped for buyers in cybersecurity, fintech and software, the industries driving Belfast's startup growth."
        }
      ],
      "links": []
    },
    "faq": {
      "q": "Do you only work with startups in Belfast?",
      "a": "No. We work with startups across the UK and worldwide. For Belfast founders we add local SEO, Belfast-targeted ads and calls in UK time (GMT/BST)."
    }
  }
];
