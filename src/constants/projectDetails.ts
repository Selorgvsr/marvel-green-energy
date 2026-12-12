// Generated from the handoff's projects-data.js: detail-page content for each project, keyed by slug.
// Image paths are relative to src/assets and resolved with imageUrl().

export interface ProjectPhoto {
  src: string;
  /** "Illustration · …" for brand drawings, otherwise the photographer and licence. */
  credit: string;
}

export interface ProjectDetail {
  hero: string;
  intro: string;
  summary: string[];
  sections: Array<{ title: string; text: string }>;
  facts: Array<{ value: string; label: string }>;
  gallery: ProjectPhoto[];
}

/** Named images used by the detail and category pages. */
export const STORY_IMAGES = {
  "indFabrik": "images/solar/eglo.webp",
  "spinning": "images/site/nflv.webp",
  "elecSub": "images/battery/elecSub.webp",
  "iitm": "images/solar/iitm.webp",
  "itpl": "images/site/itpl.webp",
  "bess": "images/drawings/battery-store.webp",
  "aston": "images/solar/aston.webp",
  "substationYard": "images/drawings/substation-yard.webp",
  "agriRows": "images/solar/cazri2.webp",
  "server": "images/site/server.webp"
} as const;

export type StoryImageKey = keyof typeof STORY_IMAGES;

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  "automotive-plant": {
    "hero": "images/solar/sustain.webp",
    "intro": "A 2.5 MW rooftop solar plant on an automotive manufacturing facility in Chennai, generating 3.8 million kWh of clean power a year where it is used.",
    "summary": [
      "Chennai is one of India's largest automotive manufacturing centres, and car plants run energy-intensive lines through the working day. Automotive Plant puts that demand together with supply: 2.5 MW of solar on the factory's own roof, producing power on site during the hours the plant needs it most.",
      "Power generated on the roof is consumed inside the facility first, reducing what the plant draws from the grid. Surplus generation can be stored in battery storage and supplied back to the government grid or to other clients."
    ],
    "sections": [
      {
        "title": "Rooftop, not farmland",
        "text": "Industrial roofs are large, flat and unshaded, which makes them well suited to solar. Using the roof means no additional land is needed for the plant."
      }
    ],
    "facts": [
      {
        "value": "2.5 MW",
        "label": "Installed capacity"
      },
      {
        "value": "3.8M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,520",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "17.4%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/solar/sustain.webp",
        "credit": "Wikieditor11221 · CC BY-SA 4.0"
      },
      {
        "src": "images/drawings/automotive-plant-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/automotive-plant-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/automotive-plant-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "logistics-park": {
    "hero": "images/drawings/logistics-park-1.webp",
    "intro": "5.2 MW of solar across the warehouse roofs of a logistics park in Pune, generating 7.5 million kWh a year.",
    "summary": [
      "Pune and its surrounding industrial belt are among Maharashtra's largest manufacturing and warehousing regions. Warehouses here have long, uninterrupted roofs that are ideal for solar.",
      "Logistics Park spreads 5.2 MW of panels across those roofs. The power runs the park's lighting, material handling, cold storage and offices during the day, and is the largest of our three industrial building projects."
    ],
    "sections": [
      {
        "title": "Built around operations",
        "text": "Rooftop solar is installed without taking warehouse floor space or yard area, so operations continue during installation and after commissioning."
      }
    ],
    "facts": [
      {
        "value": "5.2 MW",
        "label": "Installed capacity"
      },
      {
        "value": "7.5M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,442",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "16.5%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/logistics-park-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/logistics-park-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/logistics-park-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/logistics-park-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "textile-mill-rooftop": {
    "hero": "images/drawings/textile-mill-rooftop-1.webp",
    "intro": "A 3.4 MW rooftop solar plant on a textile mill in Coimbatore, generating 5.0 million kWh of clean power a year.",
    "summary": [
      "Coimbatore is one of India's best-known textile centres, often called the Manchester of South India. Spinning and weaving mills run machinery for long shifts, and electricity is one of their largest operating costs.",
      "Textile Mill Rooftop uses the mill's own roof to generate 3.4 MW of solar power. The plant produces 5.0 million kWh a year, consumed by the mill during the day."
    ],
    "sections": [
      {
        "title": "Steady daytime load",
        "text": "Mills draw a steady load during daylight hours, so most of the solar generation is used directly on site without needing to be exported."
      }
    ],
    "facts": [
      {
        "value": "3.4 MW",
        "label": "Installed capacity"
      },
      {
        "value": "5.0M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,471",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "16.8%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/textile-mill-rooftop-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/textile-mill-rooftop-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/textile-mill-rooftop-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/textile-mill-rooftop-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "city-center-mall": {
    "hero": "images/drawings/city-center-mall-1.webp",
    "intro": "1.2 MW of rooftop solar on a commercial building in Delhi NCR, generating 1.8 million kWh a year.",
    "summary": [
      "Commercial buildings in Delhi NCR carry heavy daytime loads from cooling, lighting and escalators, especially through the long summer. That demand peaks during the same hours solar generation is highest.",
      "City Center Mall generates 1.2 MW of solar on the building's roof. The power is used inside the building first, cutting daytime grid demand."
    ],
    "sections": [
      {
        "title": "Solar next to demand",
        "text": "Generating on the roof of the building that uses the power avoids transmission losses and makes use of roof space that would otherwise stay empty."
      }
    ],
    "facts": [
      {
        "value": "1.2 MW",
        "label": "Installed capacity"
      },
      {
        "value": "1.8M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,500",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "17.1%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/city-center-mall-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/city-center-mall-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/city-center-mall-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/city-center-mall-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "green-residency": {
    "hero": "images/solar/mehsana.webp",
    "intro": "480 kW of rooftop solar serving 120 homes in a residential community in Hyderabad.",
    "summary": [
      "Green Residency brings rooftop solar to a residential community in Hyderabad. 480 kW of panels across the community's roofs supply 120 homes, about 4 kW of solar capacity per home.",
      "Generation on the roofs covers common-area loads and household daytime use. Residents use clean power generated on their own buildings."
    ],
    "sections": [
      {
        "title": "Shared rooftop generation",
        "text": "Pooling roofs across the community lets one plant serve every home, including homes without their own usable roof area."
      },
      {
        "title": "Part of our building portfolio",
        "text": "Green Residency sits alongside City Center Mall in our Office Building category of rooftop projects on non-industrial buildings."
      }
    ],
    "facts": [
      {
        "value": "480 kW",
        "label": "Installed capacity"
      },
      {
        "value": "120 homes",
        "label": "Homes served"
      },
      {
        "value": "4 kW",
        "label": "Solar capacity per home"
      }
    ],
    "gallery": [
      {
        "src": "images/solar/mehsana.webp",
        "credit": "Nizil Shah · CC BY-SA 4.0"
      },
      {
        "src": "images/drawings/green-residency-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/green-residency-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/green-residency-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "thoothukudi-solar-park": {
    "hero": "images/solar/aston115.webp",
    "intro": "Our largest project: a 250 MW open-land solar park in Tamil Nadu generating 450 million kWh of clean power a year.",
    "summary": [
      "Thoothukudi Solar Park is a utility-scale solar plant on open land in Thoothukudi district, on Tamil Nadu's southern coast. The entire site is used for solar power generation.",
      "At 250 MW it is the largest project in our portfolio. It generates 450 million kWh a year, a specific yield of about 1,800 kWh per kW of capacity, reflecting the strong solar resource of southern Tamil Nadu.",
      "Power from the park is stored in battery storage and supplied to the government grid or directly to clients, including data centers, government bodies and industries."
    ],
    "sections": [
      {
        "title": "One of India's leading renewable states",
        "text": "Tamil Nadu has one of India's largest installed renewable energy capacities across wind and solar, and a strong grid network for transmitting clean power to industry."
      }
    ],
    "facts": [
      {
        "value": "250 MW",
        "label": "Installed capacity"
      },
      {
        "value": "450M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,800",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "20.5%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/solar/aston115.webp",
        "credit": "Citizenmj · CC BY-SA 3.0"
      },
      {
        "src": "images/drawings/thoothukudi-solar-park-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/thoothukudi-solar-park-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/thoothukudi-solar-park-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "open-access-cluster": {
    "hero": "images/solar/karB.webp",
    "intro": "A 180 MW cluster of open-land solar plants in Karnataka, generating 320 million kWh a year for open access buyers.",
    "summary": [
      "Karnataka is among India's leading states for installed solar capacity and home to Pavagada, one of the world's largest solar parks. Open Access Cluster adds 180 MW of open-land solar in the state.",
      "Under open access, large consumers buy power directly from a generator rather than only from the local distribution company. The cluster supplies 320 million kWh a year to buyers through this route, alongside supply to the government grid.",
      "As with all our open-land projects, the entire site is used for solar power generation."
    ],
    "sections": [
      {
        "title": "Built for corporate buyers",
        "text": "Open access lets data centers, factories and large businesses contract clean power from a specific project. Buyers can use it as captive power or to meet their Renewable Energy Obligation."
      }
    ],
    "facts": [
      {
        "value": "180 MW",
        "label": "Installed capacity"
      },
      {
        "value": "320M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,778",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "20.3%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/solar/karB.webp",
        "credit": "Thomas Lloyd Group · CC BY-SA 4.0"
      },
      {
        "src": "images/drawings/open-access-cluster-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/open-access-cluster-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/open-access-cluster-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "highlands-agri-solar": {
    "hero": "images/drawings/highlands-agri-solar-1.webp",
    "intro": "60 MW of agrivoltaic solar on 900 acres in Maharashtra, where crops are grown beneath raised panels.",
    "summary": [
      "Highlands Agri-Solar combines solar power and agriculture on the same land. Panels are mounted on raised structures, leaving room for crops to be grown and farmed beneath and between the rows.",
      "The site covers 900 acres with 60 MW of capacity, about 15 acres per MW. The land keeps producing food while it also produces clean power."
    ],
    "sections": [
      {
        "title": "Two harvests from one site",
        "text": "Agrivoltaics avoids the choice between farmland and solar land. Partial shade from the panels can also reduce heat stress on crops and water loss from the soil."
      }
    ],
    "facts": [
      {
        "value": "60 MW",
        "label": "Installed capacity"
      },
      {
        "value": "900 acres",
        "label": "Land area"
      },
      {
        "value": "15 acres",
        "label": "Land per MW"
      },
      {
        "value": "2 uses",
        "label": "Crops beneath panels and solar generation on the same land"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/highlands-agri-solar-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/highlands-agri-solar-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/highlands-agri-solar-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/highlands-agri-solar-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "grazing-solar-farm": {
    "hero": "images/drawings/grazing-solar-farm-1.webp",
    "intro": "35 MW of solar on 520 acres of grazing land in Karnataka, shared with livestock.",
    "summary": [
      "Grazing Solar Farm is an agrivoltaic project where the land beneath the panels supports grazing. Sheep and goats graze the vegetation around and under the arrays.",
      "The farm has 35 MW of capacity across 520 acres, about 15 acres per MW, and is our second agrivoltaics project after Highlands Agri-Solar."
    ],
    "sections": [
      {
        "title": "Livestock as land managers",
        "text": "Grazing keeps vegetation under control naturally, reducing the need for mowing and herbicides, while the land continues to support local livestock farming."
      },
      {
        "title": "Karnataka's solar base",
        "text": "Karnataka has some of India's largest installed solar capacity, with strong irradiance across its interior plateau."
      }
    ],
    "facts": [
      {
        "value": "35 MW",
        "label": "Installed capacity"
      },
      {
        "value": "520 acres",
        "label": "Land area"
      },
      {
        "value": "14.9 acres",
        "label": "Land per MW"
      },
      {
        "value": "2 uses",
        "label": "Grazing beneath panels and solar generation on the same land"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/grazing-solar-farm-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/grazing-solar-farm-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/grazing-solar-farm-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/grazing-solar-farm-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "grid-battery-project": {
    "hero": "images/drawings/grid-battery-project-1.webp",
    "intro": "A 100 MW / 400 MWh battery storage system in Gujarat that stores solar power and supplies it to the government grid.",
    "summary": [
      "Grid Battery Project stores solar power and releases it to the government grid when it is needed. It can deliver 100 MW for four hours from a full charge, a total of 400 MWh.",
      "Four hours of storage shifts midday solar into the evening, when demand on the grid peaks and solar generation has stopped."
    ],
    "sections": [
      {
        "title": "Why Gujarat",
        "text": "Gujarat is one of India's leading renewable energy states, home to the Khavda renewable energy park in Kutch. Storage supports the grid in absorbing that growing solar output."
      },
      {
        "title": "Delivery route",
        "text": "Stored power is transported to the government grid and supplied. It is the largest of our three battery storage projects by power rating."
      }
    ],
    "facts": [
      {
        "value": "100 MW",
        "label": "Power rating"
      },
      {
        "value": "400 MWh",
        "label": "Storage capacity"
      },
      {
        "value": "4 hours",
        "label": "Duration at full power"
      },
      {
        "value": "Government grid",
        "label": "Delivery route"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/grid-battery-project-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/grid-battery-project-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/grid-battery-project-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/grid-battery-project-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "solar-plus-storage-park": {
    "hero": "images/drawings/solar-plus-storage-park-1.webp",
    "intro": "150 MW of solar paired with 300 MWh of battery storage in Rajasthan, producing and storing power on one site.",
    "summary": [
      "Solar-Plus-Storage Park combines generation and storage on one site in Rajasthan. 150 MW of solar charges 300 MWh of battery storage, two hours of storage at full solar output.",
      "Rajasthan leads India in installed solar capacity, with some of the country's highest solar irradiance across the Thar Desert. Pairing solar with storage on site lets the park keep supplying power after sunset."
    ],
    "sections": [
      {
        "title": "Generation and storage together",
        "text": "Co-locating storage with solar shares the grid connection and the site, and lets the park supply firm, scheduled power instead of daytime-only generation."
      },
      {
        "title": "Delivery route",
        "text": "Power from the park is supplied to the government grid or directly to clients."
      }
    ],
    "facts": [
      {
        "value": "150 MW solar",
        "label": "Solar capacity"
      },
      {
        "value": "300 MWh",
        "label": "Storage capacity"
      },
      {
        "value": "2 hours",
        "label": "Storage at full solar output"
      },
      {
        "value": "Grid or direct to clients",
        "label": "Delivery route"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/solar-plus-storage-park-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/solar-plus-storage-park-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/solar-plus-storage-park-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/solar-plus-storage-park-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "industrial-backup-bess": {
    "hero": "images/drawings/industrial-backup-bess-1.webp",
    "intro": "A 10 MW / 40 MWh battery energy storage system providing backup power for industry in Maharashtra.",
    "summary": [
      "Industrial Backup BESS gives industrial clients a reliable supply of stored solar power. It can deliver 10 MW for four hours from a full charge, a total of 40 MWh.",
      "For factories and industries, a grid outage stops production lines. Stored power covers outages and peak demand periods so operations keep running."
    ],
    "sections": [
      {
        "title": "Delivered directly to clients",
        "text": "This is our direct-to-client storage model: battery storage supplied to the client's site, serving data centers, factories and industries."
      },
      {
        "title": "Part of a stored-power network",
        "text": "Together with Grid Battery Project and Solar-Plus-Storage Park, it makes up 740 MWh of battery storage in our portfolio."
      }
    ],
    "facts": [
      {
        "value": "10 MW",
        "label": "Power rating"
      },
      {
        "value": "40 MWh",
        "label": "Storage capacity"
      },
      {
        "value": "4 hours",
        "label": "Duration at full power"
      },
      {
        "value": "Direct to clients",
        "label": "Delivery route"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/industrial-backup-bess-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/industrial-backup-bess-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/industrial-backup-bess-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/industrial-backup-bess-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "engineering-works-rooftop": {
    "hero": "images/drawings/engineering-works-rooftop-1.webp",
    "intro": "4 MW of rooftop solar on an engineering works in Vapi, generating 5.8 million kWh of clean power a year.",
    "summary": [
      "Engineering Works Rooftop puts solar on the roofs of an engineering works in Vapi, Gujarat. The power runs production during the day, when demand is highest.",
      "The plant has 4 MW of capacity and generates 5.8 million kWh a year. Surplus power is stored in battery storage or supplied to the grid."
    ],
    "sections": [
      {
        "title": "No extra land",
        "text": "Using the roof means no additional land is needed, and operations continue during installation."
      }
    ],
    "facts": [
      {
        "value": "4 MW",
        "label": "Installed capacity"
      },
      {
        "value": "5.8M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,450",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "165.5%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/engineering-works-rooftop-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/engineering-works-rooftop-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/engineering-works-rooftop-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/engineering-works-rooftop-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "doors-manufacturing-plant": {
    "hero": "images/drawings/doors-manufacturing-plant-1.webp",
    "intro": "2 MW of rooftop solar on a doors manufacturing plant in Hyderabad, generating 2.9 million kWh of clean power a year.",
    "summary": [
      "Doors Manufacturing Plant puts solar on the roofs of a doors manufacturing plant in Hyderabad, Telangana. The power runs production during the day, when demand is highest.",
      "The plant has 2 MW of capacity and generates 2.9 million kWh a year. Surplus power is stored in battery storage or supplied to the grid."
    ],
    "sections": [
      {
        "title": "No extra land",
        "text": "Using the roof means no additional land is needed, and operations continue during installation."
      }
    ],
    "facts": [
      {
        "value": "2 MW",
        "label": "Installed capacity"
      },
      {
        "value": "2.9M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,450",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "165.5%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/doors-manufacturing-plant-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/doors-manufacturing-plant-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/doors-manufacturing-plant-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/doors-manufacturing-plant-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "chemical-plant-rooftop": {
    "hero": "images/drawings/chemical-plant-rooftop-1.webp",
    "intro": "6 MW of rooftop solar on a chemical plant in Guna, generating 8.7 million kWh of clean power a year.",
    "summary": [
      "Chemical Plant Rooftop puts solar on the roofs of a chemical plant in Guna, Madhya Pradesh. The power runs production during the day, when demand is highest.",
      "The plant has 6 MW of capacity and generates 8.7 million kWh a year. Surplus power is stored in battery storage or supplied to the grid."
    ],
    "sections": [
      {
        "title": "No extra land",
        "text": "Using the roof means no additional land is needed, and operations continue during installation."
      }
    ],
    "facts": [
      {
        "value": "6 MW",
        "label": "Installed capacity"
      },
      {
        "value": "8.7M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,450",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "165.5%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/chemical-plant-rooftop-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/chemical-plant-rooftop-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/chemical-plant-rooftop-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/chemical-plant-rooftop-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "tech-campus-rooftop": {
    "hero": "images/solar/sgvu.webp",
    "intro": "1.5 MW of rooftop solar on a technology campus in Jaipur, generating 2.3 million kWh a year.",
    "summary": [
      "Tech Campus Rooftop uses the roofs of a technology campus in Jaipur, Rajasthan to generate solar power next to daytime demand.",
      "The 1.5 MW system generates 2.3 million kWh a year for lighting, cooling and IT, with surplus power stored or supplied to the grid."
    ],
    "sections": [
      {
        "title": "Power where it is used",
        "text": "Campus demand peaks during working hours, when solar generation is highest."
      }
    ],
    "facts": [
      {
        "value": "1.5 MW",
        "label": "Installed capacity"
      },
      {
        "value": "2.3M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,533",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "175.0%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/solar/sgvu.webp",
        "credit": "Jaipursharma · CC BY-SA 4.0"
      },
      {
        "src": "images/drawings/tech-campus-rooftop-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/tech-campus-rooftop-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/tech-campus-rooftop-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "university-rooftop": {
    "hero": "images/solar/periyar.webp",
    "intro": "800 kW of rooftop solar on a university campus in Salem, generating 1.1 million kWh a year.",
    "summary": [
      "University Rooftop uses the roofs of a university campus in Salem, Tamil Nadu to generate solar power next to daytime demand.",
      "The 800 kW system generates 1.1 million kWh a year for lighting, cooling and IT, with surplus power stored or supplied to the grid."
    ],
    "sections": [
      {
        "title": "Power where it is used",
        "text": "Campus demand peaks during working hours, when solar generation is highest."
      }
    ],
    "facts": [
      {
        "value": "800 kW",
        "label": "Installed capacity"
      },
      {
        "value": "1.1M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,438",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "164.1%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/solar/periyar.webp",
        "credit": "Thamizhpparithi Maari · CC BY-SA 4.0"
      },
      {
        "src": "images/drawings/university-rooftop-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/university-rooftop-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/university-rooftop-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "medical-campus-rooftop": {
    "hero": "images/solar/aiims.webp",
    "intro": "1 MW of rooftop solar on a medical campus in Kalyani, generating 1.3 million kWh a year.",
    "summary": [
      "Medical Campus Rooftop uses the roofs of a medical campus in Kalyani, West Bengal to generate solar power next to daytime demand.",
      "The 1 MW system generates 1.3 million kWh a year for lighting, cooling and IT, with surplus power stored or supplied to the grid."
    ],
    "sections": [
      {
        "title": "Power where it is used",
        "text": "Campus demand peaks during working hours, when solar generation is highest."
      }
    ],
    "facts": [
      {
        "value": "1 MW",
        "label": "Installed capacity"
      },
      {
        "value": "1.3M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,300",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "148.4%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/solar/aiims.webp",
        "credit": "খাঁ শুভেন্দু · CC BY-SA 4.0"
      },
      {
        "src": "images/drawings/medical-campus-rooftop-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/medical-campus-rooftop-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/medical-campus-rooftop-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "research-campus-solar": {
    "hero": "images/solar/npl.webp",
    "intro": "600 kW of rooftop solar on a research campus in New Delhi, generating 0.8 million kWh a year.",
    "summary": [
      "Research Campus Solar uses the roofs of a research campus in New Delhi, Delhi to generate solar power next to daytime demand.",
      "The 600 kW system generates 0.8 million kWh a year for lighting, cooling and IT, with surplus power stored or supplied to the grid."
    ],
    "sections": [
      {
        "title": "Power where it is used",
        "text": "Campus demand peaks during working hours, when solar generation is highest."
      }
    ],
    "facts": [
      {
        "value": "600 kW",
        "label": "Installed capacity"
      },
      {
        "value": "0.8M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,417",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "161.7%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/solar/npl.webp",
        "credit": "Shishirdasika · CC BY-SA 4.0"
      },
      {
        "src": "images/drawings/research-campus-solar-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/research-campus-solar-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/research-campus-solar-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "kutch-solar-park": {
    "hero": "images/solar/gmr.webp",
    "intro": "120 MW of ground-mounted solar across an entire site in Kutch, Gujarat, generating 210 million kWh a year.",
    "summary": [
      "Kutch Solar Park uses the whole site for solar power. Utility-scale arrays generate 210 million kWh a year.",
      "Power is stored in battery storage and supplied to the government grid or directly to clients."
    ],
    "sections": [
      {
        "title": "Utility scale",
        "text": "Large, contiguous land with strong sunlight supports generation at the scale data centers and industries need."
      }
    ],
    "facts": [
      {
        "value": "120 MW",
        "label": "Installed capacity"
      },
      {
        "value": "210M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,750",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "199.8%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/solar/gmr.webp",
        "credit": "Epagemakerwiki · CC BY-SA 4.0"
      },
      {
        "src": "images/drawings/kutch-solar-park-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/kutch-solar-park-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/kutch-solar-park-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "farm-solar-cluster": {
    "hero": "images/drawings/farm-solar-cluster-1.webp",
    "intro": "25 MW of solar on 380 acres of farmland near Nashik, Maharashtra, shared with crops.",
    "summary": [
      "Farm Solar Cluster is an agrivoltaic project. Raised panels share the land with crops, so the same land produces food and energy.",
      "The project has 25 MW across 380 acres, about 15.2 acres per MW."
    ],
    "sections": [
      {
        "title": "Two uses, one site",
        "text": "Shade from the panels reduces heat stress and water loss, and farmers earn extra income from electricity."
      },
      {
        "title": "Supply",
        "text": "Power is stored in battery storage and supplied to the government grid or directly to clients."
      }
    ],
    "facts": [
      {
        "value": "25 MW",
        "label": "Installed capacity"
      },
      {
        "value": "380 acres",
        "label": "Land area"
      },
      {
        "value": "15.2 acres",
        "label": "Land per MW"
      },
      {
        "value": "2 uses",
        "label": "Farming beneath panels and solar generation on the same land"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/farm-solar-cluster-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/farm-solar-cluster-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/farm-solar-cluster-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/farm-solar-cluster-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "deccan-solar-park": {
    "hero": "images/solar/tel.webp",
    "intro": "50 MW of ground-mounted solar across an entire site near Mahbubnagar, Telangana, generating 85 million kWh a year.",
    "summary": [
      "Deccan Solar Park uses the whole site for solar power. Utility-scale arrays generate 85 million kWh a year.",
      "Power is stored in battery storage and supplied to the government grid or directly to clients."
    ],
    "sections": [
      {
        "title": "Utility scale",
        "text": "Large, contiguous land with strong sunlight supports generation at the scale data centers and industries need."
      }
    ],
    "facts": [
      {
        "value": "50 MW",
        "label": "Installed capacity"
      },
      {
        "value": "85M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,700",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "194.1%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/solar/tel.webp",
        "credit": "Thomas Lloyd Group · CC BY-SA 4.0"
      },
      {
        "src": "images/drawings/deccan-solar-park-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/deccan-solar-park-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/deccan-solar-park-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "marathwada-solar-park": {
    "hero": "images/solar/maha.webp",
    "intro": "70 MW of ground-mounted solar across an entire site near Aurangabad, Maharashtra, generating 118 million kWh a year.",
    "summary": [
      "Marathwada Solar Park uses the whole site for solar power. Utility-scale arrays generate 118 million kWh a year.",
      "Power is stored in battery storage and supplied to the government grid or directly to clients."
    ],
    "sections": [
      {
        "title": "Utility scale",
        "text": "Large, contiguous land with strong sunlight supports generation at the scale data centers and industries need."
      }
    ],
    "facts": [
      {
        "value": "70 MW",
        "label": "Installed capacity"
      },
      {
        "value": "118M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,686",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "192.4%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/solar/maha.webp",
        "credit": "Thomas Lloyd Group · CC BY-SA 4.0"
      },
      {
        "src": "images/drawings/marathwada-solar-park-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/marathwada-solar-park-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/marathwada-solar-park-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "airport-solar-field": {
    "hero": "images/solar/cochin.webp",
    "intro": "40 MW of ground-mounted solar across an entire site near Kochi, Kerala, generating 52 million kWh a year.",
    "summary": [
      "Airport Solar Field uses the whole site for solar power. Utility-scale arrays generate 52 million kWh a year.",
      "Power is stored in battery storage and supplied to the government grid or directly to clients."
    ],
    "sections": [
      {
        "title": "Utility scale",
        "text": "Large, contiguous land with strong sunlight supports generation at the scale data centers and industries need."
      }
    ],
    "facts": [
      {
        "value": "40 MW",
        "label": "Installed capacity"
      },
      {
        "value": "52M kWh",
        "label": "Clean energy generated per year"
      },
      {
        "value": "1,300",
        "label": "kWh per kW per year (specific yield)"
      },
      {
        "value": "148.4%",
        "label": "Capacity utilisation factor"
      }
    ],
    "gallery": [
      {
        "src": "images/solar/cochin.webp",
        "credit": "Ranjithsiji · CC BY-SA 4.0"
      },
      {
        "src": "images/site/cochinB.webp",
        "credit": "Ranjithsiji · CC BY-SA 4.0"
      },
      {
        "src": "images/site/cochinC.webp",
        "credit": "Ranjithsiji · CC BY-SA 4.0"
      },
      {
        "src": "images/drawings/airport-solar-field-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "millet-agri-solar": {
    "hero": "images/drawings/millet-agri-solar-1.webp",
    "intro": "30 MW of solar on 450 acres of farmland near Tumakuru, Karnataka, shared with crops.",
    "summary": [
      "Millet Agri-Solar is an agrivoltaic project. Raised panels share the land with crops, so the same land produces food and energy.",
      "The project has 30 MW across 450 acres, about 15.0 acres per MW."
    ],
    "sections": [
      {
        "title": "Two uses, one site",
        "text": "Shade from the panels reduces heat stress and water loss, and farmers earn extra income from electricity."
      },
      {
        "title": "Supply",
        "text": "Power is stored in battery storage and supplied to the government grid or directly to clients."
      }
    ],
    "facts": [
      {
        "value": "30 MW",
        "label": "Installed capacity"
      },
      {
        "value": "450 acres",
        "label": "Land area"
      },
      {
        "value": "15.0 acres",
        "label": "Land per MW"
      },
      {
        "value": "2 uses",
        "label": "Farming beneath panels and solar generation on the same land"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/millet-agri-solar-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/millet-agri-solar-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/millet-agri-solar-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/millet-agri-solar-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "vegetable-agri-solar": {
    "hero": "images/drawings/vegetable-agri-solar-1.webp",
    "intro": "20 MW of solar on 300 acres of farmland near Anand, Gujarat, shared with crops.",
    "summary": [
      "Vegetable Agri-Solar is an agrivoltaic project. Raised panels share the land with crops, so the same land produces food and energy.",
      "The project has 20 MW across 300 acres, about 15.0 acres per MW."
    ],
    "sections": [
      {
        "title": "Two uses, one site",
        "text": "Shade from the panels reduces heat stress and water loss, and farmers earn extra income from electricity."
      },
      {
        "title": "Supply",
        "text": "Power is stored in battery storage and supplied to the government grid or directly to clients."
      }
    ],
    "facts": [
      {
        "value": "20 MW",
        "label": "Installed capacity"
      },
      {
        "value": "300 acres",
        "label": "Land area"
      },
      {
        "value": "15.0 acres",
        "label": "Land per MW"
      },
      {
        "value": "2 uses",
        "label": "Farming beneath panels and solar generation on the same land"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/vegetable-agri-solar-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/vegetable-agri-solar-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/vegetable-agri-solar-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/vegetable-agri-solar-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  },
  "canal-belt-agri-solar": {
    "hero": "images/drawings/canal-belt-agri-solar-1.webp",
    "intro": "15 MW of solar on 230 acres of farmland near Bathinda, Punjab, shared with crops.",
    "summary": [
      "Canal Belt Agri-Solar is an agrivoltaic project. Raised panels share the land with crops, so the same land produces food and energy.",
      "The project has 15 MW across 230 acres, about 15.3 acres per MW."
    ],
    "sections": [
      {
        "title": "Two uses, one site",
        "text": "Shade from the panels reduces heat stress and water loss, and farmers earn extra income from electricity."
      },
      {
        "title": "Supply",
        "text": "Power is stored in battery storage and supplied to the government grid or directly to clients."
      }
    ],
    "facts": [
      {
        "value": "15 MW",
        "label": "Installed capacity"
      },
      {
        "value": "230 acres",
        "label": "Land area"
      },
      {
        "value": "15.3 acres",
        "label": "Land per MW"
      },
      {
        "value": "2 uses",
        "label": "Farming beneath panels and solar generation on the same land"
      }
    ],
    "gallery": [
      {
        "src": "images/drawings/canal-belt-agri-solar-1.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/canal-belt-agri-solar-2.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/canal-belt-agri-solar-3.webp",
        "credit": "Illustration · Marvel Green Energy"
      },
      {
        "src": "images/drawings/canal-belt-agri-solar-4.webp",
        "credit": "Illustration · Marvel Green Energy"
      }
    ]
  }
};
