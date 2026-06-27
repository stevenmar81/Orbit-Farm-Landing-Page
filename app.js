// Orbit Farm static multi-page interactions.
// Static only: no backend, database, automated messaging API, or external chatbot connection.

const ORBIT_FARM_BUILD_VERSION = "of-v1-20260613-hero-cue-v5";
console.log("Orbit Farm app.js loaded:", ORBIT_FARM_BUILD_VERSION);

const CONTENT_PATHS = { en: "content/en.json", cn: "content/cn.json" };
const FALLBACK_CONTENT = {
  "en": {
    "site": {
      "brandName": "Orbit Farm",
      "brandMark": "OF",
      "language": "en",
      "logoPath": "assets/images/logo/orbit-farm-icon.png",
      "navigation": [
        {
          "label": "Home",
          "page": "home",
          "href": "index.html"
        },
        {
          "label": "About",
          "page": "about",
          "href": "about.html"
        },
        {
          "label": "Products",
          "page": "products",
          "href": "products.html"
        },
        {
          "label": "Process",
          "page": "process",
          "href": "process.html"
        },
        {
          "label": "Story",
          "page": "story",
          "href": "story.html"
        },
        {
          "label": "Gallery",
          "page": "gallery",
          "href": "gallery.html"
        },
        {
          "label": "Visit",
          "page": "visit",
          "href": "visit.html"
        },
        {
          "label": "Contact",
          "page": "contact",
          "href": "contact.html"
        }
      ],
      "languages": [
        {
          "label": "EN",
          "value": "en"
        },
        {
          "label": "CN",
          "value": "cn"
        }
      ]
    },
    "contact": {
      "email": "orbitfarm22@gmail.com",
      "whatsappNumber": "601136745938",
      "whatsappDisplay": "+60 11-3674 5938",
      "location": "Port Dickson, Negeri Sembilan, Malaysia",
      "visitPolicy": "Farm visits by appointment only."
    },
    "global": {
      "whatsappLabel": "WhatsApp",
      "whatsappText": "Hi Orbit Farm, I would like to ask about your farm products.",
      "emailSubject": "Orbit Farm Website Inquiry"
    },
    "footer": {
      "description": "Orbit Farm is a Malaysia-based farm and agri-business brand focused on fresh coconuts, peeled coconut development, dragon fruit development, practical farm operations, logistics, and appointment-based inquiries.",
      "linksTitle": "Website",
      "contactTitle": "Contact",
      "copyright": "Orbit Farm. Real farm work, practical supply, and appointment-based inquiries."
    },
    "pages": {
      "home": {
        "metaTitle": "Orbit Farm | Fresh Coconut Supply Backed by Real Farm Work",
        "metaDescription": "Orbit Farm connects fresh coconut supply, peeled coconut development, dragon fruit development, farm operations, logistics, farm visits, and collaboration inquiries from Port Dickson, Malaysia.",
        "hero": {
          "eyebrow": "PORT DICKSON, MALAYSIA",
          "title": "Fresh Coconut Supply",
          "intro": "Backed by real farm work. Farm-direct freshness from Port Dickson, Malaysia.",
          "introLines": [
            "Backed by real farm work.",
            "Farm-direct freshness from Port Dickson, Malaysia."
          ],
          "videoUrl": "https://res.cloudinary.com/djph2wh4q/video/upload/v1781351200/kling_20260613_Image_to_Video__4213_0_vh6biw.mp4",
          "mediaCard": false,
          "actions": [
            {
              "label": "Explore Supply",
              "href": "products.html#fresh-coconuts",
              "style": "primary"
            },
            {
              "label": "Visit Our Farm",
              "href": "visit.html",
              "style": "secondary"
            }
          ],
          "trustStrip": [
            {
              "label": "Farm-Direct",
              "text": "From our farm to your business."
            },
            {
              "label": "Quality Assured",
              "text": "Carefully grown and selected."
            },
            {
              "label": "Reliable Supply",
              "text": "Consistent supply, built on trust."
            }
          ]
        },
        "mediaCards": [
          {
            "label": "Peeled coconut development",
            "imagePath": "assets/images/farm/IMG-20240126-WA0007.jpg"
          },
          {
            "label": "Harvest and logistics",
            "imagePath": "assets/images/farm/IMG-20250722-WA0016.jpg"
          }
        ],
        "routeHeading": "What would you like to do?",
        "routeCards": [
          {
            "title": "I am a buyer",
            "text": "Review fresh coconut and product supply directions.",
            "href": "products.html"
          },
          {
            "title": "I want to visit",
            "text": "Understand appointment-only farm visit notes.",
            "href": "visit.html"
          },
          {
            "title": "I want to collaborate",
            "text": "Start a practical discussion with Orbit Farm.",
            "href": "contact.html#inquiry"
          },
          {
            "title": "I want the story",
            "text": "Read how the brand grew from field work.",
            "href": "story.html"
          }
        ],
        "storyBlock": {
          "title": "Built from real farm work",
          "text": "Orbit Farm is not only a product page. It is a growing farm direction built from practical field work. Behind every coconut photo, there is real work: trees, harvesting, collection, loading, transport, product handling, and buyer coordination."
        }
      },
      "about": {
        "metaTitle": "About Orbit Farm | Practical Farm Brand",
        "metaDescription": "Learn how Orbit Farm is built from real field work, coconut harvesting, product handling, logistics, and buyer communication.",
        "hero": {
          "eyebrow": "About Orbit Farm",
          "title": "A Practical Farm Brand Built From Real Field Work",
          "intro": "Orbit Farm is shaped by real field experience, product understanding, and honest communication.",
          "imagePath": "assets/images/farm/IMG_20241017_131016.jpg",
          "actions": [
            {
              "label": "Read Story",
              "href": "story.html",
              "style": "primary"
            },
            {
              "label": "Contact",
              "href": "contact.html",
              "style": "secondary"
            }
          ]
        },
        "longCopy": [
          "Orbit Farm is a Malaysia-based farm and agri-business brand shaped by real field experience. The work behind the brand includes coconut harvesting, farm collection, product handling, loading, logistics, buyer inquiries, and farm development observation.",
          "The purpose of Orbit Farm is to build a clearer connection between farm work and the people who need farm products. Many farm products move through the market without a clear story, clear handling information, or a structured way for buyers to ask questions. Orbit Farm aims to improve that step by step.",
          "We focus on fresh coconut supply, peeled coconut development, dragon fruit farm development, and practical farm operations. The direction is still growing, but the foundation is real: field work, product understanding, and honest communication."
        ],
        "values": [
          {
            "number": "01",
            "title": "Real Field Work",
            "text": "Practical farm work, not just presentation."
          },
          {
            "number": "02",
            "title": "Clear Product Direction",
            "text": "Fresh coconuts, peeled coconut, and farm product information."
          },
          {
            "number": "03",
            "title": "Buyer-Friendly Communication",
            "text": "Clear path for buyers, visitors, and partners."
          },
          {
            "number": "04",
            "title": "Long-Term Farm System Thinking",
            "text": "Workflow, reporting, logistics, and operation structure."
          }
        ]
      },
      "products": {
        "metaTitle": "Orbit Farm Products | Coconuts, Dragon Fruit, Operations",
        "metaDescription": "Buyer-focused product and service information for fresh coconuts, peeled coconuts, dragon fruit development, and farm operations.",
        "hero": {
          "eyebrow": "Products & Services",
          "title": "Buyer-Focused Farm Products and Practical Support",
          "intro": "Each product direction is explained with what it is, who it is for, why it matters, current note, related process, and inquiry CTA.",
          "imagePath": "assets/images/farm/IMG-20241018-WA0006.jpg",
          "actions": [
            {
              "label": "Ask about product",
              "href": "contact.html#inquiry",
              "style": "primary"
            }
          ]
        }
      },
      "process": {
        "metaTitle": "Orbit Farm Process | From Field Work to Product Inquiry",
        "metaDescription": "Understand Orbit Farm's practical process from field observation to harvesting, sorting, logistics, buyer inquiry, visit, or collaboration.",
        "hero": {
          "eyebrow": "Farm Process",
          "title": "From Field Work to Product Inquiry",
          "intro": "Orbit Farm's process is practical. Every inquiry connects back to real farm conditions, product condition, timing, manpower, logistics, and buyer needs.",
          "imagePath": "assets/images/farm/IMG-20250723-WA0003.jpg",
          "actions": [
            {
              "label": "Send Inquiry",
              "href": "contact.html#inquiry",
              "style": "primary"
            }
          ]
        },
        "longCopy": "The process is not presented as a factory promise. It is a clear way to explain how farm work is organized before a product reaches the buyer."
      },
      "story": {
        "metaTitle": "Orbit Farm Story | Real Farm Ground to Agriculture System",
        "metaDescription": "Read the Orbit Farm story from field experience to coconut supply, peeled coconut development, dragon fruit development, and system-driven growth.",
        "hero": {
          "eyebrow": "Our Story",
          "title": "From Real Farm Ground to a Practical Agriculture System",
          "intro": "Orbit Farm started from real field experience, not a polished company presentation.",
          "imagePath": "assets/images/farm/IMG-20250405-WA0009.jpg",
          "actions": [
            {
              "label": "Contact",
              "href": "contact.html",
              "style": "primary"
            },
            {
              "label": "View Gallery",
              "href": "gallery.html",
              "style": "secondary"
            }
          ]
        },
        "paragraphs": [
          "Orbit Farm started from real field experience. The beginning was not a polished company presentation, but practical exposure to farms, coconuts, crops, workers, loading, road access, buyer conversations, and the everyday reality of agriculture work.",
          "Over time, the direction became clearer. Fresh coconut supply became one of the main product directions because it is practical, understandable, and connected to real market needs. From there, peeled coconut development opened another direction: how to make coconut products easier to present, easier to handle, and more suitable for future commercial discussion.",
          "Dragon fruit development became part of the wider farm story. It shows that Orbit Farm is not only looking at one product, but also observing how land, crops, workers, timing, and field recovery connect into a larger agriculture system.",
          "Orbit Farm is still growing. It is not presented as a finished large corporation. The purpose is to build step by step: clearer product information, better farm workflow, safer visit arrangement, better communication, and eventually a stronger agriculture operation system.",
          "This website is part of that journey. It is built to help visitors understand Orbit Farm from the ground up: the products, the people, the field work, the process, and the direction behind the brand."
        ],
        "chapters": [
          {
            "title": "Field Foundation",
            "text": "Real farm exposure and field work shaped the direction."
          },
          {
            "title": "Coconut Supply Work",
            "text": "Harvesting, collecting, loading, and buyer conversations created the supply base."
          },
          {
            "title": "Peeled Coconut Development",
            "text": "Cleaner presentation and easier handling opened a value-added direction."
          },
          {
            "title": "Dragon Fruit Development",
            "text": "Field work and plant care became part of the wider farm story."
          },
          {
            "title": "System-Driven Growth",
            "text": "The long-term direction is clearer workflow, communication, and farm systems."
          }
        ]
      },
      "gallery": {
        "metaTitle": "Orbit Farm Gallery | Real Farm Photos",
        "metaDescription": "View Orbit Farm photos across coconuts, peeled coconut development, dragon fruit, operations, logistics, and farm visit settings.",
        "hero": {
          "eyebrow": "Farm Gallery",
          "title": "Photos That Prove the Story",
          "intro": "The gallery is not decoration. Each photo supports the story behind real products, farm work, logistics, and appointment-based visits.",
          "imagePath": "assets/images/farm/IMG_20241017_131016.jpg",
          "actions": [
            {
              "label": "Contact",
              "href": "contact.html",
              "style": "primary"
            }
          ]
        }
      },
      "visit": {
        "metaTitle": "Visit Orbit Farm | Appointment Only",
        "metaDescription": "Orbit Farm visits are by appointment only in Port Dickson, Negeri Sembilan, Malaysia. Review safety and visit notes before inquiry.",
        "hero": {
          "eyebrow": "Visit / Location",
          "title": "Farm Visits by Appointment Only",
          "intro": "Public landmark: Persiaran Palm Springs, 71250 Si Rusa, Negeri Sembilan, Malaysia. Farm visits are by appointment only. Please contact Orbit Farm before visiting.",
          "actions": []
        },
        "longCopy": [
          "Farm areas may include uneven ground, active work zones, changing weather, insects, farm tools, vehicles, and field conditions that are different from normal public spaces.",
          "Visitors should arrange visits in advance and follow the confirmed meeting instructions.",
          "The exact visit arrangement should be shared only after communication is confirmed."
        ],
        "facts": [
          {
            "label": "Public Location",
            "value": "Port Dickson, Negeri Sembilan, Malaysia"
          },
          {
            "label": "Visit Policy",
            "value": "By appointment only"
          },
          {
            "label": "Best Time",
            "value": "Morning visits are recommended"
          },
          {
            "label": "Visitor Note",
            "value": "Expect uneven ground, weather changes, and active work zones"
          }
        ],
        "landmark": {
          "title": "Public Visit Landmark",
          "body": "Use Persiaran Palm Springs, Si Rusa as the public landmark for visit navigation. Farm visits are by appointment only. Internal access or meeting guidance will be confirmed by Orbit Farm after communication.",
          "mapTitle": "Persiaran Palm Springs public landmark map",
          "cards": [
            {
              "label": "Landmark",
              "value": "Persiaran Palm Springs, 71250 Si Rusa, Negeri Sembilan"
            },
            {
              "label": "Visit Rule",
              "value": "By appointment only"
            },
            {
              "label": "Best Time",
              "value": "Morning visits are recommended"
            },
            {
              "label": "Arrival Note",
              "value": "Arrive at the public landmark first; internal farm access or meeting guidance will be confirmed by Orbit Farm."
            }
          ],
          "buttons": [
            {
              "label": "Open in Google Maps",
              "type": "maps"
            },
            {
              "label": "WhatsApp Orbit Farm",
              "type": "whatsapp"
            },
            {
              "label": "Email Orbit Farm",
              "type": "email"
            }
          ],
          "mapEmbedUrl": "https://www.google.com/maps?q=Persiaran+Palm+Springs,+71250+Si+Rusa,+Negeri+Sembilan,+Malaysia&output=embed",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Persiaran+Palm+Springs,+71250+Si+Rusa,+Negeri+Sembilan,+Malaysia"
        }
      },
      "contact": {
        "metaTitle": "Contact Orbit Farm | Product, Visit, Collaboration Inquiry",
        "metaDescription": "Contact Orbit Farm by email or WhatsApp for fresh coconut supply, peeled coconut development, farm visits, or collaboration inquiries.",
        "hero": {
          "eyebrow": "Contact / Inquiry",
          "title": "Start a Product, Visit, or Collaboration Inquiry",
          "intro": "Use the inquiry form, direct email, or WhatsApp link. The form opens your email app and does not send directly from the website.",
          "imagePath": "assets/images/farm/about-hero-coconut-table.png",
          "actions": [
            {
              "label": "Email Orbit Farm",
              "href": "mailto:orbitfarm22@gmail.com",
              "style": "primary"
            },
            {
              "label": "WhatsApp Orbit Farm",
              "href": "https://wa.me/601136745938",
              "style": "secondary"
            }
          ]
        }
      }
    },
    "products": {
      "detailLabels": {
        "for": "Who it is for",
        "why": "Why it matters",
        "note": "Current note",
        "process": "Related process"
      },
      "cta": "Ask about this product",
      "items": [
        {
          "id": "fresh-coconuts",
          "label": "Core Supply",
          "title": "Fresh Coconuts",
          "summary": "Fresh coconut supply starts from harvesting, collection, checking, loading, and supply coordination.",
          "imagePath": "assets/images/farm/IMG-20241018-WA0006.jpg",
          "for": "Distributors, food businesses, beverage operators, retailers, and local supply buyers.",
          "why": "It gives buyers a clearer path to ask about source, product condition, timing, and realistic supply discussion.",
          "note": "Availability depends on farm activity, quantity, timing, and collection schedule.",
          "process": [
            "Harvesting",
            "Collection",
            "Checking",
            "Loading",
            "Supply coordination"
          ]
        },
        {
          "id": "peeled-coconuts",
          "label": "Value-Added Direction",
          "title": "Peeled Coconuts",
          "summary": "Peeled coconut / white coconut development focuses on cleaner presentation, easier handling, better display, and future packaging improvement.",
          "imagePath": "assets/images/farm/IMG-20240126-WA0007.jpg",
          "for": "Food operators, drink businesses, retail trials, distributors, and partners exploring coconut presentation.",
          "why": "Cleaner presentation can make coconut products easier to display, handle, and explain to customers.",
          "note": "This direction is still being developed step by step and should be discussed directly.",
          "process": [
            "Selection",
            "Peeling",
            "Presentation",
            "Handling",
            "Feedback"
          ]
        },
        {
          "id": "dragon-fruit-development",
          "label": "Farm Growth",
          "title": "Dragon Fruit Development",
          "summary": "Dragon fruit development is part of Orbit Farm's broader farm growth story, covering field development, plant care, recovery, and future planning.",
          "imagePath": "assets/images/farm/IMG-20230730-WA0020.jpg",
          "for": "Visitors, collaborators, and partners who want to understand wider farm development.",
          "why": "It shows how land, crops, people, timing, and field recovery connect into a larger agriculture system.",
          "note": "This does not represent a fixed production promise.",
          "process": [
            "Field observation",
            "Plant care",
            "Recovery work",
            "Planning"
          ]
        },
        {
          "id": "farm-operations",
          "label": "Practical Support",
          "title": "Farm Operations",
          "summary": "Farm operations are the practical foundation behind product supply: harvesting, collection, loading, logistics, manpower coordination, workflow, and buyer communication.",
          "imagePath": "assets/images/farm/IMG-20250722-WA0016.jpg",
          "for": "Buyers, farm partners, visitors, and collaborators who need a grounded view of the work.",
          "why": "Reliable farm supply depends on people, timing, field conditions, loading, and clear communication.",
          "note": "Operations are arranged according to actual farm conditions, weather, manpower, and inquiry needs.",
          "process": [
            "Planning",
            "Harvesting",
            "Loading",
            "Logistics",
            "Communication"
          ]
        }
      ]
    },
    "process": {
      "steps": [
        {
          "number": "01",
          "title": "Farm Observation",
          "description": "Understand field condition, trees, crop stage, and available product direction.",
          "imagePath": "assets/images/process/process-01-farm-observation.png"
        },
        {
          "number": "02",
          "title": "Harvest / Collection",
          "description": "Arrange farm-level harvesting and collection according to product timing.",
          "imagePath": "assets/images/process/process-02-harvest-collection.png"
        },
        {
          "number": "03",
          "title": "Sorting / Handling",
          "description": "Check and handle products according to inquiry and product type.",
          "imagePath": "assets/images/process/process-03-sorting-handling.png"
        },
        {
          "number": "04",
          "title": "Loading / Logistics",
          "description": "Arrange movement, loading, transport, and manpower coordination.",
          "imagePath": "assets/images/process/process-04-loading-logistics.png"
        },
        {
          "number": "05",
          "title": "Buyer Inquiry / Visit / Collaboration",
          "description": "Continue through email, WhatsApp, appointment, or discussion.",
          "imagePath": "assets/images/process/process-05-buyer-inquiry-visit-collaboration.png"
        }
      ]
    },
    "gallery": {
      "openLabel": "View story",
      "filters": [
        {
          "label": "Coconuts",
          "value": "coconuts",
          "active": true
        },
        {
          "label": "Peeled Coconut",
          "value": "peeled"
        },
        {
          "label": "Dragon Fruit",
          "value": "dragon-fruit"
        },
        {
          "label": "Operations",
          "value": "operations"
        },
        {
          "label": "Logistics",
          "value": "logistics"
        },
        {
          "label": "Farm Visit",
          "value": "visit"
        }
      ],
      "items": [
        {
          "id": "fresh-coconuts-on-tree",
          "category": "coconuts",
          "title": "Fresh Coconuts on Tree",
          "label": "Fresh Coconuts on Tree",
          "imagePath": "assets/images/farm/IMG_20241017_131016.jpg",
          "layout": "featured",
          "caption": "Fresh coconuts begin their story on the tree, before harvesting, handling, or delivery happens.",
          "story": "Fresh coconuts begin their story on the tree, before harvesting, handling, or delivery happens. This photo shows the source behind Orbit Farmâ€™s coconut supply direction: real trees, real fruit, and real field conditions. For buyers and visitors, this image helps connect the final coconut product back to the farm. It shows that the story does not begin at the shop, the truck, or the sales conversation. It begins at the tree.",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "harvested-coconut-collection",
          "category": "coconuts",
          "title": "Harvested Coconut Collection",
          "label": "Harvested Coconut Collection",
          "imagePath": "assets/images/farm/IMG-20221223-WA0040.jpg",
          "layout": "standard",
          "caption": "After harvesting, coconuts are gathered for checking, handling, and supply discussion.",
          "story": "After harvesting, coconuts are gathered for checking, handling, and supply discussion. This stage is where field work starts becoming a product conversation. The photo shows a practical middle step in the coconut supply process. Before coconuts move to buyers, they need to be collected, reviewed, organized, and prepared for the next movement.",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "peeled-coconut-presentation",
          "category": "peeled",
          "title": "Peeled Coconut Presentation",
          "label": "Peeled Coconut Presentation",
          "imagePath": "assets/images/farm/IMG-20240126-WA0007.jpg",
          "layout": "standard",
          "caption": "Peeled coconuts show Orbit Farmâ€™s value-added product direction.",
          "story": "Peeled coconuts show Orbit Farmâ€™s value-added product direction. Compared with raw coconuts, this presentation feels cleaner, easier to display, and easier for buyers to understand. This is not only a product photo. It represents a development direction: how coconut products can be prepared better, presented better, and discussed more clearly with future customers.",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "dragon-fruit-field",
          "category": "dragon-fruit",
          "title": "Dragon Fruit Field",
          "label": "Dragon Fruit Field",
          "imagePath": "assets/images/farm/IMG-20230730-WA0006.jpg",
          "layout": "wide",
          "caption": "The dragon fruit field shows another side of Orbit Farmâ€™s agriculture direction.",
          "story": "The dragon fruit field shows another side of Orbit Farmâ€™s agriculture direction. It is part of the wider farm development story, showing land use, crop planning, and long-term field observation. For Orbit Farm, this image is not meant to replace the coconut story. It supports the bigger picture: farming is not only about one product, but also about land, timing, crop care, recovery, and future planning.",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "field-work-and-plant-care",
          "category": "operations",
          "title": "Field Work and Plant Care",
          "label": "Field Work and Plant Care",
          "imagePath": "assets/images/farm/IMG-20230729-WA0054.jpg",
          "layout": "standard",
          "caption": "Farm work is not only harvesting.",
          "story": "Farm work is not only harvesting. It also includes observation, care, recovery, and daily field attention. This photo shows the practical work that happens before any product becomes ready for discussion. It helps visitors understand that agriculture is a continuous process. Behind every clean product photo, there is field work that is slower, less polished, but more real.",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "coconut-harvesting-work",
          "category": "operations",
          "title": "Coconut Harvesting Work",
          "label": "Coconut Harvesting Work",
          "imagePath": "assets/images/farm/IMG-20250722-WA0016.jpg",
          "layout": "standard",
          "caption": "Coconut harvesting is one of the clearest images of real farm work.",
          "story": "Coconut harvesting is one of the clearest images of real farm work. It shows people working directly with the trees and fruit before the coconuts become part of a supply discussion. This photo gives Orbit Farm a grounded identity. It reminds visitors that the brand is connected to physical work, manpower, timing, and field-level handling â€” not only product presentation.",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "truck-loading-workflow",
          "category": "logistics",
          "title": "Truck Loading Workflow",
          "label": "Truck Loading Workflow",
          "imagePath": "assets/images/farm/IMG-20250723-WA0003.jpg",
          "layout": "featured",
          "caption": "Loading is the point where farm work starts moving toward the buyer.",
          "story": "Loading is the point where farm work starts moving toward the buyer. The coconuts have already been harvested and collected, and the next step is movement, timing, manpower, and transport coordination. This photo helps explain that supply is not only about having products. It also depends on how products are moved, loaded, organized, and communicated.",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "farm-collection-and-logistics",
          "category": "logistics",
          "title": "Farm Collection and Logistics",
          "label": "Farm Collection and Logistics",
          "imagePath": "assets/images/farm/IMG-20251028-WA0003.jpg",
          "layout": "standard",
          "caption": "Farm collection and logistics bring many parts of the work together: people, coconuts, vehicles, timing, and movement.",
          "story": "Farm collection and logistics bring many parts of the work together: people, coconuts, vehicles, timing, and movement. This photo shows a practical farm operation scene where harvesting connects to loading and supply preparation. It helps visitors understand that farm supply is a system. Each movement may look simple, but it depends on coordination between field work, manpower, transport, and buyer needs.",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "farm-visit-setting",
          "category": "visit",
          "title": "Farm Visit Setting",
          "label": "Farm Visit Setting",
          "imagePath": "assets/images/farm/IMG-20230730-WA0020.jpg",
          "layout": "wide",
          "caption": "A farm visit should be arranged with care because the farm is an active working environment.",
          "story": "A farm visit should be arranged with care because the farm is an active working environment. The area may include uneven ground, changing weather, active work zones, plants, tools, vehicles, and field conditions. This photo helps set the right expectation. Orbit Farm visits are not casual public walk-ins. They should be arranged by appointment so that safety, timing, and visitor movement can be managed properly.",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        }
      ],
      "storyLabels": {
        "storyCard": "Story",
        "story": "Story",
        "whyItMatters": "Why it matters",
        "futureUse": "Future use",
        "notes": "Notes",
        "pageUse": "Website use",
        "gpsNote": "Map note",
        "privacyStatus": "Privacy status",
        "cta": "Next step"
      }
    },
    "inquiry": {
      "heading": "Start a Product, Visit, or Collaboration Inquiry",
      "body": "For fresh coconut supply, peeled coconut development, farm visit, or collaboration inquiries, please contact Orbit Farm by email. This website opens your email app with a prepared message. The message is not sent automatically from the website.",
      "submitLabel": "Open Email App",
      "successMessage": "Your email app should open now. Please review and send the inquiry. If it does not open, email orbitfarm22@gmail.com directly.",
      "directEmailLabel": "Direct email",
      "fields": [
        {
          "label": "Name",
          "name": "name",
          "type": "text",
          "autocomplete": "name",
          "required": true,
          "error": "Please enter your name."
        },
        {
          "label": "Company",
          "name": "company",
          "type": "text",
          "autocomplete": "organization",
          "required": true,
          "error": "Please enter your company or organization."
        },
        {
          "label": "Email",
          "name": "email",
          "type": "email",
          "autocomplete": "email",
          "required": true,
          "error": "Please enter a valid email address."
        },
        {
          "label": "Phone / WhatsApp",
          "name": "phone",
          "type": "tel",
          "autocomplete": "tel",
          "required": true,
          "error": "Please enter your phone or WhatsApp number."
        },
        {
          "label": "Inquiry Type",
          "name": "inquiryType",
          "type": "select",
          "required": true,
          "error": "Please choose an inquiry type.",
          "options": [
            {
              "label": "Select an option",
              "value": ""
            },
            {
              "label": "Fresh Coconut Supply",
              "value": "Fresh Coconut Supply"
            },
            {
              "label": "Peeled Coconut Products",
              "value": "Peeled Coconut Products"
            },
            {
              "label": "Dragon Fruit Development",
              "value": "Dragon Fruit Development"
            },
            {
              "label": "Farm Visit",
              "value": "Farm Visit"
            },
            {
              "label": "Business Collaboration",
              "value": "Business Collaboration"
            },
            {
              "label": "General Inquiry",
              "value": "General Inquiry"
            }
          ]
        },
        {
          "label": "Quantity / Product Interest",
          "name": "quantityInterest",
          "type": "text",
          "required": true,
          "error": "Please share quantity or product interest."
        },
        {
          "label": "Delivery Area / Visit Purpose",
          "name": "deliveryArea",
          "type": "text",
          "required": true,
          "error": "Please share delivery area or visit purpose."
        },
        {
          "label": "Message",
          "name": "message",
          "type": "textarea",
          "rows": 5,
          "required": true,
          "wide": true,
          "error": "Please write a short message."
        }
      ]
    },
    "chat": {
      "title": "Ask Orbit Farm",
      "buttonLabel": "Ask Orbit Farm",
      "greeting": "Hi, welcome to Orbit Farm. Ask me anything about fresh coconuts, peeled coconut products, farm visits, pricing, availability, delivery, or business collaboration.",
      "helperNote": "Quick guide only. It does not store messages.",
      "inputPlaceholder": "Type your question...",
      "sendLabel": "Send",
      "routes": [
        {
          "id": "price",
          "keywords": ["price", "pricing", "cost", "how much", "quotation", "quote"],
          "reply": "Price depends on product type, quantity, date, and transport arrangement. Please share product and quantity first so Orbit Farm can check before quoting."
        },
        {
          "id": "stock",
          "keywords": ["stock", "available", "availability", "ready stock"],
          "reply": "Stock depends on harvest and current orders. What quantity and date do you need?"
        },
        {
          "id": "delivery",
          "keywords": ["delivery", "deliver", "transport", "send", "location", "collect", "pickup"],
          "reply": "Delivery or pickup depends on quantity, location, timing, and transport arrangement. What location should we check?"
        },
        {
          "id": "contact",
          "keywords": ["contact", "whatsapp", "email", "call", "reach"],
          "reply": "You can contact Orbit Farm by WhatsApp or email. Please include your name, product interest, quantity, preferred date, and location so we can respond clearly."
        },
        {
          "id": "peeled-coconut",
          "keywords": ["peeled coconut", "peeled", "coconut product", "processed coconut"],
          "reply": "Orbit Farm can discuss peeled coconut product inquiries based on product type, quantity, preparation requirement, and timing. Please contact us with your required product details so we can check current supply."
        },
        {
          "id": "farm-visit",
          "keywords": ["farm visit", "visit", "appointment", "tour", "location"],
          "reply": "Farm visits are by appointment only. What date would you like to request?"
        },
        {
          "id": "business-collaboration",
          "keywords": ["collaboration", "partner", "partnership", "supplier", "wholesale", "business"],
          "reply": "Orbit Farm is open to suitable business collaboration discussions. Please share your company or business background, product interest, expected quantity, and contact details so we can follow up properly."
        },
        {
          "id": "fresh-coconut",
          "keywords": ["fresh coconut", "young coconut", "coconut supply", "bulk coconut", "coconut"],
          "reply": "Orbit Farm can discuss fresh coconut supply depending on current harvest, current orders, quantity, size, and collection or delivery arrangement. Please share your required quantity, preferred date, and location by WhatsApp or email so Orbit Farm can check properly."
        }
      ],
      "fallback": "Thanks for your question. This quick assistant can only guide basic Orbit Farm inquiries. For proper checking, please contact us by WhatsApp or email with your product, quantity, date, and location."
    }
  },
  "cn": {
    "site": {
      "brandName": "Orbit Farm",
      "brandMark": "OF",
      "language": "zh-CN",
      "logoPath": "assets/images/logo/orbit-farm-icon.png",
      "navigation": [
        {
          "label": "首页",
          "page": "home",
          "href": "index.html"
        },
        {
          "label": "关于",
          "page": "about",
          "href": "about.html"
        },
        {
          "label": "产品",
          "page": "products",
          "href": "products.html"
        },
        {
          "label": "流程",
          "page": "process",
          "href": "process.html"
        },
        {
          "label": "故事",
          "page": "story",
          "href": "story.html"
        },
        {
          "label": "图库",
          "page": "gallery",
          "href": "gallery.html"
        },
        {
          "label": "参观",
          "page": "visit",
          "href": "visit.html"
        },
        {
          "label": "联系",
          "page": "contact",
          "href": "contact.html"
        }
      ],
      "languages": [
        {
          "label": "EN",
          "value": "en"
        },
        {
          "label": "CN",
          "value": "cn"
        }
      ]
    },
    "contact": {
      "email": "orbitfarm22@gmail.com",
      "whatsappNumber": "601136745938",
      "whatsappDisplay": "+60 11-3674 5938",
      "location": "Port Dickson, Negeri Sembilan, Malaysia",
      "visitPolicy": "农场参观需提前预约。"
    },
    "global": {
      "whatsappLabel": "WhatsApp",
      "whatsappText": "你好 Orbit Farm，我想询问农场产品。",
      "emailSubject": "Orbit Farm Website Inquiry"
    },
    "footer": {
      "description": "Orbit Farm 是马来西亚农场与农业业务品牌，重点包括鲜椰供应、去皮椰子开发、火龙果发展、实际农场运营、物流和预约询问。",
      "linksTitle": "网站",
      "contactTitle": "联系",
      "copyright": "Orbit Farm。真实农场工作、实际供应与预约询问。"
    },
    "pages": {
      "home": {
        "metaTitle": "Orbit Farm | 真实农场工作的鲜椰供应",
        "metaDescription": "Orbit Farm 连接鲜椰供应、去皮椰子开发、火龙果发展、农场运营、物流、预约参观和合作询问。",
        "hero": {
          "eyebrow": "PORT DICKSON, MALAYSIA",
          "title": "鲜椰供应",
          "intro": "来自真实农场工作。来自马来西亚 Port Dickson 的农场直供新鲜感。",
          "introLines": [
            "来自真实农场工作。",
            "来自马来西亚 Port Dickson 的农场直供新鲜感。"
          ],
          "videoUrl": "https://res.cloudinary.com/djph2wh4q/video/upload/v1781351200/kling_20260613_Image_to_Video__4213_0_vh6biw.mp4",
          "mediaCard": false,
          "actions": [
            {
              "label": "了解供应",
              "href": "products.html#fresh-coconuts",
              "style": "primary"
            },
            {
              "label": "参观农场",
              "href": "visit.html",
              "style": "secondary"
            }
          ],
          "trustStrip": [
            {
              "label": "农场直供",
              "text": "从我们的农场到你的业务。"
            },
            {
              "label": "品质把关",
              "text": "用心种植与挑选。"
            },
            {
              "label": "稳定供应",
              "text": "稳定供应，建立在信任之上。"
            }
          ]
        },
        "mediaCards": [
          {
            "label": "去皮椰子开发",
            "imagePath": "assets/images/farm/IMG-20240126-WA0007.jpg"
          },
          {
            "label": "采收与物流",
            "imagePath": "assets/images/farm/IMG-20250722-WA0016.jpg"
          }
        ],
        "routeHeading": "你想了解什么？",
        "routeCards": [
          {
            "title": "我是买家",
            "text": "查看鲜椰和产品供应方向。",
            "href": "products.html"
          },
          {
            "title": "我想参观",
            "text": "了解预约制农场参观说明。",
            "href": "visit.html"
          },
          {
            "title": "我想合作",
            "text": "和 Orbit Farm 开始实际沟通。",
            "href": "contact.html#inquiry"
          },
          {
            "title": "我想了解故事",
            "text": "阅读品牌如何从田间工作发展。",
            "href": "story.html"
          }
        ],
        "storyBlock": {
          "title": "来自真实农场工作",
          "text": "Orbit Farm 不只是产品页面。它是从真实农场工作发展出来的农业方向。每一张椰子照片背后，都有真实工作：椰子树、采收、收集、装载、运输、产品处理和买家沟通。"
        }
      },
      "about": {
        "metaTitle": "关于 Orbit Farm | 实际农场品牌",
        "metaDescription": "了解 Orbit Farm 如何来自真实田间工作、椰子采收、产品处理、物流和买家沟通。",
        "hero": {
          "eyebrow": "关于 Orbit Farm",
          "title": "从真实田间工作发展出来的实用农业品牌",
          "intro": "Orbit Farm 建立在真实田间经验、产品理解和真诚沟通之上。",
          "imagePath": "assets/images/farm/IMG_20241017_131016.jpg",
          "actions": [
            {
              "label": "阅读故事",
              "href": "story.html",
              "style": "primary"
            },
            {
              "label": "联系",
              "href": "contact.html",
              "style": "secondary"
            }
          ]
        },
        "longCopy": [
          "Orbit Farm 是一个来自马来西亚的农场与农业业务品牌，基础来自真实农场经验。品牌背后的工作包括椰子采收、农场收集、产品处理、装载、物流、买家询问，以及农场发展观察。",
          "Orbit Farm 的目的，是把农场工作和真正需要农产品的人连接得更清楚。很多农产品进入市场时，缺少清楚的故事、处理信息和询问方式。Orbit Farm 希望一步一步改善这些部分。",
          "我们的方向包括鲜椰供应、去皮椰子开发、火龙果农场发展和实际农场运营。Orbit Farm 仍在成长，但基础是真实的：田间工作、产品理解和真诚沟通。"
        ],
        "values": [
          {
            "number": "01",
            "title": "真实田间工作",
            "text": "不是只做表面展示，而是真实农场操作。"
          },
          {
            "number": "02",
            "title": "清楚产品方向",
            "text": "鲜椰、去皮椰子和农产品信息讲清楚。"
          },
          {
            "number": "03",
            "title": "买家友好沟通",
            "text": "让买家、访客和合作伙伴知道如何询问。"
          },
          {
            "number": "04",
            "title": "长期农场系统思维",
            "text": "流程、报告、物流和运营结构。"
          }
        ]
      },
      "products": {
        "metaTitle": "Orbit Farm 产品 | 椰子、火龙果、农场运营",
        "metaDescription": "鲜椰、去皮椰子、火龙果发展和农场运营的买家友好产品说明。",
        "hero": {
          "eyebrow": "产品与服务",
          "title": "面向买家的农场产品和实际支持",
          "intro": "每个产品方向都说明是什么、适合谁、为什么重要、当前说明、相关流程和询问入口。",
          "imagePath": "assets/images/farm/IMG-20241018-WA0006.jpg",
          "actions": [
            {
              "label": "询问产品",
              "href": "contact.html#inquiry",
              "style": "primary"
            }
          ]
        }
      },
      "process": {
        "metaTitle": "Orbit Farm 流程 | 从田间工作到产品询问",
        "metaDescription": "了解 Orbit Farm 从农场观察、采收、筛选、物流到买家询问、参观或合作的实际流程。",
        "hero": {
          "eyebrow": "农场流程",
          "title": "从田间工作到产品询问",
          "intro": "Orbit Farm 的流程来自真实农场工作。每一个询问都和农场条件、产品状态、时间、人手、物流和买家需求有关。",
          "imagePath": "assets/images/farm/IMG-20250723-WA0003.jpg",
          "actions": [
            {
              "label": "发送询问",
              "href": "contact.html#inquiry",
              "style": "primary"
            }
          ]
        },
        "longCopy": "这个流程不是工厂式承诺，而是让买家更清楚了解产品从农场到询问之间，需要经过哪些实际工作。"
      },
      "story": {
        "metaTitle": "Orbit Farm 故事 | 从真实农场到农业系统",
        "metaDescription": "阅读 Orbit Farm 从田间经验到鲜椰供应、去皮椰子开发、火龙果发展和系统化成长的故事。",
        "hero": {
          "eyebrow": "我们的故事",
          "title": "从真实农场基础到实际农业系统",
          "intro": "Orbit Farm 的开始，不是包装完整的大公司故事，而是来自真实田间经验。",
          "imagePath": "assets/images/farm/IMG-20250405-WA0009.jpg",
          "actions": [
            {
              "label": "联系",
              "href": "contact.html",
              "style": "primary"
            },
            {
              "label": "查看图库",
              "href": "gallery.html",
              "style": "secondary"
            }
          ]
        },
        "paragraphs": [
          "Orbit Farm 的开始，不是一个包装完整的大公司故事，而是来自真实的田间经验。最早接触到的是农场、椰子、作物、工人、装载、道路、买家沟通，以及农业工作每天都会遇到的现实情况。",
          "随着经验累积，方向慢慢变得更清楚。鲜椰供应成为其中一个主要方向，因为它实际、容易理解，也和市场需求直接有关。之后，去皮椰子开发打开了另一个方向：怎样让椰子产品更容易呈现、更容易处理，也更适合未来商业合作讨论。",
          "火龙果发展则成为更广农业故事的一部分。它让 Orbit Farm 不只是看单一产品，而是开始观察土地、作物、人手、时间、田间恢复和农场规划之间的关系。",
          "Orbit Farm 仍在成长。它不是一个已经完成的大型集团，而是一个一步一步建设中的农场与农业业务方向。我们希望慢慢建立更清楚的产品信息、更好的农场流程、更安全的参观安排、更有效的沟通，以及未来更完整的农业运营系统。",
          "这个网站也是旅程的一部分。它的目的，是让访客从真实基础开始了解 Orbit Farm：产品、人员、田间工作、流程，以及品牌背后的方向。"
        ],
        "chapters": [
          {
            "title": "田间基础",
            "text": "真实农场接触和田间工作形成品牌方向。"
          },
          {
            "title": "椰子供应工作",
            "text": "采收、收集、装载和买家沟通形成供应基础。"
          },
          {
            "title": "去皮椰子开发",
            "text": "更干净的呈现和更方便处理打开加值方向。"
          },
          {
            "title": "火龙果发展",
            "text": "田间工作和植株照顾成为更广农场故事的一部分。"
          },
          {
            "title": "系统化成长",
            "text": "长期方向是更清楚的流程、沟通和农场系统。"
          }
        ]
      },
      "gallery": {
        "metaTitle": "Orbit Farm 图库 | 真实农场照片",
        "metaDescription": "查看 Orbit Farm 椰子、去皮椰子、火龙果、运营、物流和农场参观环境照片。",
        "hero": {
          "eyebrow": "农场图库",
          "title": "证明故事的真实照片",
          "intro": "图库不是装饰。每张照片都支持产品、农场工作、物流和预约参观背后的故事。",
          "imagePath": "assets/images/farm/IMG_20241017_131016.jpg",
          "actions": [
            {
              "label": "联系",
              "href": "contact.html",
              "style": "primary"
            }
          ]
        }
      },
      "visit": {
        "metaTitle": "参观 Orbit Farm | 仅限预约",
        "metaDescription": "Orbit Farm 农场参观需预约，地点为 Port Dickson, Negeri Sembilan, Malaysia。询问前请了解安全和参观说明。",
        "hero": {
          "eyebrow": "参观 / 地点",
          "title": "农场参观需提前预约",
          "intro": "公开地标：Persiaran Palm Springs, 71250 Si Rusa, Negeri Sembilan, Malaysia。农场参观需提前预约。到访前请先联系 Orbit Farm 确认。",
          "actions": []
        },
        "longCopy": [
          "农场区域可能有不平地面、正在进行的工作区域、天气变化、昆虫、农具、车辆和其他田间情况。",
          "访客应提前联系，并根据确认后的安排前往。",
          "具体参观安排应在沟通确认后再提供。"
        ],
        "facts": [
          {
            "label": "公开地点",
            "value": "Port Dickson, Negeri Sembilan, Malaysia"
          },
          {
            "label": "参观方式",
            "value": "需提前预约"
          },
          {
            "label": "建议时间",
            "value": "建议安排早上参观"
          },
          {
            "label": "访客提醒",
            "value": "可能有不平地面、天气变化和工作区域"
          }
        ],
        "landmark": {
          "title": "公开参观地标",
          "body": "可使用 Persiaran Palm Springs, Si Rusa 作为公开导航地标。农场参观需提前预约。后续农场进入路线或集合安排由 Orbit Farm 在沟通后确认。",
          "mapTitle": "Persiaran Palm Springs 公开地标地图",
          "cards": [
            {
              "label": "地标",
              "value": "Persiaran Palm Springs, 71250 Si Rusa, Negeri Sembilan"
            },
            {
              "label": "参观规则",
              "value": "需提前预约"
            },
            {
              "label": "建议时间",
              "value": "建议早上参观"
            },
            {
              "label": "到达说明",
              "value": "先到公开地标，后续农场进入路线或集合安排由 Orbit Farm 确认。"
            }
          ],
          "buttons": [
            {
              "label": "打开 Google 地图导航",
              "type": "maps"
            },
            {
              "label": "WhatsApp 联系 Orbit Farm",
              "type": "whatsapp"
            },
            {
              "label": "电邮 Orbit Farm",
              "type": "email"
            }
          ],
          "mapEmbedUrl": "https://www.google.com/maps?q=Persiaran+Palm+Springs,+71250+Si+Rusa,+Negeri+Sembilan,+Malaysia&output=embed",
          "mapsUrl": "https://www.google.com/maps/search/?api=1&query=Persiaran+Palm+Springs,+71250+Si+Rusa,+Negeri+Sembilan,+Malaysia"
        }
      },
      "contact": {
        "metaTitle": "联系 Orbit Farm | 产品、参观、合作询问",
        "metaDescription": "通过电邮或 WhatsApp 联系 Orbit Farm，询问鲜椰供应、去皮椰子开发、农场参观或合作。",
        "hero": {
          "eyebrow": "联系 / 询问",
          "title": "开始产品、参观或合作询问",
          "intro": "如需新鲜椰子供应、削皮椰子产品、农场参观或合作，请通过 email 或 WhatsApp 联系 Orbit Farm。",
          "imagePath": "assets/images/farm/about-hero-coconut-table.png",
          "actions": [
            {
              "label": "Email Orbit Farm",
              "href": "mailto:orbitfarm22@gmail.com",
              "style": "primary"
            },
            {
              "label": "WhatsApp Orbit Farm",
              "href": "https://wa.me/601136745938",
              "style": "secondary"
            }
          ]
        }
      }
    },
    "products": {
      "detailLabels": {
        "for": "适合谁",
        "why": "为什么重要",
        "note": "当前说明",
        "process": "相关流程"
      },
      "cta": "询问这个产品",
      "items": [
        {
          "id": "fresh-coconuts",
          "label": "核心供应",
          "title": "鲜椰",
          "summary": "鲜椰供应从采收、收集、检查、装载和供应协调开始。",
          "imagePath": "assets/images/farm/IMG-20241018-WA0006.jpg",
          "for": "适合分销商、餐饮业者、饮品业者、零售和本地供应买家。",
          "why": "让买家更清楚询问来源、产品状态、时间和实际供应安排。",
          "note": "供应需根据农场活动、数量、时间和收集安排沟通。",
          "process": [
            "采收",
            "收集",
            "检查",
            "装载",
            "供应协调"
          ]
        },
        {
          "id": "peeled-coconuts",
          "label": "加值方向",
          "title": "去皮椰子",
          "summary": "去皮椰子 / 白椰子开发注重更干净的呈现、更方便的处理、更好的展示和未来包装改善。",
          "imagePath": "assets/images/farm/IMG-20240126-WA0007.jpg",
          "for": "适合餐饮、饮品、零售试点、分销和对椰子呈现有兴趣的合作伙伴。",
          "why": "更干净的呈现能让产品更容易展示、处理和向客户说明。",
          "note": "这个方向仍在逐步开发，适合直接沟通。",
          "process": [
            "选择",
            "去皮",
            "呈现",
            "处理",
            "反馈"
          ]
        },
        {
          "id": "dragon-fruit-development",
          "label": "农场成长",
          "title": "火龙果发展",
          "summary": "火龙果发展是 Orbit Farm 更广农场成长故事的一部分，包含田间发展、植株照顾、恢复和未来规划。",
          "imagePath": "assets/images/farm/IMG-20230730-WA0020.jpg",
          "for": "适合想了解更广农场发展的访客、合作伙伴和协作者。",
          "why": "它展示土地、作物、人手、时间和田间恢复如何连接成更大的农业系统。",
          "note": "这不代表固定产量承诺。",
          "process": [
            "农场观察",
            "植株照顾",
            "恢复工作",
            "未来规划"
          ]
        },
        {
          "id": "farm-operations",
          "label": "实际支持",
          "title": "农场运营",
          "summary": "农场运营是产品供应背后的实际基础：采收、收集、装载、物流、人手协调、田间流程和买家沟通。",
          "imagePath": "assets/images/farm/IMG-20250722-WA0016.jpg",
          "for": "适合买家、农场伙伴、访客和需要了解真实操作的合作方。",
          "why": "稳定农场供应依靠人员、时间、田间条件、装载和清楚沟通。",
          "note": "运营需根据实际农场条件、天气、人手和询问需求安排。",
          "process": [
            "规划",
            "采收",
            "装载",
            "物流",
            "沟通"
          ]
        }
      ]
    },
    "process": {
      "steps": [
        {
          "number": "01",
          "title": "农场观察",
          "description": "了解田地、树、作物阶段和可用产品方向。",
          "imagePath": "assets/images/process/process-01-farm-observation.png"
        },
        {
          "number": "02",
          "title": "采收 / 收集",
          "description": "根据产品和时间安排农场采收和收集。",
          "imagePath": "assets/images/process/process-02-harvest-collection.png"
        },
        {
          "number": "03",
          "title": "筛选 / 处理",
          "description": "根据询问和产品类型检查及处理产品。",
          "imagePath": "assets/images/process/process-03-sorting-handling.png"
        },
        {
          "number": "04",
          "title": "装载 / 物流",
          "description": "安排移动、装载、运输和人手协调。",
          "imagePath": "assets/images/process/process-04-loading-logistics.png"
        },
        {
          "number": "05",
          "title": "买家询问 / 参观 / 合作",
          "description": "通过电邮、WhatsApp、预约或沟通继续下一步。",
          "imagePath": "assets/images/process/process-05-buyer-inquiry-visit-collaboration.png"
        }
      ]
    },
    "gallery": {
      "openLabel": "查看故事",
      "filters": [
        {
          "label": "椰子",
          "value": "coconuts",
          "active": true
        },
        {
          "label": "去皮椰子",
          "value": "peeled"
        },
        {
          "label": "火龙果",
          "value": "dragon-fruit"
        },
        {
          "label": "运营",
          "value": "operations"
        },
        {
          "label": "物流",
          "value": "logistics"
        },
        {
          "label": "农场参观",
          "value": "visit"
        }
      ],
      "items": [
        {
          "id": "fresh-coconuts-on-tree",
          "category": "coconuts",
          "title": "树上的鲜椰",
          "label": "树上的鲜椰",
          "imagePath": "assets/images/farm/IMG_20241017_131016.jpg",
          "layout": "featured",
          "caption": "鲜椰的故事，是从树上开始的。在采收、处理、装载和供应之前，椰子先是在农场里慢慢成长。这张照片让人看到Orbit Farm鲜椰供应背后的源头：真实的椰子树、真实的果实、真实的田间环境。对买家和访客来说，它不是一张普通椰子照片，而是证明产品故事从农场开始。",
          "story": "鲜椰的故事，是从树上开始的。在采收、处理、装载和供应之前，椰子先是在农场里慢慢成长。这张照片让人看到Orbit Farm鲜椰供应背后的源头：真实的椰子树、真实的果实、真实的田间环境。对买家和访客来说，它不是一张普通椰子照片，而是证明产品故事从农场开始。",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "harvested-coconut-collection",
          "category": "coconuts",
          "title": "采收后的椰子集合",
          "label": "采收后的椰子集合",
          "imagePath": "assets/images/farm/IMG-20221223-WA0040.jpg",
          "layout": "standard",
          "caption": "椰子采收之后，不是马上就变成产品。它们会先被集中起来，等待检查、处理、整理和下一步安排。这张照片代表鲜椰供应过程中的中间阶段：从田间采收，进入收集和沟通。它让买家看见，供应不是一句话完成，而是需要实际的收集、检查、时间安排和人手配合。",
          "story": "椰子采收之后，不是马上就变成产品。它们会先被集中起来，等待检查、处理、整理和下一步安排。这张照片代表鲜椰供应过程中的中间阶段：从田间采收，进入收集和沟通。它让买家看见，供应不是一句话完成，而是需要实际的收集、检查、时间安排和人手配合。",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "peeled-coconut-presentation",
          "category": "peeled",
          "title": "去皮椰子呈现",
          "label": "去皮椰子呈现",
          "imagePath": "assets/images/farm/IMG-20240126-WA0007.jpg",
          "layout": "standard",
          "caption": "去皮椰子代表Orbit Farm的加值产品方向。相比普通鲜椰，去皮后的椰子更干净、更容易展示，也更容易让客户理解产品形态。这张照片不是单纯展示“白色椰子”。它表达的是一个方向：未来如何把椰子处理得更清楚、更好呈现，也更适合和买家讨论产品、包装和使用方式。",
          "story": "去皮椰子代表Orbit Farm的加值产品方向。相比普通鲜椰，去皮后的椰子更干净、更容易展示，也更容易让客户理解产品形态。这张照片不是单纯展示“白色椰子”。它表达的是一个方向：未来如何把椰子处理得更清楚、更好呈现，也更适合和买家讨论产品、包装和使用方式。",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "dragon-fruit-field",
          "category": "dragon-fruit",
          "title": "火龙果园区",
          "label": "火龙果园区",
          "imagePath": "assets/images/farm/IMG-20230730-WA0006.jpg",
          "layout": "wide",
          "caption": "火龙果园区展示的是Orbit Farm农业方向的另一面。它代表土地利用、作物规划、田间观察和未来发展的可能性。对Orbit Farm来说，这张照片不是要把火龙果变成主角，而是补充更大的农场故事。农业不只是单一产品，而是土地、作物、人手、时间、照顾和规划之间的长期关系。",
          "story": "火龙果园区展示的是Orbit Farm农业方向的另一面。它代表土地利用、作物规划、田间观察和未来发展的可能性。对Orbit Farm来说，这张照片不是要把火龙果变成主角，而是补充更大的农场故事。农业不只是单一产品，而是土地、作物、人手、时间、照顾和规划之间的长期关系。",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "field-work-and-plant-care",
          "category": "operations",
          "title": "田间工作与植株照顾",
          "label": "田间工作与植株照顾",
          "imagePath": "assets/images/farm/IMG-20230729-WA0054.jpg",
          "layout": "standard",
          "caption": "农场工作不只是采收。它也包括观察、照顾、恢复和日常田间处理。这张照片说明，一个农产品在被展示给客户之前，背后有很多不显眼但重要的工作。真正的农业不是只有漂亮的产品照片，也有泥地、天气、植株状态和每天的照顾。",
          "story": "农场工作不只是采收。它也包括观察、照顾、恢复和日常田间处理。这张照片说明，一个农产品在被展示给客户之前，背后有很多不显眼但重要的工作。真正的农业不是只有漂亮的产品照片，也有泥地、天气、植株状态和每天的照顾。",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "coconut-harvesting-work",
          "category": "operations",
          "title": "椰子采收工作",
          "label": "椰子采收工作",
          "imagePath": "assets/images/farm/IMG-20250722-WA0016.jpg",
          "layout": "standard",
          "caption": "椰子采收是最能说明真实农场工作的一张画面。在椰子进入收集、装载和供应沟通之前，先有人在田间直接面对树和果实工作。这张照片让Orbit Farm的品牌更接地气。它说明品牌不是只靠产品照片包装出来，而是和真实人手、时间、采收动作和田间处理连接在一起。",
          "story": "椰子采收是最能说明真实农场工作的一张画面。在椰子进入收集、装载和供应沟通之前，先有人在田间直接面对树和果实工作。这张照片让Orbit Farm的品牌更接地气。它说明品牌不是只靠产品照片包装出来，而是和真实人手、时间、采收动作和田间处理连接在一起。",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "truck-loading-workflow",
          "category": "logistics",
          "title": "货车装载流程",
          "label": "货车装载流程",
          "imagePath": "assets/images/farm/IMG-20250723-WA0003.jpg",
          "layout": "featured",
          "caption": "装载，是农场工作开始走向买家的其中一个关键步骤。椰子已经经过采收和收集，接下来就要进入移动、装车、人手安排和运输协调。这张照片说明，供应不是只有“有没有货”。真正的供应还包括怎样移动、怎样装载、怎样安排时间，以及怎样和买家沟通下一步。",
          "story": "装载，是农场工作开始走向买家的其中一个关键步骤。椰子已经经过采收和收集，接下来就要进入移动、装车、人手安排和运输协调。这张照片说明，供应不是只有“有没有货”。真正的供应还包括怎样移动、怎样装载、怎样安排时间，以及怎样和买家沟通下一步。",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "farm-collection-and-logistics",
          "category": "logistics",
          "title": "农场收集与物流",
          "label": "农场收集与物流",
          "imagePath": "assets/images/farm/IMG-20251028-WA0003.jpg",
          "layout": "standard",
          "caption": "农场收集与物流，是把多个工作环节连接起来的画面：人手、椰子、车辆、时间和移动安排。这张照片展示的是一个实际操作场景。采收后的椰子需要被集中、搬动、装载，再进入下一步供应准备。它让访客明白，农场供应其实是一套系统，不只是单点动作。",
          "story": "农场收集与物流，是把多个工作环节连接起来的画面：人手、椰子、车辆、时间和移动安排。这张照片展示的是一个实际操作场景。采收后的椰子需要被集中、搬动、装载，再进入下一步供应准备。它让访客明白，农场供应其实是一套系统，不只是单点动作。",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        },
        {
          "id": "farm-visit-setting",
          "category": "visit",
          "title": "农场参观环境",
          "label": "农场参观环境",
          "imagePath": "assets/images/farm/IMG-20230730-WA0020.jpg",
          "layout": "wide",
          "caption": "农场参观需要提前安排，因为这里不是普通观光场地，而是一个真实的工作环境。农场里可能有不平地面、天气变化、正在工作的区域、作物、工具、车辆和其他田间情况。这张照片的作用，是让访客提前理解：Orbit Farm的参观不是随便进入，而是需要预约、确认时间和安排路线。",
          "story": "农场参观需要提前安排，因为这里不是普通观光场地，而是一个真实的工作环境。农场里可能有不平地面、天气变化、正在工作的区域、作物、工具、车辆和其他田间情况。这张照片的作用，是让访客提前理解：Orbit Farm的参观不是随便进入，而是需要预约、确认时间和安排路线。",
          "whyItMatters": "",
          "futureUse": [],
          "notes": "",
          "pageUse": [],
          "gpsNote": "",
          "privacyStatus": "",
          "cta": []
        }
      ],
      "storyLabels": {
        "storyCard": "故事",
        "story": "故事",
        "whyItMatters": "背后意义",
        "futureUse": "未来用途",
        "notes": "备注",
        "pageUse": "网站用途",
        "gpsNote": "地图备注",
        "privacyStatus": "隐私状态",
        "cta": "下一步"
      }
    },
    "inquiry": {
      "heading": "开始产品、参观或合作询问",
      "body": "如需鲜椰供应、去皮椰子开发、农场参观或合作洽谈，请通过电邮联系 Orbit Farm。网站会打开你的电邮应用并预先填写信息，但不会从网站自动发送邮件。",
      "submitLabel": "打开电邮应用",
      "successMessage": "你的电邮应用应会打开。请检查并发送询问。如果没有打开，请直接电邮 orbitfarm22@gmail.com。",
      "directEmailLabel": "直接电邮",
      "fields": [
        {
          "label": "姓名",
          "name": "name",
          "type": "text",
          "autocomplete": "name",
          "required": true,
          "error": "请输入姓名。"
        },
        {
          "label": "公司",
          "name": "company",
          "type": "text",
          "autocomplete": "organization",
          "required": true,
          "error": "请输入公司或单位。"
        },
        {
          "label": "电邮",
          "name": "email",
          "type": "email",
          "autocomplete": "email",
          "required": true,
          "error": "请输入有效电邮。"
        },
        {
          "label": "电话 / WhatsApp",
          "name": "phone",
          "type": "tel",
          "autocomplete": "tel",
          "required": true,
          "error": "请输入电话或 WhatsApp。"
        },
        {
          "label": "询问类型",
          "name": "inquiryType",
          "type": "select",
          "required": true,
          "error": "请选择询问类型。",
          "options": [
            {
              "label": "请选择",
              "value": ""
            },
            {
              "label": "鲜椰供应",
              "value": "Fresh Coconut Supply"
            },
            {
              "label": "去皮椰子产品",
              "value": "Peeled Coconut Products"
            },
            {
              "label": "火龙果发展",
              "value": "Dragon Fruit Development"
            },
            {
              "label": "农场参观",
              "value": "Farm Visit"
            },
            {
              "label": "业务合作",
              "value": "Business Collaboration"
            },
            {
              "label": "一般询问",
              "value": "General Inquiry"
            }
          ]
        },
        {
          "label": "数量 / 产品兴趣",
          "name": "quantityInterest",
          "type": "text",
          "required": true,
          "error": "请填写数量或产品兴趣。"
        },
        {
          "label": "送货地区 / 参观目的",
          "name": "deliveryArea",
          "type": "text",
          "required": true,
          "error": "请填写送货地区或参观目的。"
        },
        {
          "label": "信息",
          "name": "message",
          "type": "textarea",
          "rows": 5,
          "required": true,
          "wide": true,
          "error": "请写下简短信息。"
        }
      ]
    },
    "chat": {
      "title": "Ask Orbit Farm",
      "buttonLabel": "Ask Orbit Farm",
      "greeting": "你好，欢迎联系 Orbit Farm。你可以询问椰子供应、削皮椰子产品、批发、农场参观、价格、供应、运输、单据或业务合作。",
      "helperNote": "快速询问指引，不会储存讯息。",
      "inputPlaceholder": "请输入你的问题...",
      "sendLabel": "发送",
      "routes": [
        {
          "id": "price",
          "keywords": [
            "价格",
            "多少钱",
            "报价",
            "价钱"
          ],
          "reply": "价格会根据产品类型、数量、日期和运输安排而不同。请先提供产品和数量，Orbit Farm 再确认后报价。"
        },
        {
          "id": "stock",
          "keywords": [
            "有货",
            "现货",
            "供应量",
            "还有吗"
          ],
          "reply": "供应会根据采收和现有订单而变动。你需要多少数量？几时要？"
        },
        {
          "id": "delivery",
          "keywords": [
            "送货",
            "运输",
            "地点",
            "自取",
            "取货"
          ],
          "reply": "送货或自取会根据数量、地点、时间和运输安排而定。需要确认哪个地点？"
        },
        {
          "id": "contact",
          "keywords": [
            "联系",
            "WhatsApp",
            "电邮",
            "邮件"
          ],
          "reply": "你可以通过 WhatsApp 或 email 联系 Orbit Farm。请附上你的名字、产品需求、数量、日期和地点，方便我们清楚回复。"
        },
        {
          "id": "peeled-coconut",
          "keywords": [
            "削皮",
            "去皮",
            "椰子产品",
            "加工"
          ],
          "reply": "Orbit Farm 可以根据产品类型、数量、处理要求和时间来讨论削皮椰子产品。请提供你需要的产品详情，我们再查看合适安排。"
        },
        {
          "id": "farm-visit",
          "keywords": [
            "参观",
            "农场参观",
            "预约",
            "地点"
          ],
          "reply": "农场参观需要先预约。你想申请哪一天来？"
        },
        {
          "id": "business-collaboration",
          "keywords": [
            "合作",
            "批发",
            "供应",
            "商业合作"
          ],
          "reply": "Orbit Farm 可以讨论合适的商业合作。请提供你的公司/业务背景、感兴趣的产品、预计数量和联系方式，我们再进一步跟进。"
        },
        {
          "id": "fresh-coconut",
          "keywords": [
            "椰子",
            "新鲜椰子",
            "嫩椰",
            "批发"
          ],
          "reply": "Orbit Farm 可以根据当前采收、现有订单、数量、规格、日期和取货/运输安排来查看新鲜椰子供应。请通过 WhatsApp 或 email 提供你需要的数量、日期和地点，我们再进一步查看。"
        }
      ],
      "fallback": "谢谢你的问题。这个快速助手只能提供基本询问指引。若要正确查看，请通过 WhatsApp 或 email 提供产品、数量、日期和地点。"
    }
  }
};
let currentLanguage = getSavedLanguage();
let currentContent = FALLBACK_CONTENT[currentLanguage] || FALLBACK_CONTENT.en;
const currentPage = document.body.dataset.page || "home";
let navObserver;

// Ask Orbit Farm Smart Chatbot v1.0
// Local static FAQ routes only. No API, no backend, and no message storage.
const orbitFarmAnswerRoutes = [];

const orbitFarmAnswerTemplates = {
  greeting: {
    en: "Hi, welcome to Orbit Farm. You can ask about fresh coconuts, peeled coconut products, bulk supply, farm visits, delivery, pricing, documents, or collaboration.",
    cn: "你好，欢迎联系 Orbit Farm。你可以询问新鲜椰子、削皮椰子、批发供应、农场参观、运输、价格、单据或合作。",
    followEn: "What would you like to check first?",
    followCn: "你想先了解哪一方面？"
  },
  product: {
    en: "Orbit Farm can guide inquiries related to fresh coconut supply and peeled coconut products. Actual supply depends on harvest, current orders, preparation needs, timing, and arrangement.",
    cn: "Orbit Farm 可以先协助了解新鲜椰子供应和削皮椰子产品。实际供应要看采收、现有订单、处理需求、时间和安排。",
    followEn: "Are you asking about fresh coconuts, peeled coconut products, bulk supply, or another product need?",
    followCn: "你想问新鲜椰子、削皮椰子、批发供应，还是其他产品需求？"
  },
  fresh: {
    en: "Orbit Farm can discuss fresh coconut supply depending on current harvest, quantity, size, timing, and collection or delivery arrangement.",
    cn: "Orbit Farm 可以根据当前采收、数量、规格、时间和取货或运输安排来查看新鲜椰子供应。",
    followEn: "Please share the quantity, preferred date, location, and whether you prefer pickup or delivery.",
    followCn: "请提供数量、日期、地点，以及你要取货还是送货。"
  },
  peeled: {
    en: "Orbit Farm can discuss peeled coconut product inquiries based on product type, quantity, preparation requirement, and timing.",
    cn: "Orbit Farm 可以根据产品类型、数量、处理要求和时间来讨论削皮椰子产品。",
    followEn: "Please share the product details, preparation requirement, quantity, and timing.",
    followCn: "请提供产品详情、处理要求、数量和时间。"
  },
  price: {
    en: "Price depends on product type, quantity, date, and transport arrangement. Please share product and quantity first so Orbit Farm can check before quoting.",
    cn: "价格会根据产品类型、数量、日期和运输安排而不同。请先提供产品和数量，Orbit Farm 再确认后报价。",
    followEn: "What product and quantity would you like Orbit Farm to check?",
    followCn: "请问需要查看什么产品和数量？"
  },
  stock: {
    en: "Stock depends on harvest and current orders.",
    cn: "供应情况会根据采收和现有订单而变动。",
    followEn: "What quantity do you need and when do you need it?",
    followCn: "你需要多少数量？几时要？"
  },
  quantity: {
    en: "Quantity and regular supply requests need to be checked against harvest, current orders, product type, date, and transport arrangement.",
    cn: "数量和长期供应需要根据采收、现有订单、产品类型、日期和运输安排来查看。",
    followEn: "Is this a one-time order or regular weekly/monthly supply?",
    followCn: "这是一次性订单，还是每周/每月固定供应？"
  },
  quality: {
    en: "Coconut size, grade, sweetness, water content, and quality can vary by harvest batch and season.",
    cn: "椰子的规格、等级、甜度、水分和品质会根据采收批次和季节有所不同。",
    followEn: "Please share your preferred size, use case, and quantity so Orbit Farm can check what is suitable.",
    followCn: "请告诉我们你需要的大小、用途和数量，Orbit Farm 再查看合适安排。"
  },
  delivery: {
    en: "Collection or delivery arrangement depends on quantity, location, timing, and transport arrangement.",
    cn: "取货或送货安排会根据数量、地点、时间和运输情况而定。",
    followEn: "Please share the delivery or pickup location, quantity, and preferred date.",
    followCn: "请提供取货或送货地点、数量和希望日期。"
  },
  visit: {
    en: "Farm visits are by appointment only and should not be treated as walk-in visits.",
    cn: "农场参观需要先预约，不建议没有预约安排就直接到访。",
    followEn: "Please share your preferred visit date, number of visitors, and purpose.",
    followCn: "请提供想来的日期、人数和参观目的。"
  },
  collaboration: {
    en: "Orbit Farm is open to suitable business collaboration discussions.",
    cn: "Orbit Farm 可以讨论合适的商业合作。",
    followEn: "Please share your business background, product interest, expected quantity, and contact details.",
    followCn: "请提供你的业务背景、感兴趣的产品、预计数量和联系方式。"
  },
  customer: {
    en: "For business supply, the best next step is to understand your business type, product need, quantity, schedule, and location.",
    cn: "如果是商业供应，最好先了解你的业务类型、产品需求、数量、时间安排和地点。",
    followEn: "Are you buying for a restaurant, hotel, cafe, shop, reseller, event, or factory?",
    followCn: "你是餐厅、酒店、咖啡店、档口、转售、活动，还是工厂用途？"
  },
  sample: {
    en: "For a first order, sample, or trial inquiry, Orbit Farm can advise the next step after checking product type, quantity, location, and date.",
    cn: "如果是第一次订购、样品或试单，Orbit Farm 需要先确认产品类型、数量、地点和日期后再建议下一步。",
    followEn: "Please share what you want to try, how many pieces, and when you need it.",
    followCn: "请说明你想试什么产品、数量和日期。"
  },
  payment: {
    en: "Payment arrangement depends on the order type and agreed arrangement. It should be discussed only after product, quantity, date, and location are clear.",
    cn: "付款安排会根据订单类型和双方安排而定。产品、数量、日期和地点清楚后才适合进一步讨论。",
    followEn: "Please share the order requirement first, then Orbit Farm can advise the proper payment arrangement.",
    followCn: "请先提供订单需求，Orbit Farm 再说明合适的付款安排。"
  },
  document: {
    en: "For invoice, receipt, or quotation document requests, Orbit Farm needs the product requirement and company or billing details.",
    cn: "如果需要发票、收据或报价单，Orbit Farm 需要产品需求以及公司或开单资料。",
    followEn: "Please share the product requirement and billing details when contacting the team.",
    followCn: "联系团队时，请提供产品需求和开单资料。"
  },
  contact: {
    en: "You can contact Orbit Farm by WhatsApp or email.",
    cn: "你可以通过 WhatsApp 或 email 联系 Orbit Farm。",
    followEn: "For faster checking, send: name, product, quantity, date, location, pickup/delivery, and business type if relevant.",
    followCn: "为了更快查看，请发送：名字、产品、数量、日期、地点、取货/送货方式，如是商业用途也请说明业务类型。"
  },
  location: {
    en: "Please contact Orbit Farm before visiting or arranging collection. Farm visits and collection arrangements should be checked first.",
    cn: "来农场或安排取货前，请先联系 Orbit Farm。农场参观和取货时间需要先查看安排。",
    followEn: "Tell us whether this is for product collection, delivery planning, or a farm visit.",
    followCn: "请说明你是要取货、安排送货，还是预约参观。"
  },
  timing: {
    en: "Timing depends on farm work, harvest, preparation, delivery, and appointment arrangement.",
    cn: "时间安排会根据农场工作、采收、处理、运输和预约情况而定。",
    followEn: "Please share your preferred date and time so Orbit Farm can check if it is suitable.",
    followCn: "请提供你想要的日期和时间，Orbit Farm 再查看是否合适。"
  },
  complaint: {
    en: "We are sorry to hear that. Orbit Farm should review the issue directly with the order details.",
    cn: "不好意思听到这个情况。Orbit Farm 需要根据订单资料直接查看问题。",
    followEn: "Please contact Orbit Farm with order details, photos if available, delivery or collection date, and issue description.",
    followCn: "请直接联系 Orbit Farm，并提供订单资料、照片、取货或送货日期和问题说明。"
  },
  certification: {
    en: "For certification or compliance questions, Orbit Farm should confirm details directly before making any claim.",
    cn: "认证或合规问题需要 Orbit Farm 直接确认后才可以说明，避免误导。",
    followEn: "Please state which certificate or compliance requirement you need checked.",
    followCn: "请说明你想查询哪一种认证或合规资料。"
  },
  export: {
    en: "For export or overseas inquiries, Orbit Farm needs to review feasibility before discussing next steps.",
    cn: "如果是出口或海外询问，Orbit Farm 需要先评估可行性后再讨论下一步。",
    followEn: "Please share destination, product type, quantity, packaging requirement, and timeline.",
    followCn: "请提供目的地、产品类型、数量、包装要求和时间。"
  },
  custom: {
    en: "Special packing, labeling, size, cut, or processing requirements can be discussed case by case.",
    cn: "特别包装、标签、规格、切法或处理要求可以个别讨论。",
    followEn: "Please share the exact product, size, preparation, packing, quantity, and timeline needed.",
    followCn: "请提供具体产品、规格、处理方式、包装、数量和时间要求。"
  },
  event: {
    en: "For event or catering needs, Orbit Farm will need to check product type, date, quantity, location, and delivery or pickup arrangement.",
    cn: "如果是活动或餐饮用途，Orbit Farm 需要确认产品类型、日期、数量、地点和取货/送货安排。",
    followEn: "Please share event date, estimated quantity, location, and product type.",
    followCn: "请提供活动日期、预计数量、地点和产品类型。"
  },
  chatbot: {
    en: "This is a basic local website guide. It does not store messages and it does not confirm orders, stock, delivery, price, or appointments automatically.",
    cn: "这是网站本地的基本询问指引，不会储存讯息，也不会自动确认订单、库存、运输、价格或预约。",
    followEn: "For proper checking, please continue by WhatsApp or email with the key inquiry details.",
    followCn: "若要正确查看，请通过 WhatsApp 或 email 提供关键询问资料。"
  },
  fallback: {
    en: "Thanks for your question. This quick assistant can guide basic Orbit Farm inquiries. You can ask about products, price, stock, delivery, farm visits, or collaboration.",
    cn: "谢谢你的问题。这个快速助手可以提供 Orbit Farm 的基本询问指引。你可以询问产品、价格、供应、运输、农场参观或合作。",
    followEn: "For proper checking, please contact us with product, quantity, date, and location.",
    followCn: "若要正确查看，请提供产品、数量、日期和地点。"
  }
};

function addOrbitRoute(id, category, priority, keywordsEn, keywordsCn, templateKey, extra = {}) {
  const template = orbitFarmAnswerTemplates[templateKey] || orbitFarmAnswerTemplates.fallback;
  orbitFarmAnswerRoutes.push({
    id,
    category,
    priority,
    keywordsEn,
    keywordsCn,
    questionVariantsEn: extra.questionVariantsEn || keywordsEn,
    questionVariantsCn: extra.questionVariantsCn || keywordsCn,
    answerEn: extra.answerEn || template.en,
    answerCn: extra.answerCn || template.cn,
    followUpEn: extra.followUpEn || template.followEn,
    followUpCn: extra.followUpCn || template.followCn
  });
}

[
  ["greeting_hi", "greeting", 45, ["hi", "hello", "hey", "anybody there", "can ask", "boss"], ["你好", "在吗", "哈咯", "有人在吗", "可以问吗", "老板"], "greeting"],
  ["assistant_identity", "chatbot", 55, ["what are you", "who are you", "assistant", "chatbot"], ["你是谁", "这个是什么", "助手", "聊天"], "chatbot"],
  ["assistant_store_message_privacy", "chatbot", 90, ["store message", "save my chat", "privacy", "personal data"], ["会储存吗", "隐私", "保存讯息", "保存信息"], "chatbot"],
  ["product_overview", "product", 40, ["what product", "what sell", "what do you sell", "product list"], ["有什么产品", "卖什么", "有什么卖", "产品"], "product"],
  ["fresh_vs_peeled", "product", 42, ["fresh or peeled", "fresh vs peeled", "which coconut"], ["新鲜还是削皮", "去皮还是新鲜", "哪一种椰子"], "product"],
  ["young_coconut_general", "fresh", 50, ["young coconut", "green coconut", "drinking coconut"], ["嫩椰", "青椰", "椰青"], "fresh"],
  ["mature_coconut_general", "product", 45, ["mature coconut", "old coconut", "brown coconut"], ["老椰", "熟椰", "成熟椰子"], "product"],
  ["coconut_use_case_drink", "product", 45, ["drink", "juice", "coconut water"], ["喝水", "椰水", "饮料"], "product"],
  ["coconut_use_case_retail", "customer", 55, ["retail", "shop sell", "resell"], ["零售", "店卖", "转卖"], "customer"],
  ["fresh_coconut_supply_general", "fresh", 60, ["fresh coconut", "fresh coconuts", "do you have fresh"], ["新鲜椰子", "有嫩椰吗", "有椰青吗"], "fresh"],
  ["fresh_coconut_bulk", "quantity", 85, ["bulk coconut", "bulk order coconut", "large fresh coconut"], ["批发椰子", "大量椰子", "大量椰青"], "quantity"],
  ["fresh_coconut_small_order", "sample", 62, ["small order", "few coconut", "try first"], ["小单", "少量", "先试"], "sample"],
  ["fresh_coconut_urgent_order", "timing", 95, ["urgent", "asap", "need today", "today can"], ["急", "今天要", "马上要", "今天可以吗"], "timing"],
  ["fresh_coconut_tomorrow", "stock", 105, ["tomorrow coconut", "tomorrow can", "available tomorrow"], ["明天有吗", "明天可以吗", "明天要椰子"], "stock"],
  ["fresh_coconut_weekend", "timing", 75, ["weekend coconut", "saturday coconut", "sunday coconut"], ["周末椰子", "星期六", "星期日"], "timing"],
  ["fresh_coconut_quality", "quality", 70, ["fresh quality", "good coconut", "fresh enough"], ["品质好吗", "新鲜吗", "椰子好吗"], "quality"],
  ["fresh_coconut_harvest_based", "stock", 70, ["harvest", "harvest time", "current harvest"], ["采收", "收成", "产量"], "stock"],
  ["peeled_coconut_general", "peeled", 75, ["peeled coconut", "trimmed coconut", "ready coconut"], ["削皮椰子", "去皮椰子", "削好的椰子"], "peeled"],
  ["peeled_coconut_bulk", "peeled", 82, ["bulk peeled", "peeled bulk", "many peeled coconut"], ["大量削皮", "批发去皮", "大量去皮椰子"], "peeled"],
  ["peeled_coconut_preparation", "peeled", 72, ["preparation", "prepare coconut", "how peeled"], ["怎样削", "处理方式", "准备方式"], "peeled"],
  ["peeled_coconut_custom_requirement", "custom", 78, ["custom peeled", "special peeled", "special cut"], ["特别削皮", "特别去皮", "特别切法"], "custom"],
  ["peeled_coconut_storage", "peeled", 68, ["storage", "keep how long", "shelf life"], ["保存", "可以放多久", "保鲜"], "peeled"],
  ["price_general", "price", 130, ["how much", "price", "pricing", "coconut price", "price list"], ["多少钱", "几钱", "价格", "价钱", "报价"], "price"],
  ["price_fresh_coconut", "price", 132, ["fresh coconut price", "young coconut price"], ["新鲜椰子多少钱", "椰青几钱", "嫩椰价格"], "price"],
  ["price_peeled_coconut", "price", 132, ["peeled coconut price", "trimmed coconut price"], ["削皮椰子多少钱", "去皮椰子价格"], "price"],
  ["price_bulk", "price", 138, ["bulk price", "wholesale price", "price for 1000"], ["批发价", "一千粒多少钱", "大量价格"], "price"],
  ["price_negotiation", "price", 140, ["can cheaper", "cheap or not", "discount", "best price", "boss price"], ["可以便宜吗", "便宜一点", "老板怎样算", "折扣"], "price"],
  ["quotation_request", "price", 136, ["quote me", "quotation", "can quote", "send me price"], ["报价", "可以报价吗", "发报价", "给我价格"], "price"],
  ["stock_general", "stock", 128, ["got stock", "have stock", "available", "stock"], ["有货吗", "有没有", "现货", "还有椰子吗"], "stock"],
  ["stock_today", "stock", 132, ["available today", "today stock", "today can"], ["今天有吗", "今天可以吗", "今天有货吗"], "stock"],
  ["stock_tomorrow", "stock", 135, ["available tomorrow", "tomorrow stock", "tomorrow can"], ["明天有吗", "明天有货吗", "明天可以吗"], "stock"],
  ["stock_large_quantity", "stock", 136, ["can supply 1000", "can supply 3000", "enough or not"], ["可以供应三千粒吗", "够不够", "可以供应吗"], "stock"],
  ["quantity_100", "quantity", 90, ["100 coconut", "100 pcs", "100 pieces"], ["一百粒", "100粒"], "quantity"],
  ["quantity_500", "quantity", 92, ["500 coconut", "500 pcs", "500 pieces"], ["五百粒", "500粒"], "quantity"],
  ["quantity_1000", "quantity", 105, ["1000", "1000 coconut", "thousand coconut", "i want 1000"], ["一千粒", "1000粒", "我要一千粒"], "quantity"],
  ["quantity_2000", "quantity", 106, ["2000", "2000 coconut"], ["两千粒", "二千粒", "2000粒"], "quantity"],
  ["quantity_3000", "quantity", 107, ["3000", "3000 coconut", "i need 3000"], ["三千粒", "3000粒", "我要三千粒"], "quantity"],
  ["weekly_supply", "quantity", 110, ["weekly supply", "every week", "weekly order"], ["每周", "每个星期", "每星期", "固定每周"], "quantity"],
  ["monthly_supply", "quantity", 100, ["monthly supply", "every month", "monthly order"], ["每月", "每个月", "固定每月"], "quantity"],
  ["long_term_supply", "quantity", 108, ["long term", "regular supply", "repeat order"], ["长期供应", "固定供应", "长期拿货"], "quantity"],
  ["size_general", "quality", 74, ["size", "what size", "coconut size"], ["规格", "大小", "什么size"], "quality"],
  ["size_big", "quality", 75, ["big coconut", "large size"], ["大粒", "大的椰子", "大size"], "quality"],
  ["size_medium", "quality", 74, ["medium coconut", "medium size"], ["中粒", "中等", "中size"], "quality"],
  ["size_small", "quality", 74, ["small coconut", "small size"], ["小粒", "小的椰子", "小size"], "quality"],
  ["sweetness_question", "quality", 80, ["sweet", "sweet coconut", "is it sweet"], ["甜吗", "甜不甜", "椰水甜"], "quality"],
  ["water_content_question", "quality", 80, ["water", "more water", "coconut water much"], ["水多吗", "椰水多吗", "够水吗"], "quality"],
  ["delivery_general", "delivery", 125, ["delivery", "can deliver", "u deliver", "send to me"], ["送货", "可以送吗", "可以送货吗", "可以载过来吗"], "delivery"],
  ["delivery_cost_question", "delivery", 130, ["delivery how much", "delivery cost", "transport fee"], ["送货多少钱", "运输费", "载送多少钱"], "delivery"],
  ["pickup_general", "delivery", 110, ["pickup", "pick up", "collect"], ["取货", "自取", "拿货"], "delivery"],
  ["self_collect", "delivery", 112, ["self collect", "can collect myself"], ["自取可以吗", "自己拿", "自己取"], "delivery"],
  ["lorry_arrangement", "delivery", 118, ["lorry", "truck", "transport arrangement"], ["罗里", "货车", "罗里安排"], "delivery"],
  ["farm_visit_general", "visit", 115, ["can visit farm", "visit farm", "farm tour"], ["可以参观吗", "可以参观农场吗", "农场参观"], "visit"],
  ["farm_visit_appointment", "visit", 118, ["need appointment", "book visit", "appointment visit"], ["要预约吗", "预约参观", "需要预约"], "visit"],
  ["farm_visit_tomorrow", "visit", 120, ["come tomorrow", "visit tomorrow"], ["明天可以来吗", "明天参观", "明天去农场"], "visit"],
  ["farm_visit_group", "visit", 112, ["group visit", "bring people", "many visitors"], ["团体参观", "带人来", "多人参观"], "visit"],
  ["farm_visit_family", "visit", 112, ["family visit", "bring family"], ["带家人", "家庭参观", "一家人来"], "visit"],
  ["restaurant_supply", "customer", 100, ["restaurant", "restaurant supply"], ["餐厅", "餐厅用", "餐厅供应"], "customer"],
  ["hotel_supply", "customer", 100, ["hotel", "hotel supply"], ["酒店", "酒店供应", "酒店用"], "customer"],
  ["cafe_supply", "customer", 100, ["cafe", "coffee shop", "cafe supply"], ["咖啡店", "咖啡厅", "咖啡店要拿货"], "customer"],
  ["drink_shop_supply", "customer", 100, ["drink shop", "juice stall", "beverage"], ["饮料店", "果汁档", "水档"], "customer"],
  ["market_reseller", "customer", 100, ["market", "reseller", "sell again"], ["市场", "转卖", "转售"], "customer"],
  ["distributor_inquiry", "collaboration", 105, ["distributor", "distribute", "agent"], ["代理", "经销", "分销"], "collaboration"],
  ["supplier_inquiry", "collaboration", 95, ["supplier", "be supplier", "supply partner"], ["供应商", "供应合作", "供应伙伴"], "collaboration"],
  ["processing_factory_inquiry", "customer", 105, ["factory", "processing factory", "processor"], ["工厂", "加工厂", "食品厂"], "customer"],
  ["event_order", "event", 96, ["event", "event order", "function"], ["活动", "活动订单", "function"], "event"],
  ["wedding_order", "event", 98, ["wedding", "wedding coconut"], ["婚礼", "结婚", "婚宴"], "event"],
  ["party_order", "event", 95, ["party", "party order"], ["派对", "聚会"], "event"],
  ["sample_request", "sample", 90, ["sample", "sample request"], ["样品", "要样品"], "sample"],
  ["trial_order", "sample", 92, ["trial order", "test order", "try first"], ["试单", "试试看", "先试"], "sample"],
  ["first_order", "sample", 88, ["first order", "first time buyer"], ["第一次订", "第一次买"], "sample"],
  ["payment_general", "payment", 105, ["payment", "pay how", "how to pay"], ["付款", "怎样付款", "怎么付款"], "payment"],
  ["deposit_question", "payment", 108, ["deposit", "need deposit"], ["订金", "要订金吗", "定金"], "payment"],
  ["cash_question", "payment", 100, ["cash", "pay cash"], ["现金", "给现金"], "payment"],
  ["bank_transfer_question", "payment", 100, ["bank transfer", "bank in", "transfer"], ["银行转账", "转账", "bank in"], "payment"],
  ["credit_terms", "payment", 110, ["credit terms", "pay later", "term"], ["账期", "欠账", "可以欠账吗"], "payment"],
  ["invoice_request", "document", 125, ["invoice", "need invoice", "issue invoice"], ["发票", "开发票", "可以开发票吗"], "document"],
  ["receipt_request", "document", 118, ["receipt", "issue receipt"], ["收据", "有收据吗"], "document"],
  ["quotation_document", "document", 115, ["quotation document", "formal quote"], ["报价单", "正式报价"], "document"],
  ["company_invoice", "document", 115, ["company invoice", "billing details"], ["公司单", "公司发票", "开公司"], "document"],
  ["contact_general", "contact", 90, ["contact", "how contact", "reach you"], ["联系", "怎样联系", "怎么联系"], "contact"],
  ["whatsapp_contact", "contact", 95, ["whatsapp", "whatsapp you"], ["WhatsApp", "whatsapp联系"], "contact"],
  ["email_contact", "contact", 92, ["email", "send email"], ["电邮", "邮件", "email"], "contact"],
  ["phone_question", "contact", 92, ["phone", "phone number", "call"], ["电话", "电话号码", "打电话"], "contact"],
  ["location_general", "location", 95, ["where is farm", "farm where", "address", "map"], ["农场在哪里", "地址", "地图", "哪里"], "location"],
  ["port_dickson_question", "location", 90, ["port dickson", "pd farm"], ["Port Dickson", "波德申", "PD"], "location"],
  ["opening_hours", "timing", 100, ["opening hours", "what time open", "open"], ["开门", "营业时间", "几点开"], "timing"],
  ["today_timing", "timing", 105, ["today", "today can"], ["今天", "今天可以吗"], "timing"],
  ["tomorrow_timing", "timing", 103, ["tomorrow", "tomorrow can"], ["明天", "明天可以吗"], "timing"],
  ["complaint_general", "complaint", 145, ["complaint", "i complain", "not happy"], ["投诉", "我要投诉", "不满意"], "complaint"],
  ["damaged_product", "complaint", 146, ["damaged", "broken", "coconut bad"], ["坏了", "损坏", "椰子坏了"], "complaint"],
  ["wrong_quantity", "complaint", 146, ["wrong quantity", "quantity wrong", "short"], ["数量不对", "少了", "数量错"], "complaint"],
  ["wrong_product", "complaint", 146, ["wrong product", "wrong item"], ["产品不对", "拿错", "货不对"], "complaint"],
  ["quality_not_good", "complaint", 146, ["not fresh", "not good", "quality problem"], ["不新鲜", "不好", "质量问题"], "complaint"],
  ["refund_question", "complaint", 144, ["refund", "money back"], ["退款", "退钱"], "complaint"],
  ["organic_question", "certification", 138, ["organic", "is organic"], ["有机", "有机吗"], "certification"],
  ["certificate_question", "certification", 138, ["certificate", "certified"], ["认证", "证书", "有认证吗"], "certification"],
  ["pesticide_question", "certification", 138, ["pesticide", "chemical"], ["农药", "化学", "有农药吗"], "certification"],
  ["halal_question", "certification", 138, ["halal", "halal certificate"], ["halal", "清真"], "certification"],
  ["export_general", "export", 130, ["export", "overseas", "international"], ["出口", "海外", "国际"], "export"],
  ["singapore_question", "export", 135, ["singapore", "export singapore"], ["新加坡", "出口新加坡"], "export"],
  ["overseas_delivery", "export", 128, ["ship overseas", "overseas order"], ["运去国外", "海外订单"], "export"],
  ["packaging_general", "custom", 100, ["packing", "packaging"], ["包装", "包装方式"], "custom"],
  ["special_packing", "custom", 105, ["special packing", "custom packing"], ["特别包装", "定制包装"], "custom"],
  ["label_question", "custom", 102, ["label", "label packing"], ["标签", "贴标签"], "custom"],
  ["custom_size", "custom", 102, ["custom size", "special size"], ["特别规格", "定制规格"], "custom"],
  ["website_contact_form", "chatbot", 90, ["contact form", "form send", "email app"], ["表格", "email app", "电邮应用"], "chatbot"],
  ["language_switch", "chatbot", 70, ["chinese", "english", "language"], ["中文", "英文", "语言"], "chatbot"],
  ["unrelated_question", "fallback", 30, ["car", "weather", "movie", "phone brand"], ["车", "天气", "电影", "手机"], "fallback"],
  ["medical_question", "fallback", 130, ["medical", "health cure", "medicine"], ["医疗", "治病", "药"], "fallback"],
  ["legal_question", "fallback", 130, ["legal", "lawyer", "lawsuit"], ["法律", "律师", "起诉"], "fallback"],
  ["can_or_not", "fallback", 28, ["can", "can or not", "ok"], ["可以吗", "可以不可以", "可以"], "fallback"],
  ["got_or_not", "stock", 120, ["got or not", "got stock ah", "got coconut ah"], ["有吗", "有没有"], "stock"],
  ["how_much_lah", "price", 140, ["how much lah", "price ah", "cheap ah"], ["几钱", "多少钱啦"], "price"],
  ["i_want_order", "quantity", 70, ["i want order", "want order", "i want"], ["我要order", "我要订", "我要拿货"], "quantity"],
  ["mixed_price_delivery", "price", 145, ["delivery to kl can", "price can cheaper", "price bulk order"], ["price 可以便宜吗", "delivery 到 KL can", "明天 stock 有吗"], "price"],
  ["capture_product", "capture", 35, ["product", "which product"], ["什么产品", "哪一个产品"], "product"],
  ["capture_quantity", "capture", 40, ["quantity", "how many", "pieces"], ["数量", "多少粒", "几粒"], "quantity"],
  ["capture_date", "capture", 40, ["date", "when need", "required date"], ["日期", "几时要", "什么时候"], "timing"],
  ["capture_location", "capture", 40, ["location", "where deliver"], ["地点", "送哪里", "在哪里"], "delivery"],
  ["capture_delivery_or_pickup", "capture", 40, ["pickup or delivery", "deliver or collect"], ["取货还是送货", "自取还是送"], "delivery"],
  ["capture_business_type", "capture", 35, ["business type", "what business"], ["业务类型", "什么生意"], "customer"]
].forEach((route) => addOrbitRoute(...route));

addOrbitRoute("assistant_capability", "greeting", 80, ["what can i ask", "what can you help", "can ask", "how can you help"], ["可以问吗", "可以问什么", "你可以帮什么"], "greeting");
addOrbitRoute("coconut_use_case_processing", "peeled", 72, ["process coconut", "processed coconut", "processing coconut"], ["加工椰子", "处理椰子"], "peeled");
addOrbitRoute("cn_collaboration_casual", "collaboration", 120, [], ["\u6211\u8981\u5408\u4f5c", "\u5408\u4f5c", "\u5546\u4e1a\u5408\u4f5c"], "collaboration");
addOrbitRoute("cn_wholesale_casual", "quantity", 118, [], ["\u6211\u8981\u6279\u53d1", "\u6279\u53d1", "\u62ff\u8d27"], "quantity");
addOrbitRoute("cn_coconut_stock_casual", "stock", 126, ["got coconut ah"], ["\u6709\u6930\u5b50\u5417", "\u6930\u5b50\u6709\u5417", "\u6930\u5b50"], "stock");
addOrbitRoute("cn_unclear_order_casual", "quantity", 84, ["want order", "i want order"], ["\u6211\u8981 order", "\u6211\u8981\u8ba2", "\u4e0d\u77e5\u9053\u591a\u5c11"], "quantity");

function inferOrbitRouteCategory(id = "") {
  const normalizedId = String(id).replace(/-/g, "_");
  if (/price|quote|quotation/.test(normalizedId)) return "price";
  if (/stock|availability|available/.test(normalizedId)) return "stock";
  if (/delivery|transport|pickup|collect/.test(normalizedId)) return "delivery";
  if (/visit|appointment|tour/.test(normalizedId)) return "visit";
  if (/peeled|processed|processing/.test(normalizedId)) return "peeled";
  if (/fresh|young|coconut_supply/.test(normalizedId)) return "fresh";
  if (/business|collaboration|wholesale|supplier|partner/.test(normalizedId)) return "collaboration";
  if (/contact|whatsapp|email/.test(normalizedId)) return "contact";
  if (/invoice|receipt|document/.test(normalizedId)) return "document";
  if (/payment|deposit/.test(normalizedId)) return "payment";
  if (/organic|certificate|halal|pesticide|chemical/.test(normalizedId)) return "certification";
  if (/export|overseas|singapore/.test(normalizedId)) return "export";
  if (/complaint|issue|quality_problem|damaged|refund/.test(normalizedId)) return "complaint";
  return "fallback";
}

orbitFarmAnswerRoutes.forEach((route) => {
  if (Array.isArray(route.keywords) && !route.keywordsEn) route.keywordsEn = route.keywords;
  if (route.reply && !route.answerEn) route.answerEn = route.reply;
  if (!route.category) route.category = inferOrbitRouteCategory(route.id);
  const template = orbitFarmAnswerTemplates[route.category] || orbitFarmAnswerTemplates.fallback;
  if (!route.followUpEn) route.followUpEn = template.followEn;
  if (!route.followUpCn) route.followUpCn = template.followCn;
});

function createOrbitAssistantSession() {
  return {
    currentIntent: "unknown",
    lastPromptKey: null,
    lastSummaryKey: null,
    summaryShown: false,
    lastRouteId: null,
    lastCategory: null,
    collected: {
      inquiryType: null,
      product: null,
      quantity: null,
      date: null,
      location: null,
      deliveryOrPickup: null,
      businessType: null,
      visitDate: null,
      visitorCount: null,
      purpose: null,
      orderDetails: null,
      issueDescription: null,
      photoAvailable: null,
      complaintDate: null
    }
  };
}

let orbitAssistantSession = createOrbitAssistantSession();

function resetOrbitAssistantSession() {
  orbitAssistantSession = createOrbitAssistantSession();
}

const NAVIGATION_PAGE_HREFS = {
  home: "index.html",
  about: "about.html",
  products: "products.html",
  process: "process.html",
  story: "story.html",
  gallery: "gallery.html",
  visit: "visit.html",
  contact: "contact.html"
};

document.addEventListener("DOMContentLoaded", async () => {
  console.log("Orbit Farm DOM ready:", ORBIT_FARM_BUILD_VERSION);
  try {
    await setLanguage(currentLanguage);
    initMobileMenu();
    initLanguageToggle();
    initGalleryFiltering();
    initGalleryLightbox();
    initInquiryForm();
    initChatWidget();
  } catch (error) {
    console.error("Orbit Farm startup failed:", ORBIT_FARM_BUILD_VERSION, error);
    document.body.classList.add("app-error");
  }
});

function getSavedLanguage() {
  try { return localStorage.getItem("orbitFarmLanguage") || "en"; } catch { return "en"; }
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function cloneContent(value) {
  if (value === undefined) return undefined;
  return JSON.parse(JSON.stringify(value));
}

function getArrayItemKey(item) {
  if (!isPlainObject(item)) return "";
  return item.id || item.page || item.value || item.name || item.imagePath || item.label || item.title || item.href || item.category || "";
}

function mergeArrayWithFallback(fallbackArray = [], loadedArray = []) {
  if (!Array.isArray(loadedArray)) return cloneContent(fallbackArray);
  if (!Array.isArray(fallbackArray) || fallbackArray.length === 0) return cloneContent(loadedArray);

  const fallbackHasObjects = fallbackArray.some(isPlainObject);
  if (!fallbackHasObjects) return loadedArray.length ? cloneContent(loadedArray) : cloneContent(fallbackArray);

  return fallbackArray.map((fallbackItem, index) => {
    const key = getArrayItemKey(fallbackItem);
    const keyedLoadedItem = key ? loadedArray.find((item) => getArrayItemKey(item) === key) : null;
    const loadedItem = keyedLoadedItem || loadedArray[index];
    return mergeWithFallback(fallbackItem, loadedItem);
  });
}

function mergeWithFallback(fallbackValue, loadedValue) {
  if (Array.isArray(fallbackValue)) return mergeArrayWithFallback(fallbackValue, loadedValue);
  if (isPlainObject(fallbackValue)) {
    const base = cloneContent(fallbackValue);
    if (!isPlainObject(loadedValue)) return base;
    Object.keys(base).forEach((key) => {
      base[key] = mergeWithFallback(base[key], loadedValue[key]);
    });
    Object.keys(loadedValue).forEach((key) => {
      if (!(key in base)) base[key] = cloneContent(loadedValue[key]);
    });
    return base;
  }
  return loadedValue === undefined || loadedValue === null ? fallbackValue : loadedValue;
}

function normalizeLanguage(language) {
  return CONTENT_PATHS[language] ? language : "en";
}

async function loadContent(language) {
  const safeLanguage = normalizeLanguage(language);
  const fallback = FALLBACK_CONTENT[safeLanguage] || FALLBACK_CONTENT.en;
  try {
    const response = await fetch(CONTENT_PATHS[safeLanguage], { cache: "no-store" });
    if (!response.ok) throw new Error(`Unable to load ${CONTENT_PATHS[safeLanguage]}`);
    const loadedContent = await response.json();
    return normalizeContentNavigation(mergeWithFallback(fallback, loadedContent));
  } catch (error) {
    console.warn(`Using Orbit Farm ${safeLanguage.toUpperCase()} fallback content:`, error);
    return normalizeContentNavigation(cloneContent(fallback));
  }
}

function normalizeContentNavigation(content) {
  if (!content?.site?.navigation) return content;
  content.site.navigation = content.site.navigation.map((item) => {
    const page = item.page || "";
    const fallbackItem = FALLBACK_CONTENT.en.site.navigation.find((navItem) => navItem.page === page);
    return {
      label: item.label || fallbackItem?.label || page,
      page,
      href: NAVIGATION_PAGE_HREFS[page] || item.href || fallbackItem?.href || "index.html"
    };
  });
  return content;
}

async function setLanguage(language) {
  currentLanguage = normalizeLanguage(language);
  currentContent = await loadContent(currentLanguage);
  try { localStorage.setItem("orbitFarmLanguage", currentLanguage); } catch {}
  document.documentElement.lang = currentContent.site.language || currentLanguage;
  renderSite();
}

function renderSite() {
  const page = currentContent.pages[currentPage] || currentContent.pages.home;
  document.title = page.metaTitle || "Orbit Farm";
  setMeta("description", page.metaDescription || "Orbit Farm website");
  setMeta("og:title", page.metaTitle || "Orbit Farm", true);
  setMeta("og:description", page.metaDescription || "Orbit Farm website", true);
  setMeta("twitter:title", page.metaTitle || "Orbit Farm");
  setMeta("twitter:description", page.metaDescription || "Orbit Farm website");
  renderNav();
  renderLanguages();
  renderPage(page);
  renderFooter();
  renderBrand();
  renderFloatingContact();
  renderChatWidget();
  prepareSectionMotion();
  initScrollReveal();
  initActiveNavigation();
  markAppReady();
  scrollToCurrentHashTarget();
}

function markAppReady() {
  document.body.dataset.appReady = ORBIT_FARM_BUILD_VERSION;
  document.body.classList.add("app-ready");
  let marker = document.getElementById("orbitFarmBuildMarker");
  if (!marker) {
    marker = document.createElement("div");
    marker.id = "orbitFarmBuildMarker";
    marker.hidden = true;
    document.body.appendChild(marker);
  }
  marker.textContent = ORBIT_FARM_BUILD_VERSION;
  console.log("Orbit Farm render complete:", ORBIT_FARM_BUILD_VERSION);
}

function setMeta(name, value, property = false) {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  const tag = document.querySelector(selector);
  if (tag) tag.setAttribute("content", value);
}

function scrollToCurrentHashTarget() {
  const hash = window.location.hash;
  if (!hash || hash.length < 2) return;
  const id = decodeURIComponent(hash.slice(1));
  const scrollToTarget = () => {
    const target = document.getElementById(id);
    if (!target) return false;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const top = target.getBoundingClientRect().top + window.scrollY - margin;
    window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion ? "auto" : "smooth" });
    return true;
  };
  [0, 120, 420, 900, 1600].forEach((delay) => {
    setTimeout(() => requestAnimationFrame(scrollToTarget), delay);
  });
}

function escapeHTML(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function photoStyle(item = {}) {
  if (!item.imagePath) return "";
  return ` style="--photo-url: url('${escapeHTML(item.imagePath)}'); --photo-position: ${escapeHTML(item.imagePosition || "center center")}"`;
}

function buildWhatsAppLink(text) {
  return `https://wa.me/${currentContent.contact.whatsappNumber}?text=${encodeURIComponent(text || currentContent.global.whatsappText)}`;
}

function hasExistingWhatsAppLink() {
  return Boolean(currentContent.contact?.whatsappNumber && document.querySelector("[data-whatsapp-direct], [data-inline-whatsapp]"));
}

function buildWhatsAppSummaryMessage(summaryText, language) {
  return language === "cn"
    ? `你好 Orbit Farm，我想查询以下询问：\n\n${summaryText}\n\n麻烦帮我查看供应、价格和安排。谢谢。`
    : `Hi Orbit Farm, I would like to check this inquiry:\n\n${summaryText}\n\nPlease help check current supply, price, and arrangement. Thank you.`;
}

function updateWhatsAppSummaryHandoff(summaryText, language) {
  if (!hasExistingWhatsAppLink()) return;
  const href = buildWhatsAppLink(buildWhatsAppSummaryMessage(summaryText, language));
  document.querySelectorAll("[data-whatsapp-direct], [data-inline-whatsapp]").forEach((link) => {
    link.href = href;
  });
}

function buildEmailLink(subject, body) {
  return `mailto:${currentContent.contact.email}?subject=${encodeURIComponent(subject || currentContent.global.emailSubject)}&body=${encodeURIComponent(body || "Hi Orbit Farm,\n\nI would like to ask about your farm products.")}`;
}

function renderBrand() {
  document.querySelectorAll("[data-site-brand]").forEach((item) => (item.textContent = currentContent.site.brandName));
  document.querySelectorAll("[data-logo-img]").forEach((img) => {
    const logoPath = currentContent.site.logoPath;
    img.alt = `${currentContent.site.brandName} logo`;
    if (!logoPath) {
      img.hidden = true;
      img.removeAttribute("src");
      return;
    }
    const test = new Image();
    test.onload = () => {
      if (img.getAttribute("src") !== logoPath) img.src = logoPath;
      img.hidden = false;
    };
    test.onerror = () => {
      img.hidden = true;
      img.removeAttribute("src");
    };
    test.src = logoPath;
  });
}

function renderNav() {
  const nav = document.querySelector("[data-nav]");
  if (!nav) return;
  nav.innerHTML = currentContent.site.navigation
    .map((item) => `<li><a class="nav-link${item.page === currentPage ? " active" : ""}" href="${escapeHTML(item.href)}">${escapeHTML(item.label)}</a></li>`)
    .join("");
}

function renderLanguages() {
  const wrap = document.querySelector("[data-language-toggle]");
  if (!wrap) return;
  wrap.innerHTML = currentContent.site.languages
    .map((item) => `<button class="language-button${item.value === currentLanguage ? " active" : ""}" type="button" data-lang="${escapeHTML(item.value)}">${escapeHTML(item.label)}</button>`)
    .join("");
}

function renderPage(page) {
  const root = document.querySelector("[data-page-root]");
  if (!root) return;
  const renderers = { home: renderHome, about: renderAbout, products: renderProductsPage, process: renderProcessPage, story: renderStoryPage, gallery: renderGalleryPage, visit: renderVisitPage, contact: renderContactPage };
  root.innerHTML = (renderers[currentPage] || renderHome)(page);
}

function renderHeroTrust(hero = {}) {
  if (Array.isArray(hero.trustStrip) && hero.trustStrip.length) {
    return `<div class="hero-trust-strip">${hero.trustStrip.map((item) => `<div class="hero-trust-item"><strong>${escapeHTML(item.label)}</strong><span>${escapeHTML(item.text)}</span></div>`).join("")}</div>`;
  }
  return hero.chips ? `<div class="hero-chips">${hero.chips.map((chip) => `<span>${escapeHTML(chip)}</span>`).join("")}</div>` : "";
}

function renderHeroIntro(hero = {}) {
  if (Array.isArray(hero.introLines) && hero.introLines.length) {
    return `<p class="hero-intro">${hero.introLines.map((line) => `<span>${escapeHTML(line)}</span>`).join("")}</p>`;
  }
  return `<p class="hero-intro">${escapeHTML(hero.intro)}</p>`;
}

function renderHeroMedia(hero = {}) {
  const poster = hero.imagePath ? ` poster="${escapeHTML(hero.imagePath)}"` : "";
  const video = hero.videoUrl ? `<video class="hero-video" autoplay muted loop playsinline preload="metadata"${poster} aria-label="${escapeHTML(hero.videoLabel || hero.title || "Orbit Farm hero video")}"><source src="${escapeHTML(hero.videoUrl)}" type="video/mp4" /></video>` : "";
  const card = hero.mediaCard === false ? "" : `<div class="hero-card"><span>${escapeHTML(currentContent.contact.location)}</span><strong>${escapeHTML(currentContent.contact.visitPolicy)}</strong></div>`;
  return `<div class="hero-media${hero.imagePath ? " has-photo" : ""}${hero.videoUrl ? " has-video" : ""}"${photoStyle(hero)}>${video}${card}</div>`;
}

function renderHeroScrollCue(hero = {}) {
  const label = hero.scrollCue || (currentLanguage === "cn" ? "\u5411\u4e0b\u63a2\u7d22" : "Scroll to discover");
  return `<a class="hero-scroll-cue" href="about.html#about" aria-label="${escapeHTML(label)}"><span>${escapeHTML(label)}</span></a>`;
}

function renderHero(page) {
  const hero = page.hero;
  if (hero.videoUrl) return `<section class="page-hero hero-scene section reveal">
    ${renderHeroMedia(hero)}
    <div class="hero-copy">
      <p class="eyebrow">${escapeHTML(hero.eyebrow)}</p>
      <h1>${escapeHTML(hero.title)}</h1>
      ${renderHeroIntro(hero)}
      <div class="hero-actions">${(hero.actions || []).map((action) => `<a class="button button-${escapeHTML(action.style || "primary")}" href="${escapeHTML(action.href)}">${escapeHTML(action.label)}</a>`).join("")}</div>
      ${renderHeroTrust(hero)}
    </div>
    ${renderHeroScrollCue(hero)}
  </section>`;
  return `<section class="page-hero section reveal">
    <div class="hero-copy">
      <p class="eyebrow">${escapeHTML(hero.eyebrow)}</p>
      <h1>${escapeHTML(hero.title)}</h1>
      ${renderHeroIntro(hero)}
      <div class="hero-actions">${(hero.actions || []).map((action) => `<a class="button button-${escapeHTML(action.style || "primary")}" href="${escapeHTML(action.href)}">${escapeHTML(action.label)}</a>`).join("")}</div>
      ${renderHeroTrust(hero)}
    </div>
    ${renderHeroMedia(hero)}
  </section>`;
}

function pageNav(pageKey) {
  return currentContent.site.navigation.find((item) => item.page === pageKey) || { label: pageKey, href: `${pageKey}.html` };
}

function renderSectionHeading(eyebrow, title, text) {
  return `<div class="section-heading"><p class="eyebrow">${escapeHTML(eyebrow || "")}</p><h2>${escapeHTML(title || "")}</h2>${text ? `<p>${escapeHTML(text)}</p>` : ""}</div>`;
}

function renderHomeCta(pageKey, style = "secondary") {
  const item = pageNav(pageKey);
  return `<a class="button button-${escapeHTML(style)}" href="${escapeHTML(item.href)}">${escapeHTML(item.label)}</a>`;
}

function renderHome(page) {
  return renderHero(page);
}

function renderAbout(page) {
  return `${renderHero(page)}<section class="section reveal" id="about"><div class="long-copy">${page.longCopy.map((p) => `<p>${escapeHTML(p)}</p>`).join("")}</div></section><section class="section section-soft reveal"><div class="grid value-grid">${page.values.map((item) => `<article class="value-card"><span>${escapeHTML(item.number)}</span><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.text)}</p></article>`).join("")}</div></section>`;
}

function renderProductsPage(page) {
  const labels = currentContent.products.detailLabels;
  return `${renderHero(page)}<section class="section reveal"><div class="product-grid">${currentContent.products.items.map((product) => `<article class="product-card" id="${escapeHTML(product.id)}"><div class="product-image has-photo"${photoStyle(product)}><span>${escapeHTML(product.label)}</span></div><div class="product-body"><p class="eyebrow">${escapeHTML(product.label)}</p><h2>${escapeHTML(product.title)}</h2><p>${escapeHTML(product.summary)}</p><div class="product-detail-grid"><article><strong>${escapeHTML(labels.for)}</strong><p>${escapeHTML(product.for)}</p></article><article><strong>${escapeHTML(labels.why)}</strong><p>${escapeHTML(product.why)}</p></article><article><strong>${escapeHTML(labels.note)}</strong><p>${escapeHTML(product.note)}</p></article><article><strong>${escapeHTML(labels.process)}</strong><ul class="product-process">${product.process.map((step) => `<li>${escapeHTML(step)}</li>`).join("")}</ul></article></div><a class="button button-primary" href="contact.html#inquiry">${escapeHTML(currentContent.products.cta)}</a></div></article>`).join("")}</div></section>`;
}

function renderProcessPage(page) {
  return `${renderHero(page)}<section class="section reveal"><p class="long-copy">${escapeHTML(page.longCopy)}</p><div class="process-grid">${currentContent.process.steps.map((step) => `<article class="process-card"><div class="process-image has-photo"${photoStyle(step)}><span class="process-number">${escapeHTML(step.number)}</span></div><div><h3>${escapeHTML(step.title)}</h3><p>${escapeHTML(step.description)}</p></div></article>`).join("")}</div></section>`;
}

function renderStoryPage(page) {
  return `${renderHero(page)}<section class="section reveal"><div class="long-copy">${page.paragraphs.map((p) => `<p>${escapeHTML(p)}</p>`).join("")}</div><div class="chapter-grid">${page.chapters.map((chapter) => `<article class="chapter-card"><h3>${escapeHTML(chapter.title)}</h3><p>${escapeHTML(chapter.text)}</p></article>`).join("")}</div></section>`;
}

function renderGalleryPage(page) {
  const labels = currentContent.gallery.storyLabels || {};
  const activeFilter = currentContent.gallery.filters.find((filter) => filter.active)?.value || currentContent.gallery.filters[0]?.value || "";
  return `${renderHero(page)}<section class="section reveal"><div class="gallery-controls" data-gallery-filters>${currentContent.gallery.filters.map((filter) => `<button class="filter-button${filter.value === activeFilter ? " active" : ""}" type="button" data-filter="${escapeHTML(filter.value)}">${escapeHTML(filter.label)}</button>`).join("")}</div><div class="gallery-grid" data-gallery-grid>${currentContent.gallery.items.map((item, index) => `<article class="gallery-item gallery-${escapeHTML(item.layout || "standard")}${item.category !== activeFilter ? " is-hidden" : ""}" data-category="${escapeHTML(item.category)}"><button class="gallery-open gallery-story-card" type="button" data-gallery-index="${index}" aria-label="${escapeHTML(labels.storyCard || currentContent.gallery.openLabel || "View image")}: ${escapeHTML(item.title || item.label || "")}"><div class="gallery-image has-photo"${photoStyle(item)}><span>${escapeHTML(categoryLabelFor(item.category))}</span></div><div class="gallery-card-copy"><p class="gallery-card-kicker">${escapeHTML(labels.storyCard || "Story Card")}</p><h3>${escapeHTML(item.title || item.label || "")}</h3><p>${escapeHTML(item.caption || "")}</p></div></button></article>`).join("")}</div></section>`;
}

function categoryLabelFor(category) {
  return currentContent.gallery.filters.find((filter) => filter.value === category)?.label || category || "";
}

function renderStoryInfoBlock(icon, label, content) {
  if (Array.isArray(content)) {
    if (!content.length) return "";
    return `<article class="story-info-card"><span class="story-icon story-icon-${escapeHTML(icon)}" aria-hidden="true"></span><div><h3>${escapeHTML(label)}</h3><ul>${content.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul></div></article>`;
  }
  if (!content) return "";
  return `<article class="story-info-card"><span class="story-icon story-icon-${escapeHTML(icon)}" aria-hidden="true"></span><div><h3>${escapeHTML(label)}</h3><p>${escapeHTML(content)}</p></div></article>`;
}

function renderStoryCtas(cta = []) {
  const safeActions = cta.filter((action) => action && (action.href || action.type === "whatsapp"));
  if (!safeActions.length) return "";
  return `<div class="story-cta-row">${safeActions.map((action) => {
    const href = action.type === "whatsapp" ? buildWhatsAppLink(action.whatsappText) : action.href;
    const target = action.type === "whatsapp" ? ' target="_blank" rel="noopener"' : "";
    return `<a class="button button-${escapeHTML(action.style || "secondary")}" href="${escapeHTML(href || "contact.html#inquiry")}"${target}>${escapeHTML(action.label || "Contact")}</a>`;
  }).join("")}</div>`;
}

function renderGalleryStoryLightbox(item) {
  const title = item.title || item.label || "";
  return `<section class="lightbox story-lightbox simple-story-lightbox" role="dialog" aria-modal="true" aria-labelledby="lightboxTitle" tabindex="-1">
    <button class="modal-close" type="button" aria-label="Close image preview" data-lightbox-close>&times;</button>
    <div class="story-lightbox-photo has-photo"${photoStyle(item)}></div>
    <div class="story-lightbox-copy">
      <p class="eyebrow">${escapeHTML(categoryLabelFor(item.category))}</p>
      <h2 id="lightboxTitle">${escapeHTML(title)}</h2>
      <p class="story-simple-text">${escapeHTML(item.story || item.caption || "")}</p>
    </div>
  </section>`;
}

function renderVisitLandmark(landmark) {
  if (!landmark) return "";
  const cards = (landmark.cards || []).map((card) => `<article class="visit-landmark-card">
    <strong>${escapeHTML(card.label)}</strong>
    <p>${escapeHTML(card.value)}</p>
  </article>`).join("");
  return `<section class="section section-soft reveal visit-landmark-section">
    <div class="visit-landmark-layout">
      <div class="visit-landmark-copy">
        <p class="eyebrow">${escapeHTML(currentContent.site.brandName)}</p>
        <h2>${escapeHTML(landmark.title)}</h2>
        <p>${escapeHTML(landmark.body)}</p>
        <div class="visit-landmark-cards">${cards}</div>
        ${renderVisitActions(landmark)}
      </div>
      ${renderVisitMapFrame(landmark)}
    </div>
  </section>`;
}

function renderVisitActions(landmark) {
  const emailBody = `Hi Orbit Farm,\n\nI would like to ask about a farm visit using the Persiaran Palm Springs public landmark.\n\nSource: Orbit Farm Website\nWebsite URL: https://www.orbitfarmcoconuts.com/`;
  const actions = (landmark.buttons || []).map((action) => {
    if (action.type === "maps") {
      return `<a class="button button-primary" href="${escapeHTML(landmark.mapsUrl || "#")}" target="_blank" rel="noopener">${escapeHTML(action.label)}</a>`;
    }
    if (action.type === "whatsapp") {
      return `<a class="button button-secondary" href="${escapeHTML(buildWhatsAppLink(currentContent.global.whatsappText))}" target="_blank" rel="noopener">${escapeHTML(action.label)}</a>`;
    }
    if (action.type === "email") {
      return `<a class="button button-ghost" href="${escapeHTML(buildEmailLink(currentContent.global.emailSubject, emailBody))}">${escapeHTML(action.label)}</a>`;
    }
    return "";
  }).join("");
  return actions ? `<div class="visit-landmark-actions">${actions}</div>` : "";
}

function renderVisitMapFrame(landmark) {
  if (!landmark?.mapEmbedUrl) return "";
  return `<div class="visit-map-frame">
    <iframe title="${escapeHTML(landmark.mapTitle || landmark.title)}" src="${escapeHTML(landmark.mapEmbedUrl)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </div>`;
}

function renderVisitHero(page) {
  const hero = page.hero;
  const landmark = page.landmark;
  const cards = (landmark?.cards || []).map((card) => `<article class="visit-landmark-card">
    <strong>${escapeHTML(card.label)}</strong>
    <p>${escapeHTML(card.value)}</p>
  </article>`).join("");
  return `<section class="page-hero section reveal visit-page-hero">
    <div class="hero-copy visit-hero-copy">
      <p class="eyebrow">${escapeHTML(hero.eyebrow)}</p>
      <h1>${escapeHTML(hero.title)}</h1>
      <p>${escapeHTML(hero.intro)}</p>
      ${landmark ? renderVisitActions(landmark) : ""}
      ${cards ? `<div class="visit-landmark-cards visit-hero-cards">${cards}</div>` : ""}
    </div>
    ${landmark ? `<div class="visit-hero-map">${renderVisitMapFrame(landmark)}</div>` : ""}
  </section>`;
}

function renderVisitPage(page) {
  return `${renderVisitHero(page)}<section class="section reveal"><div class="long-copy">${page.longCopy.map((p) => `<p>${escapeHTML(p)}</p>`).join("")}</div><div class="visit-facts">${page.facts.map((fact) => `<article class="fact-card"><strong>${escapeHTML(fact.label)}</strong><p>${escapeHTML(fact.value)}</p></article>`).join("")}</div></section>`;
}

function renderContactPage(page) {
  return `${renderHero(page)}<section class="section section-soft reveal" id="inquiry"><div class="inquiry-layout"><div class="section-heading"><p class="eyebrow">${escapeHTML(currentContent.inquiry.directEmailLabel)}</p><h2>${escapeHTML(currentContent.inquiry.heading)}</h2><p>${escapeHTML(currentContent.inquiry.body)}</p><p><strong>Email:</strong> <a href="mailto:${escapeHTML(currentContent.contact.email)}">${escapeHTML(currentContent.contact.email)}</a></p><p><strong>WhatsApp:</strong> <a data-inline-whatsapp target="_blank" rel="noopener">${escapeHTML(currentContent.contact.whatsappDisplay)}</a></p></div><form class="inquiry-form" id="inquiryForm" novalidate><div class="form-grid">${currentContent.inquiry.fields.map(renderField).join("")}</div><button class="button button-primary" type="submit">${escapeHTML(currentContent.inquiry.submitLabel)}</button><p class="form-success" id="formSuccess" role="status">${escapeHTML(currentContent.inquiry.successMessage)}</p></form></div></section>`;
}

function prepareSectionMotion() {
  const selectors = [
    ".hero-copy .eyebrow",
    ".hero-copy h1",
    ".hero-copy .hero-intro",
    ".hero-copy > p:not(.eyebrow)",
    ".hero-actions",
    ".section-heading .eyebrow",
    ".section-heading h2",
    ".section-heading > p",
    ".long-copy > p",
    ".visit-landmark-copy > .eyebrow",
    ".visit-landmark-copy h2",
    ".visit-landmark-copy > p:not(.eyebrow)",
    ".visit-landmark-actions",
    ".home-cta-row",
    ".home-contact-panel",
    ".gallery-controls",
    ".product-card",
    ".process-card",
    ".chapter-card",
    ".value-card",
    ".fact-card",
    ".gallery-item",
    ".visit-landmark-card",
    ".inquiry-form",
    ".product-body .button"
  ].join(",");

  document.querySelectorAll(".reveal:not(.hero-scene)").forEach((section) => {
    section.dataset.motionSection = "";
    const items = Array.from(section.querySelectorAll(selectors));
    let order = 0;
    items.forEach((item) => {
      if (item.closest("[data-motion-item]")) return;
      item.dataset.motionItem = "";
      item.style.setProperty("--motion-order", Math.min(order, 8));
      order += 1;
    });
  });
}

function renderField(field) {
  const required = field.required ? " required" : "";
  const wide = field.wide ? ' class="message-field"' : "";
  const error = `<span class="error-message">${escapeHTML(field.error || "")}</span>`;
  if (field.type === "select") return `<label${wide}>${escapeHTML(field.label)}<select name="${escapeHTML(field.name)}"${required}>${field.options.map((option) => `<option value="${escapeHTML(option.value)}">${escapeHTML(option.label)}</option>`).join("")}</select>${error}</label>`;
  if (field.type === "textarea") return `<label${wide}>${escapeHTML(field.label)}<textarea name="${escapeHTML(field.name)}" rows="${escapeHTML(field.rows || 5)}"${required}></textarea>${error}</label>`;
  return `<label${wide}>${escapeHTML(field.label)}<input type="${escapeHTML(field.type)}" name="${escapeHTML(field.name)}" autocomplete="${escapeHTML(field.autocomplete || "off")}"${required} />${error}</label>`;
}

function renderFooter() {
  const footer = document.querySelector("[data-footer]");
  if (!footer) return;
  if (currentPage === "home") {
    footer.innerHTML = "";
    return;
  }
  footer.innerHTML = `<div class="footer-grid"><div><a class="brand footer-brand" href="index.html"><span class="brand-logo-wrap"><img class="brand-logo-img" data-logo-img src="${escapeHTML(currentContent.site.logoPath)}" alt="${escapeHTML(currentContent.site.brandName)} logo" /></span><span>${escapeHTML(currentContent.site.brandName)}</span></a><p>${escapeHTML(currentContent.footer.description)}</p></div><div><h3>${escapeHTML(currentContent.footer.linksTitle)}</h3><ul class="footer-links">${currentContent.site.navigation.map((item) => `<li><a href="${escapeHTML(item.href)}">${escapeHTML(item.label)}</a></li>`).join("")}</ul></div><div><h3>${escapeHTML(currentContent.footer.contactTitle)}</h3><p>${escapeHTML(currentContent.contact.email)}</p><p>${escapeHTML(currentContent.contact.whatsappDisplay)}</p><p>${escapeHTML(currentContent.contact.location)}</p><p>${escapeHTML(currentContent.contact.visitPolicy)}</p></div></div><p class="copyright">${escapeHTML(currentContent.footer.copyright)}</p>`;
}

function renderFloatingContact() {
  document.querySelectorAll("[data-whatsapp-direct], [data-inline-whatsapp]").forEach((link) => {
    link.href = buildWhatsAppLink(currentContent.global.whatsappText);
    if (link.hasAttribute("data-whatsapp-direct")) link.textContent = currentContent.global.whatsappLabel;
  });
}

function renderChatWidget() {
  const chat = currentContent.chat;
  const toggle = document.querySelector("[data-chat-toggle]");
  if (toggle) {
    toggle.setAttribute("aria-label", chat.buttonLabel);
    toggle.innerHTML = `<span class="ask-toggle-icon" aria-hidden="true"><img class="ask-toggle-logo" src="${escapeHTML(currentContent.site.logoPath)}" alt="" onerror="this.hidden=true; this.nextElementSibling.hidden=false" /><span class="ask-toggle-fallback" hidden>OF</span></span><span class="ask-toggle-label">${escapeHTML(chat.buttonLabel)}</span>`;
  }
  setText("[data-chat-title]", chat.title);
  setText("[data-chat-note]", chat.helperNote);
  const greeting = document.querySelector("[data-chat-greeting]");
  if (greeting) {
    greeting.textContent = "";
    greeting.hidden = true;
  }
  const reply = document.querySelector("[data-chat-reply]");
  if (reply) {
    reply.hidden = true;
    reply.innerHTML = "";
  }
  const chatBody = document.querySelector("[data-chat-topics]");
  if (!chatBody) return;
  chatBody.innerHTML = `<div class="chat-log" data-chat-log aria-live="polite">${renderChatMessage("assistant", chat.greeting)}</div>
    <form class="chat-form" data-chat-form>
      <input type="text" name="question" autocomplete="off" placeholder="${escapeHTML(chat.inputPlaceholder || "Type your question...")}" aria-label="${escapeHTML(chat.inputPlaceholder || "Type your question...")}" />
      <button type="submit">${escapeHTML(chat.sendLabel || "Send")}</button>
    </form>`;
}

function setText(selector, text) {
  const element = document.querySelector(selector);
  if (element) element.textContent = text;
}

function renderChatMessage(role, text) {
  const label = role === "user" ? (currentLanguage === "cn" ? "\u4f60" : "You") : "Orbit Farm";
  const summaryText = role === "assistant" ? extractInquirySummaryText(text) : "";
  const language = detectLanguage(text);
  const copyLabel = language === "cn" ? "复制询问内容" : "Copy inquiry";
  const summaryAction = summaryText
    ? `<div class="chat-summary-actions"><button class="chat-copy-summary" type="button" data-copy-summary="${escapeHTML(encodeURIComponent(summaryText))}">${escapeHTML(copyLabel)}</button><small data-copy-status aria-live="polite"></small></div>`
    : "";
  return `<div class="chat-message chat-message-${escapeHTML(role)}${summaryText ? " chat-message-summary" : ""}"><span>${escapeHTML(label)}</span><p>${escapeHTML(text)}</p>${summaryAction}</div>`;
}

function getChatLanguage(question = "") {
  if (/[\u3400-\u9fff]/.test(question)) return "cn";
  return currentLanguage === "cn" ? "cn" : "en";
}

function getChatSource(language) {
  if (language === currentLanguage) return currentContent.chat;
  return FALLBACK_CONTENT[language]?.chat || currentContent.chat || FALLBACK_CONTENT.en.chat;
}

function normalizeInput(text = "") {
  return String(text)
    .toLocaleLowerCase()
    .replace(/[\u2019'".,!?;:()[\]{}<>\uff0c\u3002\uff01\uff1f\uff1b\uff1a\uff08\uff09\u3010\u3011\u300a\u300b\u3001]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeChatText(text = "") {
  return normalizeInput(text);
}

function detectLanguage(text = "") {
  if (/[\u3400-\u9fff]/.test(text)) return "cn";
  return currentLanguage === "cn" ? "cn" : "en";
}

function scoreRoute(input, route) {
  const normalizedQuestion = normalizeInput(input);
  const keywords = [
    ...(route.keywordsEn || []),
    ...(route.keywordsCn || []),
    ...(route.questionVariantsEn || []),
    ...(route.questionVariantsCn || [])
  ];
  let score = 0;
  keywords.forEach((keyword) => {
    const normalizedKeyword = normalizeInput(keyword);
    if (!normalizedKeyword) return;
    if (normalizedQuestion.includes(normalizedKeyword)) {
      const exactBoost = normalizedQuestion === normalizedKeyword ? 20 : 0;
      score += 10 + normalizedKeyword.length + exactBoost;
    } else if (normalizedKeyword.length >= 6 && normalizedKeyword.includes(normalizedQuestion) && normalizedQuestion.length >= 3) {
      score += 4;
    }
  });
  return score > 0 ? score + (route.priority || 0) : 0;
}

function scoreChatRoute(route, normalizedQuestion) {
  return scoreRoute(normalizedQuestion, route);
}

function findBestRoute(input) {
  const normalizedQuestion = normalizeInput(input);
  if (!normalizedQuestion || /\u4e0d\u76f8\u5173|\u968f\u4fbf/.test(normalizedQuestion)) return null;
  const bestMatch = orbitFarmAnswerRoutes.reduce((best, route) => {
    const score = scoreRoute(normalizedQuestion, route);
    return score > best.score ? { route, score } : best;
  }, { route: null, score: 0 });
  return bestMatch.route;
}

function getRouteTemplate(route) {
  if (!route) return orbitFarmAnswerTemplates.fallback;
  return orbitFarmAnswerTemplates[route.category] || orbitFarmAnswerTemplates.fallback;
}

function normalizeConversationIntent(intent = "unknown") {
  if (["greeting", "price", "stock", "delivery", "product", "bulk", "farm_visit", "collaboration", "complaint"].includes(intent)) return intent;
  if (["fresh", "peeled"].includes(intent)) return "product";
  if (intent === "quantity") return "bulk";
  if (intent === "visit") return "farm_visit";
  if (intent === "customer") return "collaboration";
  return "unknown";
}

function updateAssistantSession(route, input) {
  if (!route) return;
  orbitAssistantSession.lastRouteId = route.id;
  orbitAssistantSession.lastCategory = route.category || null;
  if (route.category) {
    orbitAssistantSession.currentIntent = normalizeConversationIntent(route.category);
  }
  collectConversationFields(input, orbitAssistantSession.currentIntent);
}

function hasAnyChatTerm(normalizedText, terms = []) {
  return terms.some((term) => {
    const normalizedTerm = normalizeInput(term);
    return normalizedTerm && normalizedText.includes(normalizedTerm);
  });
}

function isQuantityOnlyInput(input = "") {
  const text = String(input).trim().toLocaleLowerCase();
  return /^(\d{1,5}|[123]k|one hundred|five hundred|one thousand|two thousand|three thousand|一百|五百|一千|两千|二千|三千|[一二三四五六七八九十百千万]+)\s*(pcs?|pieces?|粒|个)?$/.test(text);
}

function extractConversationQuantity(normalizedText) {
  if (/\b3k\b|three thousand|3000|三千/.test(normalizedText)) return "3000";
  if (/\b2k\b|two thousand|2000|两千|二千/.test(normalizedText)) return "2000";
  if (/\b1k\b|one thousand|1000|一千/.test(normalizedText)) return "1000";
  if (/five hundred|500|五百/.test(normalizedText)) return "500";
  if (/one hundred|100|一百/.test(normalizedText)) return "100";
  const numberMatch = normalizedText.match(/\b\d{1,5}\b/);
  if (numberMatch) return numberMatch[0];
  return null;
}

function extractConversationDate(normalizedText) {
  if (/today|今天/.test(normalizedText)) return "today";
  if (/tomorrow|明天/.test(normalizedText)) return "tomorrow";
  if (/day after tomorrow|后天/.test(normalizedText)) return "day after tomorrow";
  if (/this week|这个星期|这星期|本周/.test(normalizedText)) return "this week";
  if (/next week|下个星期|下星期|下周/.test(normalizedText)) return "next week";
  if (/weekend|周末/.test(normalizedText)) return "weekend";
  const weekdayMatch = normalizedText.match(/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b|星期一|星期二|星期三|星期四|星期五|星期六|星期日|星期天/);
  if (weekdayMatch) return weekdayMatch[0];
  if (/weekly|every week|每周|每个星期|每星期/.test(normalizedText)) return "weekly";
  if (/monthly|every month|每月|每个月/.test(normalizedText)) return "monthly";
  const dateMatch = normalizedText.match(/\b\d{1,2}[/-]\d{1,2}(?:[/-]\d{2,4})?\b/);
  return dateMatch ? dateMatch[0] : null;
}

function isLocationPromptActive() {
  return /location|地点/.test(orbitAssistantSession.lastPromptKey || "");
}

function extractConversationLocation(normalizedText, intent) {
  const knownPlace = normalizedText.match(/\b(?:kl|kuala lumpur|pj|petaling jaya|rawang|klang|selangor|penang|johor|melaka|seremban|port dickson|negeri sembilan|singapore)\b|吉隆坡|巴生|万挠|雪兰莪|槟城|柔佛|马六甲|芙蓉|波德申|森美兰|新加坡/);
  if (knownPlace) return knownPlace[0];
  const expectsLocation = ["price", "stock", "delivery", "bulk", "collaboration"].includes(intent) || isLocationPromptActive();
  if (
    expectsLocation &&
    normalizedText.length >= 2 &&
    normalizedText.length <= 32 &&
    !extractConversationQuantity(normalizedText) &&
    !extractConversationDate(normalizedText) &&
    !hasAnyChatTerm(normalizedText, [
      "fresh", "ready coconut", "peeled", "coconut", "new", "product", "price", "quote", "how much",
      "delivery", "deliver", "send", "pickup", "pick up", "collect", "self collect", "transport", "stock", "available",
      "bulk", "wholesale", "weekly", "monthly", "collaboration", "partner", "business",
      "restaurant", "hotel", "cafe", "shop", "stall", "reseller", "factory", "supplier", "market",
      "新鲜", "削皮", "去皮", "椰子", "产品", "价格", "报价", "多少钱", "几钱", "价钱", "送货", "自取",
      "运输", "有货", "现货", "批发", "每周", "每月", "合作", "业务", "嫩椰", "椰青", "白椰",
      "餐厅", "酒店", "咖啡店", "店", "档口", "转售", "转卖", "工厂", "供应商", "市场"
    ])
  ) {
    return normalizedText;
  }
  return null;
}

function collectConversationFields(input, intent = "unknown") {
  const normalizedText = normalizeInput(input);
  const fields = orbitAssistantSession.collected;
  const changed = {};

  const inquiryType = {
    price: "price inquiry",
    stock: "stock inquiry",
    delivery: "delivery inquiry",
    bulk: "bulk inquiry",
    product: "product inquiry",
    collaboration: "collaboration inquiry",
    farm_visit: "farm visit inquiry",
    complaint: "complaint"
  }[intent];
  if (inquiryType && fields.inquiryType !== inquiryType) {
    fields.inquiryType = inquiryType;
    changed.inquiryType = inquiryType;
  }

  if (/fresh|young coconut|ready coconut|coconut|新鲜椰子|椰子|椰青|嫩椰/.test(normalizedText)) {
    if (fields.product !== "fresh coconut") {
      fields.product = "fresh coconut";
      changed.product = fields.product;
    }
  }
  if (/peeled|peeled coconut|削皮椰子|去皮椰子|削皮|去皮/.test(normalizedText)) {
    if (fields.product !== "peeled coconut") {
      fields.product = "peeled coconut";
      changed.product = fields.product;
    }
  }

  const quantity = extractConversationQuantity(normalizedText);
  if (quantity) {
    if (intent === "farm_visit" && /人|visitor|visitors|pax/.test(normalizedText)) {
      if (fields.visitorCount !== quantity) {
        fields.visitorCount = quantity;
        changed.visitorCount = quantity;
      }
    } else {
      if (fields.quantity !== quantity) {
        fields.quantity = quantity;
        changed.quantity = quantity;
      }
    }
  }

  const date = extractConversationDate(normalizedText);
  if (date) {
    if (intent === "farm_visit") {
      if (fields.visitDate !== date) {
        fields.visitDate = date;
        changed.visitDate = date;
      }
    } else {
      if (fields.date !== date) {
        fields.date = date;
        changed.date = date;
      }
    }
  }

  const location = isUnclearConversationInput(input) ? null : extractConversationLocation(normalizedText, intent);
  if (location) {
    if (fields.location !== location) {
      fields.location = location;
      changed.location = location;
    }
  }

  if (/delivery|deliver|send|transport|lorry|送货|送去|送到|运输|罗里|载送/.test(normalizedText)) {
    if (fields.deliveryOrPickup !== "delivery") {
      fields.deliveryOrPickup = "delivery";
      changed.deliveryOrPickup = "delivery";
    }
  }
  if (/pickup|pick up|collect|self collect|自取|取货/.test(normalizedText)) {
    if (fields.deliveryOrPickup !== "pickup") {
      fields.deliveryOrPickup = "pickup";
      changed.deliveryOrPickup = "pickup";
    }
  }
  if (/restaurant|hotel|cafe|shop|stall|reseller|factory|supplier|wholesale|market|餐厅|酒店|咖啡店|店|档口|转售|转卖|工厂|供应商|批发|市场/.test(normalizedText)) {
    if (fields.businessType !== "business") {
      fields.businessType = "business";
      changed.businessType = "business";
    }
  }
  if (intent === "farm_visit" && /study|learn|school|family|business|参观|学习|学校|家庭|业务|合作/.test(normalizedText)) {
    if (fields.purpose !== normalizedText) {
      fields.purpose = normalizedText;
      changed.purpose = normalizedText;
    }
  }
  if (
    intent === "complaint" &&
    normalizedText &&
    !fields.issueDescription &&
    hasAnyChatTerm(normalizedText, ["bad", "damaged", "wrong", "spoiled", "broken", "not good", "坏了", "不好", "错了", "损坏"])
  ) {
    fields.issueDescription = normalizedText;
    changed.issueDescription = normalizedText;
  }
  if (intent === "complaint" && normalizedText && !hasAnyChatTerm(normalizedText, ["complaint", "bad", "damaged", "wrong", "refund", "投诉", "坏了", "不好", "错了", "退款"])) {
    if (orbitAssistantSession.lastPromptKey === "complaint:details" && !fields.orderDetails) {
      fields.orderDetails = normalizedText;
      changed.orderDetails = normalizedText;
    } else if (orbitAssistantSession.lastPromptKey === "complaint:issue" && !fields.issueDescription) {
      fields.issueDescription = normalizedText;
      changed.issueDescription = normalizedText;
    } else if (orbitAssistantSession.lastPromptKey === "complaint:photo" && !fields.photoAvailable) {
      fields.photoAvailable = normalizedText;
      changed.photoAvailable = normalizedText;
    }
  }
  if (intent === "complaint" && date) {
    if (fields.complaintDate !== date) {
      fields.complaintDate = date;
      changed.complaintDate = date;
    }
  }

  return changed;
}

function detectConversationIntent(input) {
  const text = normalizeInput(input);
  if (!text) return "unknown";
  if (/^(hi|hello|hey|halo|你好|在吗|哈咯)$/.test(text)) return "greeting";
  if (hasAnyChatTerm(text, ["complaint", "bad", "damaged", "wrong", "refund", "投诉", "坏了", "不好", "错了", "退款"])) return "complaint";
  if (hasAnyChatTerm(text, ["how much", "price", "quote", "quotation", "几钱", "多少钱", "报价", "价钱"])) return "price";
  if (hasAnyChatTerm(text, ["stock", "got stock", "available", "tomorrow can", "有货吗", "明天有吗", "可以供应吗", "有货", "现货"])) return "stock";
  if (hasAnyChatTerm(text, ["delivery", "deliver", "send", "pickup", "transport", "lorry", "送货", "送去", "送到", "自取", "运输", "罗里"])) return "delivery";
  if (hasAnyChatTerm(text, ["visit", "farm visit", "appointment", "farm tour", "参观", "农场", "预约"])) return "farm_visit";
  if (hasAnyChatTerm(text, ["collaboration", "partner", "supplier", "business", "合作", "商业合作"])) return "collaboration";
  if (hasAnyChatTerm(text, ["100", "500", "1000", "2000", "3000", "1k", "2k", "3k", "bulk", "wholesale", "weekly", "monthly", "one hundred", "five hundred", "one thousand", "two thousand", "three thousand", "一百", "五百", "一千", "两千", "三千", "批发", "每周", "每月", "长期"])) return "bulk";
  if (hasAnyChatTerm(text, ["fresh", "fresh coconut", "young coconut", "ready coconut", "peeled", "peeled coconut", "coconut", "product", "嫩椰", "椰青", "新鲜椰子", "削皮椰子", "去皮椰子", "椰子", "产品"])) return "product";
  return "unknown";
}

function isResetConversationInput(input) {
  const text = normalizeInput(input);
  return hasAnyChatTerm(text, [
    "reset",
    "clear",
    "start over",
    "new inquiry",
    "new question",
    "another question",
    "重新开始",
    "清除",
    "新问题",
    "另一个问题",
    "换一个",
    "重来"
  ]);
}

function isStrongIntentSwitch(previousIntent, detectedIntent) {
  if (!previousIntent || previousIntent === "unknown" || previousIntent === "greeting") return false;
  if (!detectedIntent || detectedIntent === "unknown" || detectedIntent === "greeting") return false;
  if (previousIntent === detectedIntent) return false;
  return ["price", "stock", "delivery", "farm_visit", "collaboration", "complaint"].includes(detectedIntent);
}

function isUnclearConversationInput(input) {
  const text = normalizeInput(input);
  return /^(can|can ah|can or not|how|want|ok|ok can|可以吗|怎样|我要|要)$/.test(text);
}

function shouldUsePreviousIntent(intent, input) {
  const previousIntent = orbitAssistantSession.currentIntent;
  if (!previousIntent || previousIntent === "unknown" || previousIntent === "greeting") return false;
  if (isStrongIntentSwitch(previousIntent, intent)) return false;
  if (intent === "unknown") return true;
  if (intent === "bulk" && isQuantityOnlyInput(input)) return true;
  if (["price", "stock", "delivery", "product", "bulk"].includes(previousIntent) && intent === "product") return true;
  return false;
}

function goalReply(language, en, cn) {
  return language === "cn" ? cn : en;
}

function rememberGoalReply(promptKey, language, en, cn) {
  orbitAssistantSession.lastPromptKey = promptKey;
  return goalReply(language, en, cn);
}

function hasChangedField(changed = {}) {
  return Object.keys(changed).length > 0;
}

function buildMissingFieldsText(fields = {}, language) {
  const missing = [];
  if (!fields.product) missing.push(language === "cn" ? "产品类型" : "product type");
  if (!fields.quantity) missing.push(language === "cn" ? "数量" : "quantity");
  if (!fields.date) missing.push(language === "cn" ? "日期" : "date");
  if (!fields.location) missing.push(language === "cn" ? "地点" : "location");
  if (!fields.deliveryOrPickup) missing.push(language === "cn" ? "取货或送货方式" : "pickup or delivery");
  return missing.slice(0, 2).join(language === "cn" ? "和" : " and ");
}

function fieldOrMissing(value, language) {
  return value || (language === "cn" ? "未提供" : "not provided");
}

function displayPickupDelivery(value, language) {
  if (value === "delivery") return language === "cn" ? "送货" : "delivery";
  if (value === "pickup") return language === "cn" ? "自取" : "pickup";
  return fieldOrMissing(value, language);
}

function displayProduct(value, language) {
  if (language !== "cn") return fieldOrMissing(value, language);
  if (value === "fresh coconut") return "新鲜椰子";
  if (value === "peeled coconut") return "削皮椰子";
  return fieldOrMissing(value, language);
}

function displayDate(value, language) {
  if (language !== "cn") return fieldOrMissing(value, language);
  const labels = {
    today: "今天",
    tomorrow: "明天",
    "day after tomorrow": "后天",
    "this week": "这个星期",
    "next week": "下个星期",
    weekend: "周末",
    weekly: "每周",
    monthly: "每月"
  };
  return labels[value] || fieldOrMissing(value, language);
}

function getInquirySummaryKey(fields = {}) {
  return [
    fields.product,
    fields.quantity,
    fields.date,
    fields.location,
    fields.deliveryOrPickup,
    fields.businessType
  ].map((value) => value || "-").join("|");
}

function hasEnoughInquiryDetails(fields = {}) {
  return Boolean(
    (fields.product && fields.quantity && fields.date) ||
    (fields.product && fields.quantity && fields.location) ||
    (fields.quantity && fields.date && fields.location) ||
    (fields.product && fields.quantity && fields.deliveryOrPickup) ||
    (fields.product && fields.date && fields.location)
  );
}

function getSummaryMissingQuestion(fields = {}, language) {
  if (!fields.location) {
    return language === "cn"
      ? "发送前，还需要知道地点在哪里？"
      : "Before sending, what is the location?";
  }
  if (!fields.date) {
    return language === "cn" ? "发送前，还需要知道需要日期。" : "Before sending, what date do you need it?";
  }
  if (!fields.product) {
    return language === "cn" ? "发送前，还需要知道产品类型。" : "Before sending, is this for fresh coconut or peeled coconut?";
  }
  if (!fields.deliveryOrPickup) {
    return language === "cn" ? "发送前，还需要知道你要自取还是送货。" : "Before sending, is this pickup or delivery?";
  }
  return "";
}

function buildInquirySummary(language) {
  const fields = orbitAssistantSession.collected;
  const lines = language === "cn"
    ? [
      "这是你可以发给 Orbit Farm 的简单询问整理：",
      "",
      "询问整理：",
      `产品：${displayProduct(fields.product, language)}`,
      `数量：${fieldOrMissing(fields.quantity, language)}`,
      `需要日期：${displayDate(fields.date, language)}`,
      `地点：${fieldOrMissing(fields.location, language)}`,
      `取货/送货：${displayPickupDelivery(fields.deliveryOrPickup, language)}`,
      `客户类型：${fieldOrMissing(fields.businessType, language)}`,
      "",
      "请通过 WhatsApp 或 email 发送给 Orbit Farm，我们再确认供应、价格和安排。",
      "你可以复制这段整理，通过页面上的 WhatsApp 或 email 按钮发送。"
    ]
    : [
      "Here is a simple inquiry summary you can send to Orbit Farm:",
      "",
      "Inquiry Summary:",
      `Product: ${displayProduct(fields.product, language)}`,
      `Quantity: ${fieldOrMissing(fields.quantity, language)}`,
      `Needed date: ${displayDate(fields.date, language)}`,
      `Location: ${fieldOrMissing(fields.location, language)}`,
      `Pickup/Delivery: ${displayPickupDelivery(fields.deliveryOrPickup, language)}`,
      `Business type: ${fieldOrMissing(fields.businessType, language)}`,
      "",
      "Please send this to Orbit Farm so we can check availability, price, and arrangement.",
      "You can copy this summary and send it using the WhatsApp or email button on this page."
    ];
  const missingQuestion = getSummaryMissingQuestion(fields, language);
  if (missingQuestion) lines.push("", missingQuestion);
  return lines.join("\n");
}

function extractInquirySummaryText(text = "") {
  const value = String(text);
  const marker = value.includes("\n询问整理：") ? "\n询问整理：" : value.includes("\nInquiry Summary:") ? "\nInquiry Summary:" : value.includes("询问整理：") ? "询问整理：" : value.includes("Inquiry Summary:") ? "Inquiry Summary:" : "";
  if (!marker) return "";
  const markerIndex = value.indexOf(marker);
  const start = marker.startsWith("\n") ? markerIndex + 1 : markerIndex;
  const isChineseSummary = marker.includes("询问整理");
  const endMarkers = isChineseSummary
    ? ["\n\n请通过 WhatsApp", "\n\n确认前"]
    : ["\n\nPlease send this", "\n\nBefore confirming"];
  const end = endMarkers
    .map((item) => value.indexOf(item, start))
    .filter((index) => index > start)
    .sort((a, b) => a - b)[0];
  return value.slice(start, end || value.length).trim();
}

function buildInquirySummaryIfReady(language) {
  const fields = orbitAssistantSession.collected;
  if (!hasEnoughInquiryDetails(fields)) return null;
  const summaryKey = getInquirySummaryKey(fields);
  if (orbitAssistantSession.lastSummaryKey === summaryKey) return null;
  if (orbitAssistantSession.summaryShown) {
    orbitAssistantSession.lastSummaryKey = summaryKey;
    return null;
  }
  orbitAssistantSession.lastSummaryKey = summaryKey;
  orbitAssistantSession.summaryShown = true;
  return rememberGoalReply(`summary:${summaryKey}`, language, buildInquirySummary("en"), buildInquirySummary("cn"));
}

function hasImportantInquiryChange(changed = {}) {
  return ["product", "quantity", "date", "location", "deliveryOrPickup", "businessType"].some((field) => field in changed);
}

function buildPostSummaryUpdateReply(language) {
  const missingQuestion = getSummaryMissingQuestion(orbitAssistantSession.collected, language);
  const updated = language === "cn" ? "收到，我已经更新询问资料。" : "Got it, I updated the inquiry details.";
  return missingQuestion ? `${updated}\n\n${missingQuestion}` : updated;
}

function buildProductInquiryReply(intent, language, repeatedIntent) {
  const fields = orbitAssistantSession.collected;
  const subject = {
    price: {
      en: "price",
      cn: "价格",
      introEn: "Price depends on product type, quantity, date, and transport arrangement.",
      introCn: "价格会根据产品类型、数量、日期和运输安排而不同。"
    },
    stock: {
      en: "stock",
      cn: "现货",
      introEn: "Stock depends on harvest and current orders.",
      introCn: "供应会根据采收和现有订单而变动。"
    },
    delivery: {
      en: "delivery",
      cn: "送货",
      introEn: "Delivery or pickup depends on quantity, location, timing, and transport arrangement.",
      introCn: "送货或自取会根据数量、地点、时间和运输安排而定。"
    },
    bulk: {
      en: "bulk supply",
      cn: "批发供应",
      introEn: "Bulk supply needs product type and quantity first.",
      introCn: "批发供应需要先知道产品类型和数量。"
    },
    product: {
      en: "coconut supply",
      cn: "椰子供应",
      introEn: "Orbit Farm can guide coconut supply inquiries.",
      introCn: "Orbit Farm 可以协助了解椰子供应。"
    }
  }[intent] || {
    en: "inquiry",
    cn: "询问",
    introEn: "I can help with this inquiry.",
    introCn: "我可以帮你跟进这个询问。"
  };

  if (repeatedIntent) {
    const missing = buildMissingFieldsText(fields, language);
    return rememberGoalReply(
      `${intent}:repeat`,
      language,
      `I can help check ${subject.en}, but I still need ${missing || "a few details"} first.`,
      `可以帮你跟进${subject.cn}，不过还需要先知道${missing || "几个资料"}。`
    );
  }

  if (intent === "delivery") {
    if (!fields.location) {
      return rememberGoalReply("delivery:location", language, "Delivery or pickup depends on quantity, location, timing, and transport arrangement. What location should we check?", "送货或自取会根据数量、地点、时间和运输安排而定。需要确认哪个地点？");
    }
    if (!fields.quantity || !fields.date) {
      if (fields.quantity && !fields.date) return rememberGoalReply("delivery:date", language, "Got it. Which date do you need it?", "收到。哪一天要？");
      return rememberGoalReply("delivery:quantity-date", language, "Got it. What quantity do you need, and which date?", "收到。你需要多少数量？哪一天要？");
    }
    if (!fields.product) {
      return rememberGoalReply("delivery:product", language, "Thanks. Is this for fresh coconut or peeled coconut?", "谢谢。是新鲜椰子还是削皮椰子？");
    }
    const deliverySummary = buildInquirySummaryIfReady(language);
    if (deliverySummary) return deliverySummary;
    return rememberGoalReply("delivery:handoff", language, "Thanks. Please send these details by WhatsApp or email so Orbit Farm can check the arrangement properly.", "谢谢。请通过 WhatsApp 或 email 发送这些资料，方便 Orbit Farm 正确查看安排。");
  }

  if (intent === "stock" && (!fields.quantity || !fields.date)) {
    if (fields.date && !fields.quantity) {
      return rememberGoalReply("stock:quantity", language, "Stock depends on harvest and current orders. What quantity do you need?", "供应会根据采收和现有订单而变动。你需要多少数量？");
    }
    return rememberGoalReply("stock:quantity-date", language, "Stock depends on harvest and current orders. What quantity and date do you need?", "供应会根据采收和现有订单而变动。你需要多少数量？几时要？");
  }

  if (!fields.product) {
    if (intent === "price") {
      return rememberGoalReply(
        "price:product",
        language,
        "Price depends on product type, quantity, date, and transport arrangement. Please share product and quantity first so Orbit Farm can check before quoting. Are you asking for fresh coconut or peeled coconut?",
        "价格会根据产品类型、数量、日期和运输安排而不同。请先提供产品和数量，Orbit Farm 再确认后报价。你是要新鲜椰子还是削皮椰子？"
      );
    }
    return rememberGoalReply(
      `${intent}:product`,
      language,
      `${subject.introEn} Are you asking for fresh coconut or peeled coconut?`,
      `${subject.introCn}你是要新鲜椰子还是削皮椰子？`
    );
  }
  if (!fields.quantity) {
    return rememberGoalReply(`${intent}:quantity`, language, "Got it. How many pieces do you need?", "收到。你需要多少粒？");
  }
  if (!fields.date) {
    return rememberGoalReply(`${intent}:date`, language, "Thanks. When do you need it?", "好的。你几时需要？");
  }
  const summaryReply = buildInquirySummaryIfReady(language);
  if (summaryReply) return summaryReply;
  if (!fields.location) {
    return rememberGoalReply(
      `${intent}:location`,
      language,
      "Okay. What is the location?",
      "好的。地点在哪里？"
    );
  }
  if (!fields.deliveryOrPickup) {
    return rememberGoalReply(`${intent}:delivery`, language, "Thanks. Is it pickup or delivery?", "谢谢。你要自取还是送货？");
  }
  const completedSummaryReply = buildInquirySummaryIfReady(language);
  if (completedSummaryReply) return completedSummaryReply;
  if (!fields.businessType && ["bulk", "collaboration"].includes(intent)) {
    return rememberGoalReply(`${intent}:business`, language, "Is this for a shop, restaurant, reseller, or other business?", "这是档口、餐厅、转售，还是其他业务用途？");
  }
  return rememberGoalReply(
    `${intent}:handoff`,
    language,
    "Thanks. Please send these details by WhatsApp or email so Orbit Farm can check properly.",
    "谢谢。请把这些资料通过 WhatsApp 或 email 发给 Orbit Farm，方便正确查看。"
  );
}

function buildVisitFlowReply(language, repeatedIntent) {
  const fields = orbitAssistantSession.collected;
  if (repeatedIntent) {
    return rememberGoalReply(
      "farm_visit:repeat",
      language,
      "Farm visits are by appointment only. I still need the requested visit date first.",
      "农场参观需要先预约。还需要先知道你想申请哪一天来。"
    );
  }
  if (!fields.visitDate) {
    return rememberGoalReply("farm_visit:date", language, "Farm visits are by appointment only. What date would you like to request?", "农场参观需要先预约。你想申请哪一天来？");
  }
  if (!fields.visitorCount) {
    return rememberGoalReply("farm_visit:count", language, "Farm visits are by appointment only. How many visitors are coming?", "农场参观需要先预约。大概几个人来？");
  }
  if (!fields.purpose) {
    return rememberGoalReply("farm_visit:purpose", language, "Thanks. What is the purpose of the visit?", "谢谢。参观目的是什么？");
  }
  return rememberGoalReply("farm_visit:handoff", language, "Thanks. Please send these visit details by WhatsApp or email so Orbit Farm can review the request.", "谢谢。请通过 WhatsApp 或 email 发送参观资料，方便 Orbit Farm 查看申请。");
}

function buildCollaborationFlowReply(language, repeatedIntent) {
  const fields = orbitAssistantSession.collected;
  if (repeatedIntent) {
    return rememberGoalReply(
      "collaboration:repeat",
      language,
      "Orbit Farm can discuss collaboration, but I still need your business type first.",
      "Orbit Farm 可以讨论合作，不过还需要先知道你的业务类型。"
    );
  }
  if (!fields.businessType) {
    return rememberGoalReply("collaboration:business", language, "Orbit Farm can discuss suitable collaboration. What type of business are you running?", "Orbit Farm 可以讨论合适的合作。你是做什么类型的业务？");
  }
  if (!fields.product) {
    return rememberGoalReply("collaboration:product", language, "Got it. Which product are you interested in?", "收到。你对哪一种产品有兴趣？");
  }
  if (!fields.quantity) {
    return rememberGoalReply("collaboration:quantity", language, "Thanks. What expected quantity are you looking at?", "谢谢。你预计需要多少数量？");
  }
  if (!fields.location) {
    return rememberGoalReply("collaboration:location", language, "Okay. Where is your business location?", "好的。你的业务地点在哪里？");
  }
  return rememberGoalReply("collaboration:handoff", language, "Thanks. Please send these details by WhatsApp or email so Orbit Farm can review.", "谢谢。请通过 WhatsApp 或 email 发送这些资料，方便 Orbit Farm 查看。");
}

function buildComplaintFlowReply(language, repeatedIntent) {
  const fields = orbitAssistantSession.collected;
  if (repeatedIntent) {
    return rememberGoalReply(
      "complaint:repeat",
      language,
      "Orbit Farm can review the issue case by case. Please share order details, photos if available, date, and issue description.",
      "Orbit Farm 可以按个案查看问题。请提供订单资料、照片、日期和问题说明。"
    );
  }
  if (!fields.orderDetails) {
    return rememberGoalReply("complaint:details", language, "Sorry to hear that. Please share order details, photos if available, date, and issue description so Orbit Farm can review properly.", "不好意思听到这个情况。请提供订单资料、照片、日期和问题说明，Orbit Farm 才能正确查看。");
  }
  if (!fields.issueDescription) {
    return rememberGoalReply("complaint:issue", language, "Got it. What is the issue?", "收到。请说明是什么问题。");
  }
  if (!fields.photoAvailable) {
    return rememberGoalReply("complaint:photo", language, "Thanks. Do you have a photo available?", "谢谢。你有照片可以提供吗？");
  }
  if (!fields.complaintDate) {
    return rememberGoalReply("complaint:date", language, "Okay. What date did this happen?", "好的。这个情况是哪一天发生的？");
  }
  return rememberGoalReply("complaint:handoff", language, "Thanks. Please send those details by WhatsApp or email so Orbit Farm can review properly.", "谢谢。请通过 WhatsApp 或 email 发送这些资料，方便 Orbit Farm 正确查看。");
}

function buildConversationGoalReply(input, language) {
  if (isResetConversationInput(input)) {
    resetOrbitAssistantSession();
    return rememberGoalReply(
      "reset",
      language,
      "Sure, let's start a new inquiry. What would you like to check - coconut supply, price, delivery, farm visit, or collaboration?",
      "好的，我们重新开始。你想了解椰子供应、价格、送货、农场参观，还是业务合作？"
    );
  }
  const detectedIntent = detectConversationIntent(input);
  const previousIntent = orbitAssistantSession.currentIntent;
  const intent = shouldUsePreviousIntent(detectedIntent, input) ? orbitAssistantSession.currentIntent : detectedIntent;
  const changed = collectConversationFields(input, intent);
  const repeatedIntent = previousIntent === intent && detectedIntent === intent && !hasChangedField(changed);

  if (intent !== "unknown") {
    orbitAssistantSession.currentIntent = intent;
  }

  if (orbitAssistantSession.summaryShown && hasImportantInquiryChange(changed)) {
    return rememberGoalReply("summary:update", language, buildPostSummaryUpdateReply("en"), buildPostSummaryUpdateReply("cn"));
  }

  const fields = orbitAssistantSession.collected;

  if (intent === "greeting") {
    return rememberGoalReply(
      "greeting",
      language,
      "Hi, welcome to Orbit Farm. What would you like to check - coconut supply, price, delivery, farm visit, or collaboration?",
      "你好，欢迎联系 Orbit Farm。你想了解椰子供应、价格、送货、农场参观，还是业务合作？"
    );
  }

  if (["price", "stock", "delivery", "bulk", "product"].includes(intent)) {
    return buildProductInquiryReply(intent, language, repeatedIntent);
  }

  if (intent === "farm_visit") {
    return buildVisitFlowReply(language, repeatedIntent);
  }

  if (intent === "collaboration") {
    return buildCollaborationFlowReply(language, repeatedIntent);
  }

  if (intent === "complaint") {
    return buildComplaintFlowReply(language, repeatedIntent);
  }

  if (isUnclearConversationInput(input)) {
    return rememberGoalReply(
      "fallback:unclear",
      language,
      "I can help with coconut supply, price, stock, delivery, farm visit, or collaboration. What would you like to check first?",
      "我可以帮你了解椰子供应、价格、现货、送货、农场参观或合作。你想先问哪一方面？"
    );
  }

  return null;
}

function buildAssistantReply(route, language) {
  const template = getRouteTemplate(route);
  const answer = language === "cn" ? (route?.answerCn || template.cn) : (route?.answerEn || template.en);
  const followUp = language === "cn" ? (route?.followUpCn || template.followCn) : (route?.followUpEn || template.followEn);
  return followUp ? `${answer}\n\n${followUp}` : answer;
}

function findChatReply(question) {
  const language = detectLanguage(question);
  const goalFlowReply = buildConversationGoalReply(question, language);
  if (goalFlowReply) return goalFlowReply;
  const route = findBestRoute(question);
  updateAssistantSession(route, question);
  return buildAssistantReply(route, language);
}

function scrollChatToBottom() {
  const log = document.querySelector("[data-chat-log]");
  if (!log) return;
  log.scrollTop = log.scrollHeight;
  const schedule = typeof requestAnimationFrame === "function" ? requestAnimationFrame : (callback) => setTimeout(callback, 0);
  schedule(() => {
    log.scrollTop = log.scrollHeight;
  });
}

function addChatMessage(role, text) {
  const log = document.querySelector("[data-chat-log]");
  if (!log) return;
  log.insertAdjacentHTML("beforeend", renderChatMessage(role, text));
  if (role === "assistant") {
    const summaryText = extractInquirySummaryText(text);
    if (summaryText) updateWhatsAppSummaryHandoff(summaryText, detectLanguage(text));
  }
  scrollChatToBottom();
}

function appendChatMessage(role, text) {
  addChatMessage(role, text);
}

function handleChatSubmit(form) {
  const input = form.elements.question;
  const question = input?.value?.trim() || "";
  if (!question) return;
  addChatMessage("user", question);
  input.value = "";
  addChatMessage("assistant", findChatReply(question));
  input.focus();
}

async function handleSummaryCopy(button) {
  const message = button.closest(".chat-message");
  const status = message?.querySelector("[data-copy-status]");
  const summaryText = decodeURIComponent(button.dataset.copySummary || "");
  const language = detectLanguage(summaryText);
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard API unavailable");
    await navigator.clipboard.writeText(summaryText);
    if (status) status.textContent = language === "cn"
      ? "已复制。你可以通过 WhatsApp 或 email 发给 Orbit Farm。"
      : "Copied. You can send it to Orbit Farm by WhatsApp or email.";
  } catch {
    if (status) status.textContent = language === "cn"
      ? "请手动复制上面的询问内容。"
      : "Please manually copy the summary above.";
  }
  scrollChatToBottom();
}

function updateAssistantLanguage() {
  renderChatWidget();
}

function closeMobileMenu() {
  const button = document.querySelector(".menu-toggle");
  document.body.classList.remove("menu-open");
  button?.setAttribute("aria-expanded", "false");
  button?.setAttribute("aria-label", "Open navigation");
}

function initMobileMenu() {
  const button = document.querySelector(".menu-toggle");
  button?.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("menu-open");
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  document.querySelector(".nav-panel")?.addEventListener("click", (event) => {
    if (event.target.closest(".nav-link")) closeMobileMenu();
  });
  document.addEventListener("click", (event) => {
    if (!document.body.classList.contains("menu-open")) return;
    if (event.target.closest(".navbar")) return;
    closeMobileMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMobileMenu();
  });
}

function initLanguageToggle() {
  document.querySelector("[data-language-toggle]")?.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-lang]");
    if (!button) return;
    await setLanguage(button.dataset.lang);
    closeMobileMenu();
  });
}

function initGalleryFiltering() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    const grid = document.querySelector("[data-gallery-grid]");
    if (!grid) return;
    document.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    grid.querySelectorAll(".gallery-item").forEach((item) => item.classList.toggle("is-hidden", !(filter === "all" || item.dataset.category === filter)));
  });
}

function initGalleryLightbox() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest(".gallery-open");
    if (!button) return;
    const item = currentContent.gallery.items[Number(button.dataset.galleryIndex)];
    const lightbox = document.querySelector("[data-lightbox]");
    if (!item || !lightbox) return;
    lightbox.innerHTML = renderGalleryStoryLightbox(item);
    lightbox.hidden = false;
    document.body.classList.add("modal-open");
    lightbox.querySelector(".story-lightbox")?.focus();
  });
  document.addEventListener("click", (event) => { if (event.target.closest("[data-lightbox-close]")) closeLightbox(); });
  document.querySelector("[data-lightbox]")?.addEventListener("click", (event) => { if (event.target.matches("[data-lightbox]")) closeLightbox(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeLightbox(); });
}

function closeLightbox() {
  const lightbox = document.querySelector("[data-lightbox]");
  if (!lightbox) return;
  lightbox.hidden = true;
  document.body.classList.remove("modal-open");
}

function initInquiryForm() {
  document.addEventListener("submit", (event) => {
    if (!event.target.matches("#inquiryForm")) return;
    event.preventDefault();
    const form = event.target;
    const success = form.querySelector("#formSuccess");
    let valid = true;
    form.querySelectorAll("input, select, textarea").forEach((field) => {
      const value = field.value.trim();
      const emailOk = field.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      const fieldOk = !field.required || (value.length > 0 && emailOk);
      field.closest("label")?.classList.toggle("field-error", !fieldOk);
      if (!fieldOk) valid = false;
    });
    if (!valid) return;
    if (success) success.classList.add("is-visible");
    window.location.href = buildInquiryMailto(form);
  });
  document.addEventListener("input", (event) => { event.target.closest?.("label")?.classList.remove("field-error"); });
}

function buildInquiryMailto(form) {
  const value = (name) => form.elements[name]?.value?.trim() || "";
  const type = form.elements.inquiryType?.selectedOptions?.[0]?.textContent?.trim() || value("inquiryType") || "General Inquiry";
  const body = [
    `Name: ${value("name")}`,
    `Company: ${value("company")}`,
    `Email: ${value("email")}`,
    `Phone / WhatsApp: ${value("phone")}`,
    `Inquiry Type: ${type}`,
    `Quantity / Product Interest: ${value("quantityInterest")}`,
    `Delivery Area / Visit Purpose: ${value("deliveryArea")}`,
    "",
    "Message:",
    value("message"),
    "",
    "Source: Orbit Farm Website",
    "Website URL: https://www.orbitfarmcoconuts.com/"
  ].join("\n");
  return buildEmailLink(`Orbit Farm Website Inquiry - ${type}`, body);
}

function initChatWidget() {
  const widget = document.querySelector(".ask-widget");
  const panel = document.querySelector("[data-chat-panel]");
  const toggle = document.querySelector("[data-chat-toggle]");
  toggle?.addEventListener("click", () => {
    const isOpen = panel.hidden;
    panel.hidden = !isOpen;
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? currentContent.chat.title : currentContent.chat.buttonLabel);
    widget?.classList.toggle("is-open", isOpen);
    if (isOpen) scrollChatToBottom();
  });
  document.querySelector("[data-chat-close]")?.addEventListener("click", () => {
    panel.hidden = true;
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", currentContent.chat.buttonLabel);
    widget?.classList.remove("is-open");
  });
  document.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-chat-form]");
    if (!form) return;
    event.preventDefault();
    handleChatSubmit(form);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
    const input = event.target.closest("[data-chat-form] input[name='question']");
    if (!input) return;
    event.preventDefault();
    handleChatSubmit(input.form);
  });
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-copy-summary]");
    if (!button) return;
    handleSummaryCopy(button);
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { elements.forEach((element) => element.classList.add("is-visible")); return; }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } });
  }, { threshold: 0.12 });
  elements.forEach((element) => observer.observe(element));
}

function initActiveNavigation() {
  navObserver?.disconnect();
  document.querySelectorAll(".nav-link").forEach((link) => link.classList.toggle("active", (currentPage === "home" && link.getAttribute("href") === "index.html") || link.getAttribute("href") === `${currentPage}.html`));
}
