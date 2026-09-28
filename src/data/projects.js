const base = '/images/projects/my-projects';

// Shared asset setup only. All case-study copy is authored individually below.
function project({ folder, images, ...content }) {
  const screenshots = images.map(({ file, alt, width, height }, index) => ({
    src: `${base}/${folder}/${file}`, alt, caption: alt, featured: index === 0, width, height,
  }));
  return { ...content, coverImage: screenshots[0]?.src, thumbnail: screenshots[0]?.src, screenshots };
}

export const projects = [
  project({
    "slug": "better-house",
    "title": "Better House",
    "year": "2026",
    "category": "Websites",
    "featured": true,
    "role": "Frontend Developer",
    "client": "Better House",
    "stack": [],
    "summary": "Real-estate website with development listings and a Sky New Heliopolis project page.",
    "description": [
      "Better House presents residential developments through a projects listing and property detail pages. The gallery includes the homepage and a dedicated Sky New Heliopolis page."
    ],
    "folder": "Better House",
    "images": [
      {
        "file": "betterhouse-eg.com.webp",
        "alt": "Better House homepage",
        "width": 1910,
        "height": 6284
      },
      {
        "file": "betterhouse-eg.com-projects.webp",
        "alt": "Better House projects page",
        "width": 1895,
        "height": 1886
      },
      {
        "file": "betterhouse-eg.com-project-sky-new-heliopolis.webp",
        "alt": "Better House Sky New Heliopolis project page",
        "width": 1910,
        "height": 6526
      }
    ]
  }),
  project({
    "slug": "tameco",
    "title": "Tameco",
    "year": "2026",
    "category": "Websites",
    "featured": true,
    "role": "Frontend Developer",
    "client": "Tameco",
    "stack": [],
    "summary": "Corporate website covering company information, products, solutions, and completed projects.",
    "description": [
      "Tameco brings its company profile, products and solutions, and completed projects into a corporate website. Separate pages cover the business background and its work portfolio."
    ],
    "folder": "Tameco",
    "images": [
      {
        "file": "dev.tamecoegypt.com.webp",
        "alt": "Tameco homepage",
        "width": 1895,
        "height": 8405
      },
      {
        "file": "dev.tamecoegypt.com-about-us.webp",
        "alt": "Tameco about page",
        "width": 1895,
        "height": 6826
      },
      {
        "file": "dev.tamecoegypt.com-products-solutions.webp",
        "alt": "Tameco products and solutions page",
        "width": 1895,
        "height": 4430
      },
      {
        "file": "dev.tamecoegypt.com-projects.webp",
        "alt": "Tameco projects page",
        "width": 1903,
        "height": 3928
      }
    ]
  }),
  project({
    "slug": "vidala-resort",
    "title": "Vidala Resort",
    "year": "2026",
    "category": "Landing Pages",
    "featured": true,
    "role": "Frontend Developer",
    "client": "Vidala Resort",
    "stack": [],
    "summary": "Resort landing page with destination photography and visitor information.",
    "description": [
      "The Vidala Resort landing page combines resort photography with destination information. Its gallery contains one full-page capture of the presentation."
    ],
    "folder": "Vidala Resort Landing Page",
    "images": [
      {
        "file": "vidala-resort.com.webp",
        "alt": "Vidala Resort landing page",
        "width": 1910,
        "height": 11227
      }
    ]
  }),
  project({
    "slug": "sync7",
    "title": "Sync7",
    "year": "2026",
    "category": "Landing Pages",
    "featured": true,
    "role": "Frontend Developer",
    "client": "Sync7",
    "stack": [],
    "summary": "Hospitality automation presentation page with feature previews, plan information, and an enquiry section.",
    "description": [
      "Sync7 introduces a hospitality automation product through a landing page. The captured layout includes feature cards, interface previews, a comparison table, pricing plans, and enquiry content."
    ],
    "folder": "Sync7 Landing Page",
    "images": [
      {
        "file": "sync7.webp",
        "alt": "Sync7 landing page",
        "width": 1895,
        "height": 9412
      }
    ]
  }),
  project({
    "slug": "netre",
    "title": "Netre",
    "year": "2026",
    "category": "Landing Pages",
    "role": "Frontend Developer",
    "client": "Netre",
    "stack": [],
    "summary": "Reinsurance company landing page with services, sector information, and consultation content.",
    "description": [
      "Netre presents reinsurance services alongside industry and regional information. The landing-page capture also includes a consultation section and company contact details."
    ],
    "folder": "Netre Landing Page",
    "images": [
      {
        "file": "dev.net-re.com.webp",
        "alt": "Netre landing page",
        "width": 1895,
        "height": 7359
      }
    ]
  }),
  project({
    "slug": "st-mary-church-zamalek",
    "title": "St. Mary Church Zamalek",
    "year": "2026",
    "category": "Landing Pages",
    "role": "Frontend Developer",
    "client": "St. Mary Church Zamalek",
    "stack": [],
    "summary": "Church landing page presenting St. Mary Church Zamalek and visitor-facing content.",
    "description": [
      "St. Mary Church Zamalek's landing-page capture combines church information with imagery and community content."
    ],
    "folder": "St. Mary Church Zamalek Landing Page",
    "images": [
      {
        "file": "localhost.webp",
        "alt": "St. Mary Church Zamalek landing page",
        "width": 1910,
        "height": 10359
      }
    ]
  }),
  project({
    "slug": "st-anthony-schools",
    "title": "St. Anthony Schools",
    "year": "2025",
    "category": "WordPress",
    "role": "WordPress Developer",
    "client": "St. Anthony Schools",
    "stack": [
      "WordPress"
    ],
    "summary": "WordPress school website with curriculum, admissions, and application information.",
    "description": [
      "St. Anthony Schools separates curriculum and admissions information into dedicated pages. The project gallery also includes school background, application guidance, and contact content."
    ],
    "liveUrl": "https://stanthonyschools.com/",
    "folder": "StAnthonySchools/compressed",
    "images": [
      {
        "file": "screencapture-stanthonyschools-2025-08-12-22_43_43.webp",
        "alt": "St. Anthony Schools homepage",
        "width": 1920,
        "height": 5801
      },
      {
        "file": "screencapture-stanthonyschools-admissions-2025-08-12-22_45_48.webp",
        "alt": "St. Anthony Schools admissions page",
        "width": 1920,
        "height": 3865
      },
      {
        "file": "screencapture-stanthonyschools-curriculum-2025-08-12-22_45_10.webp",
        "alt": "St. Anthony Schools curriculum page",
        "width": 1920,
        "height": 4014
      },
      {
        "file": "screencapture-stanthonyschools-about-us-2025-08-12-22_44_39.webp",
        "alt": "St. Anthony Schools screenshot",
        "width": 1920,
        "height": 5279
      },
      {
        "file": "screencapture-stanthonyschools-contact-us-2025-08-12-22_47_24.webp",
        "alt": "St. Anthony Schools screenshot",
        "width": 1920,
        "height": 2784
      },
      {
        "file": "screencapture-stanthonyschools-how-to-apply-2025-08-12-22_46_14.webp",
        "alt": "St. Anthony Schools screenshot",
        "width": 1920,
        "height": 1838
      }
    ]
  }),
  project({
    "slug": "followvita",
    "title": "FollowVita",
    "year": "2025",
    "category": "Frontend",
    "featured": true,
    "role": "Frontend Developer",
    "client": "FollowVita",
    "stack": [],
    "summary": "Healthcare dashboard interface with overview cards, administration navigation, and an activity log.",
    "description": [
      "FollowVita’s dashboard screens show patient, pharmacy, pharmacist, and medicine sections. The overview contains summary cards, action shortcuts, and an activity log; other captures show listings and detail views."
    ],
    "folder": "FollowVita",
    "images": [
      {
        "file": "follow-vita-dashboard-screen-1.webp",
        "alt": "FollowVita dashboard overview",
        "width": 1440,
        "height": 1024
      },
      {
        "file": "follow-vita-dashboard-screen-2.webp",
        "alt": "FollowVita dashboard screen",
        "width": 1440,
        "height": 1260
      },
      {
        "file": "follow-vita-dashboard-screen-3.webp",
        "alt": "FollowVita dashboard detail view",
        "width": 1440,
        "height": 1134
      },
      {
        "file": "follow-vita-dashboard-screen-4.webp",
        "alt": "FollowVita screenshot",
        "width": 1440,
        "height": 1024
      },
      {
        "file": "follow-vita-dashboard-screen-5.webp",
        "alt": "FollowVita screenshot",
        "width": 1440,
        "height": 1178
      },
      {
        "file": "follow-vita-dashboard-screen-6.webp",
        "alt": "FollowVita screenshot",
        "width": 1440,
        "height": 1168
      },
      {
        "file": "follow-vita-dashboard-screen-7.webp",
        "alt": "FollowVita screenshot",
        "width": 1440,
        "height": 1024
      },
      {
        "file": "follow-vita-dashboard-screen-8.webp",
        "alt": "FollowVita screenshot",
        "width": 1440,
        "height": 1024
      }
    ]
  }),
  project({
    "slug": "bzqanun",
    "title": "BZQanun",
    "year": "2025",
    "category": "E-commerce",
    "featured": true,
    "role": "WordPress / WooCommerce Developer",
    "client": "BZQanun",
    "stack": [
      "WordPress",
      "WooCommerce"
    ],
    "summary": "WordPress and WooCommerce instrument store with qanun products and customization information.",
    "description": [
      "BZQanun pairs a qanun instrument catalogue with customization and service information. Its captured pages include the shop, an instrument detail, a tuner screen, and a service request page."
    ],
    "liveUrl": "https://bzqanun.com/",
    "folder": "BZQanun/compressed",
    "images": [
      {
        "file": "screencapture-bzqanun-2025-08-12-23_34_06.webp",
        "alt": "BZQanun homepage",
        "width": 1920,
        "height": 3809
      },
      {
        "file": "screencapture-bzqanun-shop-2025-08-12-23_35_39.webp",
        "alt": "BZQanun shop page",
        "width": 1920,
        "height": 4747
      },
      {
        "file": "screencapture-bzqanun-customize-2025-08-12-23_36_56.webp",
        "alt": "BZQanun customization page",
        "width": 1920,
        "height": 3059
      },
      {
        "file": "screencapture-bzqanun-contact-us-2025-08-12-23_38_14.webp",
        "alt": "BZQanun screenshot",
        "width": 1920,
        "height": 2081
      },
      {
        "file": "screencapture-bzqanun-product-3-octave-royal-white-2025-08-12-23_36_16.webp",
        "alt": "BZQanun screenshot",
        "width": 1920,
        "height": 1578
      },
      {
        "file": "screencapture-bzqanun-qanun-tuner-2025-08-12-23_37_45.webp",
        "alt": "BZQanun screenshot",
        "width": 1920,
        "height": 1859
      },
      {
        "file": "screencapture-bzqanun-request-service-2025-08-12-23_36_35.webp",
        "alt": "BZQanun screenshot",
        "width": 1920,
        "height": 1555
      },
      {
        "file": "screencapture-bzqanun-service-tag-2025-08-12-23_37_21.webp",
        "alt": "BZQanun screenshot",
        "width": 1920,
        "height": 1101
      }
    ]
  }),
  project({
    "slug": "petit-bebe",
    "title": "Petit Bebe",
    "year": "2025",
    "category": "E-commerce",
    "featured": true,
    "role": "WordPress / WooCommerce Developer",
    "client": "Petit Bebe",
    "stack": [
      "WordPress",
      "WooCommerce"
    ],
    "summary": "WooCommerce retail website with product browsing, product details, and store information.",
    "description": [
      "Petit Bebe’s retail website includes a shop and individual product pages. The gallery documents a car-seat product detail and a separate store locator page."
    ],
    "liveUrl": "https://petitbebe.store/",
    "folder": "PetitBebe/compressed",
    "images": [
      {
        "file": "screencapture-petitbebe-store-2025-08-12-22_53_01.webp",
        "alt": "Petit Bebe store homepage",
        "width": 1920,
        "height": 4138
      },
      {
        "file": "screencapture-petitbebe-store-shop-2025-08-12-22_53_55.webp",
        "alt": "Petit Bebe shop page",
        "width": 1920,
        "height": 3173
      },
      {
        "file": "screencapture-petitbebe-store-product-car-seat-z1-2025-08-12-22_55_17.webp",
        "alt": "Petit Bebe product detail page",
        "width": 1920,
        "height": 5470
      },
      {
        "file": "screencapture-petitbebe-store-store-locator-2025-08-12-22_54_26.webp",
        "alt": "Petit Bebe screenshot",
        "width": 1920,
        "height": 1491
      }
    ]
  }),
  project({
    "slug": "metropolitan-school",
    "title": "Metropolitan School",
    "category": "WordPress",
    "role": "WordPress Developer",
    "client": "Metropolitan School",
    "stack": [
      "WordPress"
    ],
    "summary": "WordPress school website with admissions, programmes, and school-day information.",
    "description": [
      "Metropolitan School presents admissions and school-life information across several pages. The gallery covers early childhood, preschool, the school day, staff, and character pillars."
    ],
    "liveUrl": "https://metropolitanschool.edu.eg/",
    "folder": "MetropolitanSchool/compressed",
    "images": [
      {
        "file": "screencapture-metropolitanschool-edu-eg-2025-08-12-23_16_17.webp",
        "alt": "Metropolitan School homepage",
        "width": 1920,
        "height": 6838
      },
      {
        "file": "screencapture-metropolitanschool-edu-eg-admissions-2025-08-12-23_19_15.webp",
        "alt": "Metropolitan School admissions page",
        "width": 1920,
        "height": 6742
      },
      {
        "file": "screencapture-metropolitanschool-edu-eg-our-school-school-day-2025-08-12-23_20_00.webp",
        "alt": "Metropolitan School school day page",
        "width": 1920,
        "height": 2004
      },
      {
        "file": "screencapture-metropolitanschool-edu-eg-early-childhood-2025-08-12-23_20_29.webp",
        "alt": "Metropolitan School screenshot",
        "width": 1920,
        "height": 3509
      },
      {
        "file": "screencapture-metropolitanschool-edu-eg-metropolitan-pre-school-2025-08-12-23_21_07.webp",
        "alt": "Metropolitan School screenshot",
        "width": 1920,
        "height": 5770
      },
      {
        "file": "screencapture-metropolitanschool-edu-eg-our-school-2025-08-12-23_17_43.webp",
        "alt": "Metropolitan School screenshot",
        "width": 1920,
        "height": 4668
      },
      {
        "file": "screencapture-metropolitanschool-edu-eg-our-school-meet-the-team-2025-08-12-23_18_44.webp",
        "alt": "Metropolitan School screenshot",
        "width": 1920,
        "height": 3112
      },
      {
        "file": "screencapture-metropolitanschool-edu-eg-our-school-met-character-pillars-2025-08-12-23_18_18.webp",
        "alt": "Metropolitan School screenshot",
        "width": 1920,
        "height": 3158
      }
    ]
  }),
  project({
    "slug": "geos-egypt",
    "title": "GEOS Egypt",
    "category": "WordPress",
    "role": "WordPress Developer",
    "client": "GEOS Egypt",
    "stack": [
      "WordPress"
    ],
    "summary": "WordPress corporate website with services, products, and a project portfolio.",
    "description": [
      "GEOS Egypt groups its service offering, product information, and project portfolio into separate website sections. Company background and contact pages are also included in the gallery."
    ],
    "liveUrl": "https://geosegypt.com/",
    "folder": "Geos/compressed",
    "images": [
      {
        "file": "screencapture-geosegypt-2025-08-12-22_58_31.webp",
        "alt": "GEOS Egypt homepage",
        "width": 1920,
        "height": 6798
      },
      {
        "file": "screencapture-geosegypt-services-2025-08-12-23_01_05.webp",
        "alt": "GEOS Egypt services page",
        "width": 1920,
        "height": 4707
      },
      {
        "file": "screencapture-geosegypt-projects-2025-08-12-23_01_37.webp",
        "alt": "GEOS Egypt projects page",
        "width": 1920,
        "height": 5204
      },
      {
        "file": "screencapture-geosegypt-about-us-2025-08-12-23_00_30.webp",
        "alt": "GEOS Egypt screenshot",
        "width": 1920,
        "height": 6138
      },
      {
        "file": "screencapture-geosegypt-contact-us-2025-08-12-23_03_29.webp",
        "alt": "GEOS Egypt screenshot",
        "width": 1920,
        "height": 4187
      },
      {
        "file": "screencapture-geosegypt-products-2025-08-12-23_02_58.webp",
        "alt": "GEOS Egypt screenshot",
        "width": 1920,
        "height": 1563
      }
    ]
  }),
  project({
    "slug": "onca-solutions",
    "title": "ONCA Solutions",
    "category": "WordPress",
    "role": "WordPress Developer",
    "client": "ONCA Solutions",
    "stack": [
      "WordPress"
    ],
    "summary": "WordPress technology services website with hosting information and a contact page.",
    "description": [
      "ONCA Solutions presents technology services through its company homepage and a dedicated IT hosting page. A separate contact-page capture accompanies the service presentation."
    ],
    "liveUrl": "https://onca.solutions/",
    "folder": "Onca/compressed",
    "images": [
      {
        "file": "screencapture-onca-solutions-2025-08-12-23_05_10.webp",
        "alt": "ONCA Solutions homepage",
        "width": 1920,
        "height": 4973
      },
      {
        "file": "screencapture-onca-solutions-it-services-hosting-2025-08-12-23_06_32.webp",
        "alt": "ONCA Solutions hosting services page",
        "width": 1920,
        "height": 2245
      },
      {
        "file": "screencapture-onca-solutions-contact-us-2025-08-12-23_07_00.webp",
        "alt": "ONCA Solutions contact page",
        "width": 1920,
        "height": 1832
      }
    ]
  }),
  project({
    "slug": "congtent",
    "title": "Congtent",
    "category": "WordPress",
    "role": "WordPress Developer",
    "client": "Congtent",
    "stack": [
      "WordPress"
    ],
    "summary": "WordPress agency website with services, portfolio work, and blog content.",
    "description": [
      "Congtent’s agency website combines a service presentation with a portfolio of work. Its gallery includes a separate blog page alongside the homepage, services, and portfolio captures."
    ],
    "liveUrl": "https://congtent.com/",
    "folder": "Congtent/compressed",
    "images": [
      {
        "file": "screencapture-congtent-2025-08-12-22_49_32.webp",
        "alt": "Congtent homepage",
        "width": 1920,
        "height": 4177
      },
      {
        "file": "screencapture-congtent-portfolio-2025-08-12-22_50_36.webp",
        "alt": "Congtent portfolio page",
        "width": 1920,
        "height": 4227
      },
      {
        "file": "screencapture-congtent-services-2025-08-12-22_51_09.webp",
        "alt": "Congtent services page",
        "width": 1920,
        "height": 5154
      },
      {
        "file": "screencapture-congtent-blog-2025-08-12-22_51_49.webp",
        "alt": "Congtent screenshot",
        "width": 1920,
        "height": 5045
      }
    ]
  }),
  project({
    "slug": "esbc",
    "title": "ESBC",
    "category": "WordPress",
    "role": "WordPress Developer",
    "client": "ESBC",
    "stack": [
      "WordPress"
    ],
    "summary": "WordPress employment website with job listings, CV listings, and employer information.",
    "description": [
      "ESBC’s captured pages show an employment website with job-seeker and employer content. The screens include job and CV listings, a job detail, an employer spotlight, and account-related forms."
    ],
    "folder": "ESBC",
    "images": [
      {
        "file": "esbc-screen-1-scaled.webp",
        "alt": "ESBC homepage",
        "width": 900,
        "height": 2560
      },
      {
        "file": "esbc-screen-2-scaled.webp",
        "alt": "ESBC interior page",
        "width": 1018,
        "height": 2560
      },
      {
        "file": "esbc-screen-4-scaled.webp",
        "alt": "ESBC service page",
        "width": 1411,
        "height": 2560
      },
      {
        "file": "esbc-screen-3.webp",
        "alt": "ESBC screenshot",
        "width": 1440,
        "height": 1007
      },
      {
        "file": "esbc-screen-3%20(1).webp",
        "alt": "ESBC screenshot",
        "width": 1440,
        "height": 1007
      },
      {
        "file": "esbc-screen-5.webp",
        "alt": "ESBC screenshot",
        "width": 1440,
        "height": 2464
      },
      {
        "file": "esbc-screen-6.webp",
        "alt": "ESBC screenshot",
        "width": 1440,
        "height": 1638
      },
      {
        "file": "esbc-screen-7-1-scaled.webp",
        "alt": "ESBC screenshot",
        "width": 1056,
        "height": 2560
      },
      {
        "file": "esbc-screen-8-scaled.webp",
        "alt": "ESBC screenshot",
        "width": 1141,
        "height": 2560
      },
      {
        "file": "esbc-screen-9.webp",
        "alt": "ESBC screenshot",
        "width": 1440,
        "height": 1024
      }
    ]
  }),
  project({
    "slug": "elwan",
    "title": "Elwan",
    "category": "E-commerce",
    "role": "WordPress / WooCommerce Developer",
    "client": "Elwan",
    "stack": [
      "WordPress",
      "WooCommerce"
    ],
    "summary": "WordPress and WooCommerce store with Arabic shop, account, wallet, and checkout screens.",
    "description": [
      "Elwan’s gallery documents an Arabic storefront and shopping-related pages. Shop and checkout captures sit alongside customer account and wallet screens, with a right-to-left presentation."
    ],
    "liveUrl": "https://elwan.eg/",
    "folder": "Elwan/compressed",
    "images": [
      {
        "file": "screencapture-elwan-eg-2025-08-28-18_28_21.webp",
        "alt": "Elwan store homepage",
        "width": 1891,
        "height": 11846
      },
      {
        "file": "screencapture-elwan-eg-shop-2025-08-28-18_31_04.webp",
        "alt": "Elwan shop page",
        "width": 1914,
        "height": 3103
      },
      {
        "file": "screencapture-elwan-eg-checkout-2025-08-28-18_35_02.webp",
        "alt": "Elwan checkout page",
        "width": 1920,
        "height": 1689
      },
      {
        "file": "screencapture-elwan-eg-2025-08-28-18_30_22.webp",
        "alt": "Elwan screenshot",
        "width": 1916,
        "height": 2953
      },
      {
        "file": "screencapture-elwan-eg-my-account-2025-08-28-18_31_43.webp",
        "alt": "Elwan screenshot",
        "width": 1906,
        "height": 1417
      },
      {
        "file": "screencapture-elwan-eg-my-account-wps-wallet-2025-08-28-18_33_31.webp",
        "alt": "Elwan screenshot",
        "width": 1915,
        "height": 1295
      },
      {
        "file": "Screenshot%202025-08-28%20182933.webp",
        "alt": "Elwan screenshot",
        "width": 1905,
        "height": 915
      }
    ]
  }),
  project({
    "slug": "dm-developments",
    "title": "DM Developments",
    "category": "WordPress",
    "role": "WordPress Developer",
    "client": "DM Developments",
    "stack": [
      "WordPress"
    ],
    "summary": "WordPress real-estate presentation with The Groove project imagery and information.",
    "description": [
      "The DM Developments gallery presents The Groove through property imagery and project information. The five captures document the development’s website presentation."
    ],
    "folder": "DMDevelopments",
    "images": [
      {
        "file": "the-groove-screen-1-scaled.webp",
        "alt": "DM Developments The Groove homepage",
        "width": 596,
        "height": 2560
      },
      {
        "file": "the-groove-screen-2-scaled.webp",
        "alt": "DM Developments project page",
        "width": 1339,
        "height": 2560
      },
      {
        "file": "the-groove-screen-3.webp",
        "alt": "DM Developments project detail",
        "width": 544,
        "height": 524
      },
      {
        "file": "the-groove-screen-4.webp",
        "alt": "DM Developments screenshot",
        "width": 1920,
        "height": 919
      },
      {
        "file": "the-groove-screen-5.webp",
        "alt": "DM Developments screenshot",
        "width": 1920,
        "height": 919
      }
    ]
  }),
  project({
    "slug": "iesco",
    "title": "IESCO",
    "category": "WordPress",
    "role": "WordPress Developer",
    "client": "IESCO",
    "stack": [
      "WordPress"
    ],
    "summary": "WordPress industrial website with products, services, and course information.",
    "description": [
      "IESCO combines industrial product information with service and training content. The captured pages include a product category, courses, company background, and contact information."
    ],
    "liveUrl": "https://iesco-eg.com/",
    "folder": "IESCO/compressed",
    "images": [
      {
        "file": "screencapture-iesco-eg-2025-08-12-23_08_55.webp",
        "alt": "IESCO homepage",
        "width": 1908,
        "height": 2612
      },
      {
        "file": "screencapture-iesco-eg-services-2025-08-12-23_11_25.webp",
        "alt": "IESCO services page",
        "width": 1920,
        "height": 8160
      },
      {
        "file": "screencapture-iesco-eg-courses-2025-08-12-23_12_30.webp",
        "alt": "IESCO courses page",
        "width": 1920,
        "height": 1179
      },
      {
        "file": "screencapture-iesco-eg-about-us-2025-08-12-23_12_47.webp",
        "alt": "IESCO screenshot",
        "width": 1895,
        "height": 2348
      },
      {
        "file": "screencapture-iesco-eg-contact-us-2025-08-12-23_13_17.webp",
        "alt": "IESCO screenshot",
        "width": 1917,
        "height": 1451
      },
      {
        "file": "screencapture-iesco-eg-product-category-ntn-2025-08-12-23_10_17.webp",
        "alt": "IESCO screenshot",
        "width": 1914,
        "height": 1827
      }
    ]
  }),
  project({
    "slug": "kinetics-group",
    "title": "Kinetics Group",
    "category": "WordPress",
    "role": "WordPress Developer",
    "client": "Kinetics Group",
    "stack": [
      "WordPress"
    ],
    "summary": "WordPress group website with service pages, a projects archive, and individual project presentations.",
    "description": [
      "Kinetics Group presents its services alongside a collection of projects. The gallery includes the projects archive, company contact page, and a Hilti project presentation."
    ],
    "liveUrl": "https://kineticsgroup.co/",
    "folder": "KineticsGroup",
    "images": [
      {
        "file": "screencapture-kineticsgroup-co-2025-08-12-23_29_47.png",
        "alt": "Kinetics Group homepage",
        "width": 1920,
        "height": 6930
      },
      {
        "file": "screencapture-kineticsgroup-co-our-services-2025-08-12-23_32_17.png",
        "alt": "Kinetics Group services page",
        "width": 1920,
        "height": 4518
      },
      {
        "file": "screencapture-kineticsgroup-co-project-hilti-2025-08-12-23_31_33.png",
        "alt": "Kinetics Group Hilti project page",
        "width": 1920,
        "height": 12560
      },
      {
        "file": "screencapture-kineticsgroup-co-contact-us-2025-08-12-23_33_06.png",
        "alt": "Kinetics Group screenshot",
        "width": 1920,
        "height": 3055
      },
      {
        "file": "screencapture-kineticsgroup-co-projects-2025-08-12-23_30_46.png",
        "alt": "Kinetics Group screenshot",
        "width": 1920,
        "height": 9541
      }
    ]
  }),
  project({
    "slug": "hilti",
    "title": "Hilti Project",
    "category": "E-commerce",
    "role": "WordPress Developer",
    "client": "Kinetics Group",
    "stack": [
      "WordPress"
    ],
    "summary": "Hilti-branded WordPress project with product catalogue and shopping interface screens.",
    "description": [
      "The Hilti project gallery shows a branded product catalogue and shopping interfaces. Captures include product details, comparison, cart, delivery information, and checkout confirmation with an order summary."
    ],
    "folder": "Hilti",
    "images": [
      {
        "file": "0073a539f1440bcf523551213766a60bffae304b.png",
        "alt": "Hilti project screen",
        "width": 720,
        "height": 618
      },
      {
        "file": "155c9fe6619f701ceb4c196f7255b91d6f8f3794.png",
        "alt": "Hilti project detail screen",
        "width": 720,
        "height": 1222
      },
      {
        "file": "ef21205fa8de888aa4f4066768a190e6f13fb129.png",
        "alt": "Hilti project gallery screen",
        "width": 720,
        "height": 1222
      },
      {
        "file": "29fb1c772dfcc47fefba04b85947890aa73df01f-1.png",
        "alt": "Hilti Project screenshot",
        "width": 720,
        "height": 660
      },
      {
        "file": "3a65580716e4c8ebcf3d6aa9fe9b014109fce125.png",
        "alt": "Hilti Project screenshot",
        "width": 720,
        "height": 406
      },
      {
        "file": "46cd9f3286d0dced5c0924e5890d12257625bab2.png",
        "alt": "Hilti Project screenshot",
        "width": 720,
        "height": 2262
      },
      {
        "file": "6934b4a85228ace9d952b4259a1dd0239a020e40.png",
        "alt": "Hilti Project screenshot",
        "width": 720,
        "height": 1043
      },
      {
        "file": "6e08840b0cbf5bdd447e249a25137c7bdb2dd07b.png",
        "alt": "Hilti Project screenshot",
        "width": 720,
        "height": 718
      },
      {
        "file": "84715f97a9829c20a2646ccb5e6bc52bf671a993.png",
        "alt": "Hilti Project screenshot",
        "width": 720,
        "height": 1371
      },
      {
        "file": "ac9b4cb432aeff6e3f844819cc7bbf1b56030640.png",
        "alt": "Hilti Project screenshot",
        "width": 720,
        "height": 626
      },
      {
        "file": "ede162ec5448ecac8b00b3d42a070a108dd57f13.png",
        "alt": "Hilti Project screenshot",
        "width": 720,
        "height": 406
      }
    ]
  }),
  project({
    "slug": "liftech",
    "title": "Liftech Show",
    "category": "WordPress",
    "role": "WordPress Developer",
    "client": "Liftech Show",
    "stack": [
      "WordPress"
    ],
    "summary": "WordPress exhibition website with event, visitor, sponsor, and contact information.",
    "description": [
      "Liftech Show presents exhibition details and practical visit information. Its homepage capture includes sponsor content, while separate pages cover the event background, visiting, and contact details."
    ],
    "folder": "Liftech",
    "images": [
      {
        "file": "screencapture-liftechshow-2025-08-12-23_22_39.png",
        "alt": "Liftech Show homepage",
        "width": 1920,
        "height": 6113
      },
      {
        "file": "screencapture-liftechshow-about-2025-08-12-23_27_02.png",
        "alt": "Liftech Show screenshot",
        "width": 1920,
        "height": 5128
      },
      {
        "file": "screencapture-liftechshow-visit-2025-08-12-23_27_59.png",
        "alt": "Liftech Show visit page",
        "width": 1920,
        "height": 5354
      },
      {
        "file": "screencapture-liftechshow-contacts-2025-08-12-23_28_37.png",
        "alt": "Liftech Show screenshot",
        "width": 1920,
        "height": 1887
      }
    ]
  }),
];

export const projectCategories = ['All', 'WordPress', 'E-commerce', 'Frontend', 'Landing Pages', 'Websites'];

export function getProjectBySlug(slug) {
  return projects.find(project => project.slug === slug);
}

export function getProjectNeighbors(slug) {
  const index = projects.findIndex(project => project.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return { previous: projects[(index - 1 + projects.length) % projects.length], next: projects[(index + 1) % projects.length] };
}
