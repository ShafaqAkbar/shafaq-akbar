export const HERO_PORTRAIT_URL =
  '/src/assets/images/shafaq_studio_hijab_only_1794846354722.jpg';

export const ABOUT_DECOR_IMAGES = {
  moon: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png',
  object3d:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png',
  lego: 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png',
  group3d:
    'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png',
};

export interface SocialMediaSample {
  src: string;
  alt: string;
}

export const SOCIAL_MEDIA_SAMPLES: SocialMediaSample[] = [
  {
    src: '/src/assets/images/hero_social_lumiere_serum_1795335250437.jpg',
    alt: 'Lumière Atelier botanical amber serum luxury Instagram post',
  },
  {
    src: '/src/assets/images/hero_work_meta_ad_kova_1795341104903.jpg',
    alt: 'Kova Athletics high-converting Meta Ads creative post',
  },
  {
    src: '/src/assets/images/hero_social_velour_matcha_1795335253939.jpg',
    alt: 'Velour Matcha ceremonial cold brew social media campaign visual',
  },
  {
    src: '/src/assets/images/hero_work_mobile_ui_kora_1795341107996.jpg',
    alt: 'Kora Travel iOS mobile application UI/UX showcase',
  },
  {
    src: '/src/assets/images/hero_social_maison_solis_1795335253582.jpg',
    alt: 'Maison Solis Resort 2026 editorial fashion Instagram campaign',
  },
  {
    src: '/src/assets/images/hero_work_copy_nomad_carry_1795341106592.jpg',
    alt: 'Nomad Carry brand messaging & copywriting campaign visual',
  },
  {
    src: '/src/assets/images/hero_social_noir_audio_1795335253260.jpg',
    alt: 'Noir Audio Pure Silence matte wireless headphones campaign post',
  },
  {
    src: '/src/assets/images/hero_work_web_forma_studio_1795341107511.jpg',
    alt: 'Forma Studio architectural landing page web & CRO design',
  },
  {
    src: '/src/assets/images/hero_social_kinetix_shoe_1795335254343.jpg',
    alt: 'Kinetix Lab Stride 02 running sneaker editorial social post',
  },
  {
    src: '/src/assets/images/hero_social_sora_candle_1795335252704.jpg',
    alt: 'Sora Studio Cedar & Fig minimalist ceramic candle social campaign',
  },
];

export type ServiceCategory =
  | 'Digital & Social Media Marketing Strategy'
  | 'Content Strategy & SEO'
  | 'Copywriting & Brand Messaging'
  | 'Meta Ads & Creative Ads'
  | 'B2B Content Marketing & Lead Generation'
  | 'WordPress Development & Content Writing'
  | 'UI/UX Design & App Optimization';

export interface ServiceItem {
  number: string;
  name: ServiceCategory;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'Digital & Social Media Marketing Strategy',
    description:
      'Turn quiet feeds into revenue engines. I build data-backed content calendars, viral hook systems, and multi-channel roadmaps that keep your brand top-of-mind and drive qualified buyers.',
  },
  {
    number: '02',
    name: 'Content Strategy & SEO',
    description:
      'Own high-intent search queries instead of chasing algorithms. Evergreen topic clusters and search-intent content frameworks engineered to compound Page-1 organic Google traffic.',
  },
  {
    number: '03',
    name: 'Copywriting & Brand Messaging',
    description:
      'Words that clarify value and close sales without sounding pushy. From positioning and brand voice playbooks to high-converting website copy and packaging storytelling.',
  },
  {
    number: '04',
    name: 'Meta Ads & Creative Ads',
    description:
      'Scroll-stopping Meta ad creatives backed by tested hooks and retargeting funnels. Built to lower acquisition CPA, boost click-through rates, and scale profitable ROAS on Facebook & Instagram.',
  },
  {
    number: '05',
    name: 'B2B Content Marketing & Lead Generation',
    description:
      'Build category authority where decision-makers actually buy. Executive LinkedIn engines, gated case studies, and ABM funnels that turn cold B2B prospects into booked pipeline.',
  },
  {
    number: '06',
    name: 'WordPress Development & Content Writing',
    description:
      'Speed-optimized WordPress websites paired with search-winning copy from day one. Clean architecture, effortless publishing, and technical SEO built to rank #1 on Google.',
  },
  {
    number: '07',
    name: 'UI/UX Design & App Optimization',
    description:
      'High-converting landing pages and intuitive iOS/Android mobile apps. Clean Figma design systems, frictionless onboarding, and CRO flows built to lift conversion rates.',
  },
];

export interface BrandCollection {
  brandName: string;
  coverImage: string;
  images: string[];
  isWidescreen?: boolean;
  badgeLabel?: string;
  caption?: string;
}

export interface ProjectItem {
  number: string;
  name: string;
  category: ServiceCategory;
  summary: string;
  deliverables: string[];
  col1Images: [string, string];
  col2Image: string;
  galleryImages?: string[];
  brandCollections?: BrandCollection[];
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'Social Media Posts Design',
    category: 'Digital & Social Media Marketing Strategy',
    summary:
      'Scroll-stopping social media post suites and multi-slide Instagram campaigns engineered to build brand authority, lift saves & shares, and convert followers into customers.',
    deliverables: ['3-Post Brand Feed Suites', 'Editorial & Studio Art Direction', 'Paid & Organic Launch Visuals'],
    col1Images: [
      '/src/assets/images/sm_suite_aurelia_skincare_1795335276512.jpg',
      '/src/assets/images/sm_suite_pulse_fintech_1795335283137.jpg',
    ],
    col2Image: '/src/assets/images/sm_suite_verve_athletics_1795335282276.jpg',
    brandCollections: [
      {
        brandName: 'Aurelia Skincare',
        coverImage: '/src/assets/images/sm_suite_aurelia_skincare_1795335276512.jpg',
        images: [
          '/src/assets/images/sm_suite_aurelia_skincare_1795335276512.jpg',
        ],
        isWidescreen: true,
        badgeLabel: '3-Post Suite →',
        caption: 'Botanical skincare grid architecture & serum launch visuals driving +210% organic reach.',
      },
      {
        brandName: 'Pulse Fintech',
        coverImage: '/src/assets/images/sm_suite_pulse_fintech_1795335283137.jpg',
        images: [
          '/src/assets/images/sm_suite_pulse_fintech_1795335283137.jpg',
        ],
        isWidescreen: true,
        badgeLabel: '3-Post Suite →',
        caption: 'High-contrast dark-mode fintech carousel suite built for card signups & viral shares.',
      },
      {
        brandName: 'Kura Matcha & Bakery',
        coverImage: '/src/assets/images/sm_suite_kura_bakery_1795335282242.jpg',
        images: [
          '/src/assets/images/sm_suite_kura_bakery_1795335282242.jpg',
        ],
        isWidescreen: true,
        badgeLabel: '3-Post Suite →',
        caption: 'Appetite-led editorial feed & weekend drop posts boosting local foot traffic & saves.',
      },
      {
        brandName: 'Verve Athletics',
        coverImage: '/src/assets/images/sm_suite_verve_athletics_1795335282276.jpg',
        images: [
          '/src/assets/images/sm_suite_verve_athletics_1795335282276.jpg',
        ],
        isWidescreen: true,
        badgeLabel: '3-Post Suite →',
        caption: 'Kinetic sportswear campaign graphics engineered for product drops & athlete retention.',
      },
      {
        brandName: 'Solis Eyewear',
        coverImage: '/src/assets/images/sm_suite_solis_eyewear_1795335283262.jpg',
        images: [
          '/src/assets/images/sm_suite_solis_eyewear_1795335283262.jpg',
        ],
        isWidescreen: true,
        badgeLabel: '3-Post Suite →',
        caption: 'Luxury eyewear visual storytelling pairing sunlit editorial portraits with macro detail.',
      },
      {
        brandName: 'Orbis Coffee Roasters',
        coverImage: '/src/assets/images/sm_suite_orbis_coffee_1795335283290.jpg',
        images: [
          '/src/assets/images/sm_suite_orbis_coffee_1795335283290.jpg',
        ],
        isWidescreen: true,
        badgeLabel: '3-Post Suite →',
        caption: 'Bold single-origin packaging & espresso story suite built for specialty coffee buyers.',
      },
    ],
  },
  {
    number: '02',
    name: 'Content Strategy & SEO',
    category: 'Content Strategy & SEO',
    summary:
      'Full-funnel SEO topic clusters, 90-day editorial roadmaps, local search funnels, and bottom-of-funnel keyword systems engineered to compound Page-1 organic traffic.',
    deliverables: ['Pillar & Topic Clusters', '90-Day SEO Roadmaps', 'BOFU & Local Search Funnels'],
    col1Images: [
      '/src/assets/images/seo_sidrat_topic_cluster_1795342063958.jpg',
      '/src/assets/images/seo_roleaf_editorial_roadmap_1795342063237.jpg',
    ],
    col2Image: '/src/assets/images/seo_meridian_bofu_keywords_1795342062898.jpg',
    brandCollections: [
      {
        brandName: 'Sidrat Al Barka',
        coverImage: '/src/assets/images/seo_sidrat_topic_cluster_1795342063958.jpg',
        images: [
          '/src/assets/images/seo_sidrat_topic_cluster_1795342063958.jpg',
        ],
        isWidescreen: true,
        badgeLabel: '+185% Reach →',
        caption: 'SEO pillar map & 4 search-intent topic clusters lifting organic hospitality traffic +185%.',
      },
      {
        brandName: 'Roleaf',
        coverImage: '/src/assets/images/seo_roleaf_editorial_roadmap_1795342063237.jpg',
        images: [
          '/src/assets/images/seo_roleaf_editorial_roadmap_1795342063237.jpg',
        ],
        isWidescreen: true,
        badgeLabel: '+210% Clicks →',
        caption: '90-day editorial SEO roadmap capturing #1–#3 rankings across wellness & matcha queries.',
      },
      {
        brandName: 'Lunara',
        coverImage: '/src/assets/images/seo_lunara_search_funnel_1795342064190.jpg',
        images: [
          '/src/assets/images/seo_lunara_search_funnel_1795342064190.jpg',
        ],
        isWidescreen: true,
        badgeLabel: '+415% Growth →',
        caption: 'Full-funnel content architecture linking discovery guides to high-converting product edits.',
      },
      {
        brandName: 'Rehab Sports Academy',
        coverImage: '/src/assets/images/seo_rehab_local_seo_1795342063803.jpg',
        images: [
          '/src/assets/images/seo_rehab_local_seo_1795342063803.jpg',
        ],
        isWidescreen: true,
        badgeLabel: 'Rank #1 Local →',
        caption: 'Local map pack optimization & 3-pillar parent hub driving +240% academy enrollments.',
      },
      {
        brandName: 'Diva Studio',
        coverImage: '/src/assets/images/seo_diva_authority_matrix_1795342063732.jpg',
        images: [
          '/src/assets/images/seo_diva_authority_matrix_1795342063732.jpg',
        ],
        isWidescreen: true,
        badgeLabel: '+190% Bookings →',
        caption: '4-quadrant education, proof & booking content matrix turning search visits into appointments.',
      },
      {
        brandName: 'Meridian FinOps',
        coverImage: '/src/assets/images/seo_meridian_bofu_keywords_1795342062898.jpg',
        images: [
          '/src/assets/images/seo_meridian_bofu_keywords_1795342062898.jpg',
        ],
        isWidescreen: true,
        badgeLabel: '3.1x Traffic →',
        caption: 'Bottom-of-funnel keyword architecture & 12 cornerstone guides scaling CFO inbound leads.',
      },
    ],
  },
  {
    number: '03',
    name: 'Copywriting & Brand Messaging',
    category: 'Copywriting & Brand Messaging',
    summary:
      'Conversion-focused website copy, tactile packaging voice, and full brand messaging frameworks written to sharpen differentiation and persuade buyers without hype.',
    deliverables: ['3 Conversion Copywriting Cases', '3 Brand Messaging Playbooks', 'Web, Print & Launch Copy'],
    col1Images: [
      '/src/assets/images/cw_nomad_clean_16x9_1795202734495.jpg',
      '/src/assets/images/cw_fig_rye_clean_16x9_1795202736301.jpg',
    ],
    col2Image: '/src/assets/images/bm_onda_clean_16x9_1795202735326.jpg',
    brandCollections: [
      {
        brandName: 'Nomad Carry · Website Copy',
        coverImage: '/src/assets/images/cw_nomad_clean_16x9_1795202734495.jpg',
        images: [
          '/src/assets/images/cw_nomad_clean_16x9_1795202734495.jpg',
        ],
        badgeLabel: 'Conversion Copy →',
        caption: 'Hero headlines & durability-driven product storytelling crafted to lift D2C order value.',
      },
      {
        brandName: 'The Daily Knead · Packaging',
        coverImage: '/src/assets/images/cw_fig_rye_clean_16x9_1795202736301.jpg',
        images: [
          '/src/assets/images/cw_fig_rye_clean_16x9_1795202736301.jpg',
        ],
        badgeLabel: 'Packaging Voice →',
        caption: 'Warm artisan bakery packaging copy & shelf messaging built to spark instant repeat buys.',
      },
      {
        brandName: 'Tempo Run Club · Campaign',
        coverImage: '/src/assets/images/cw_tempo_club_16x9_1795202710371.jpg',
        images: [
          '/src/assets/images/cw_tempo_club_16x9_1795202710371.jpg',
        ],
        badgeLabel: 'Launch Copy →',
        caption: 'Community-first drop copy & punchy manifesto taglines driving rapid waitlist signups.',
      },
      {
        brandName: 'Onda Living · Brand Voice',
        coverImage: '/src/assets/images/bm_onda_clean_16x9_1795202735326.jpg',
        images: [
          '/src/assets/images/bm_onda_clean_16x9_1795202735326.jpg',
        ],
        badgeLabel: 'Messaging System →',
        caption: 'End-to-end brand tone matrix aligning showroom hospitality, web copy, and email flows.',
      },
      {
        brandName: 'Cairn Outdoor · Positioning',
        coverImage: '/src/assets/images/bm_cairn_clean_16x9_1795202735743.jpg',
        images: [
          '/src/assets/images/bm_cairn_clean_16x9_1795202735743.jpg',
        ],
        badgeLabel: 'Brand Playbook →',
        caption: 'Clear category positioning & technical gear messaging engineered to win outdoor buyers.',
      },
      {
        brandName: 'Halcyon Pay · Fintech Voice',
        coverImage: '/src/assets/images/bm_halcyon_fintech_16x9_1795202710016.jpg',
        images: [
          '/src/assets/images/bm_halcyon_fintech_16x9_1795202710016.jpg',
        ],
        badgeLabel: 'Clarity Copy →',
        caption: 'Jargon-free B2B treasury copy turning complex financial compliance into trusted value.',
      },
    ],
  },
  {
    number: '04',
    name: 'Meta Ads & Creative Ads',
    category: 'Meta Ads & Creative Ads',
    summary:
      'Performance-tested Meta Ads (Facebook & Instagram) combining thumb-stopping visual hooks, comparison statics, and retargeting funnels engineered to scale profitable ROAS.',
    deliverables: ['Meta Ads Strategy & Hooks', 'Static & Story Creative Ads', 'A/B Testing & Funnel Copy'],
    col1Images: [
      '/src/assets/images/copy_kova_meta_ads_1795191288122.jpg',
      '/src/assets/images/copy_alder_meta_ads_1795191286996.jpg',
    ],
    col2Image: '/src/assets/images/copy_nordik_meta_ads_1795191287409.jpg',
    brandCollections: [
      {
        brandName: 'Kova Athletics',
        coverImage: '/src/assets/images/copy_kova_meta_ads_1795191288122.jpg',
        images: [
          '/src/assets/images/copy_kova_meta_ads_1795191288122.jpg',
        ],
        badgeLabel: '4.2x ROAS Ad →',
        caption: 'Thumb-stopping Meta performance creative & benefit-led hook built to lower CPA.',
      },
      {
        brandName: 'Alder Home',
        coverImage: '/src/assets/images/copy_alder_meta_ads_1795191286996.jpg',
        images: [
          '/src/assets/images/copy_alder_meta_ads_1795191286996.jpg',
        ],
        badgeLabel: '3.6x Paid Social →',
        caption: 'High-intent interior lifestyle & comparison ad driving qualified D2C store checkouts.',
      },
      {
        brandName: 'Nordik Audio',
        coverImage: '/src/assets/images/copy_nordik_meta_ads_1795191287409.jpg',
        images: [
          '/src/assets/images/copy_nordik_meta_ads_1795191287409.jpg',
        ],
        badgeLabel: '-34% CPA Creative →',
        caption: 'Feature-callout static ad isolating noise-canceling proof for high-CTR Instagram feeds.',
      },
      {
        brandName: 'Sora Matcha',
        coverImage: '/src/assets/images/creative_sora_matcha_ad_1795192404613.jpg',
        images: [
          '/src/assets/images/creative_sora_matcha_ad_1795192404613.jpg',
        ],
        badgeLabel: '3.9x ROAS Funnel →',
        caption: 'UGC-inspired paid social creative pairing ritual storytelling with first-order offers.',
      },
      {
        brandName: 'Veloce Eyewear',
        coverImage: '/src/assets/images/creative_veloce_eyewear_ad_1795192404730.jpg',
        images: [
          '/src/assets/images/creative_veloce_eyewear_ad_1795192404730.jpg',
        ],
        badgeLabel: '2.8% Avg CTR →',
        caption: 'Bold luxury framing & retargeting offer card engineered to recapture cart abandoners.',
      },
      {
        brandName: 'Luma Sleep',
        coverImage: '/src/assets/images/creative_luma_sleep_ad_1795192405529.jpg',
        images: [
          '/src/assets/images/creative_luma_sleep_ad_1795192405529.jpg',
        ],
        badgeLabel: '4.1x Scale Ad →',
        caption: 'Problem-agitate-solve wellness Meta ad converting cold traffic into bundle buyers.',
      },
    ],
  },
  {
    number: '05',
    name: 'B2B Content & Lead Generation',
    category: 'B2B Content Marketing & Lead Generation',
    summary:
      'Executive LinkedIn content engines, gated B2B whitepapers, ROI case studies, and account-based lead funnels engineered to convert enterprise buyers into booked demos.',
    deliverables: ['LinkedIn Authority Systems', 'B2B Lead Magnets & ABM', 'Case Study & Pipeline Funnels'],
    col1Images: [
      '/src/assets/images/b2b_strata_linkedin_16x9_1795204421237.jpg',
      '/src/assets/images/b2b_kestrel_clean_16x9_1795204443378.jpg',
    ],
    col2Image: '/src/assets/images/b2b_vektor_casestudy_16x9_1795204421402.jpg',
    brandCollections: [
      {
        brandName: 'Strata Cloud',
        coverImage: '/src/assets/images/b2b_strata_linkedin_16x9_1795204421237.jpg',
        images: [
          '/src/assets/images/b2b_strata_linkedin_16x9_1795204421237.jpg',
        ],
        badgeLabel: '28 Demos / Qtr →',
        caption: 'Founder LinkedIn authority posts & executive carousels driving qualified SaaS demos.',
      },
      {
        brandName: 'Kestrel Logistics',
        coverImage: '/src/assets/images/b2b_kestrel_clean_16x9_1795204443378.jpg',
        images: [
          '/src/assets/images/b2b_kestrel_clean_16x9_1795204443378.jpg',
        ],
        badgeLabel: 'ABM Lead Magnet →',
        caption: 'Supply-chain benchmark whitepaper capturing VP Operations leads on autopilot.',
      },
      {
        brandName: 'Vektor Industrial',
        coverImage: '/src/assets/images/b2b_vektor_casestudy_16x9_1795204421402.jpg',
        images: [
          '/src/assets/images/b2b_vektor_casestudy_16x9_1795204421402.jpg',
        ],
        badgeLabel: 'Enterprise Proof →',
        caption: 'ROI-driven manufacturing case study framework built to shorten 6-figure sales cycles.',
      },
      {
        brandName: 'Meridian FinOps',
        coverImage: '/src/assets/images/b2b_meridian_clean_16x9_1795204443189.jpg',
        images: [
          '/src/assets/images/b2b_meridian_clean_16x9_1795204443189.jpg',
        ],
        badgeLabel: '3.1x Pipeline →',
        caption: 'CFO-level financial ops content engine turning search intent into booked audits.',
      },
      {
        brandName: 'Apex Structural',
        coverImage: '/src/assets/images/b2b_apex_clean_16x9_1795204443196.jpg',
        images: [
          '/src/assets/images/b2b_apex_clean_16x9_1795204443196.jpg',
        ],
        badgeLabel: 'Outbound Funnel →',
        caption: 'Commercial engineering capability deck & LinkedIn outreach funnel for tender wins.',
      },
      {
        brandName: 'Beacon Cyber',
        coverImage: '/src/assets/images/b2b_beacon_webinar_16x9_1795204420837.jpg',
        images: [
          '/src/assets/images/b2b_beacon_webinar_16x9_1795204420837.jpg',
        ],
        badgeLabel: '420+ B2B Leads →',
        caption: 'CISO threat-briefing webinar copy & registration sequence driving enterprise signups.',
      },
    ],
  },
  {
    number: '06',
    name: 'WordPress Development & Content Writing',
    category: 'WordPress Development & Content Writing',
    summary:
      'Speed-optimized WordPress websites and Google #1 SEO content hubs backed by verified Google Search Console performance—real organic clicks, CTR, and Page-1 rankings.',
    deliverables: ['Custom WordPress & SEO Blogs', 'Google #1 Ranking Content', 'Search Console Verified Proof'],
    col1Images: [
      '/src/assets/images/wp_veloce_agency_4k_1795041050380.jpg',
      '/src/assets/images/gsc_veloce_console_16x9_1795204944169.jpg',
    ],
    col2Image: '/src/assets/images/wp_seo_harbor_clean_16x9_1795204990240.jpg',
    brandCollections: [
      {
        brandName: 'Veloce Digital Studio',
        coverImage: '/src/assets/images/wp_veloce_agency_4k_1795041050380.jpg',
        images: [
          '/src/assets/images/wp_veloce_agency_4k_1795041050380.jpg',
          '/src/assets/images/gsc_veloce_console_16x9_1795204944169.jpg',
        ],
        isWidescreen: true,
        badgeLabel: 'WP + Search Console →',
        caption: 'Custom WordPress agency build paired with technical SEO & verified Search Console clicks.',
      },
      {
        brandName: 'Aurelia Wellness Clinic',
        coverImage: '/src/assets/images/wp_aurelia_health_4k_1795041050390.jpg',
        images: [
          '/src/assets/images/wp_aurelia_health_4k_1795041050390.jpg',
          '/src/assets/images/gsc_aurelia_console_16x9_1795204944008.jpg',
        ],
        isWidescreen: true,
        badgeLabel: 'WP + Search Console →',
        caption: 'Booking-focused clinic website & patient SEO hub ranking top-3 for local treatments.',
      },
      {
        brandName: 'Kanso Botanicals',
        coverImage: '/src/assets/images/wp_kanso_commerce_4k_1795041049937.jpg',
        images: [
          '/src/assets/images/wp_kanso_commerce_4k_1795041049937.jpg',
          '/src/assets/images/gsc_kanso_clean_16x9_1795204990524.jpg',
        ],
        isWidescreen: true,
        badgeLabel: 'WP + Search Console →',
        caption: 'WooCommerce editorial store & ingredient SEO articles scaling non-branded traffic.',
      },
      {
        brandName: 'Harbor Legal · Google #1',
        coverImage: '/src/assets/images/wp_seo_harbor_clean_16x9_1795204990240.jpg',
        images: [
          '/src/assets/images/wp_seo_harbor_clean_16x9_1795204990240.jpg',
        ],
        isWidescreen: true,
        badgeLabel: 'Google #1 + GSC →',
        caption: 'Long-form legal pillar guides hitting Position #1 & doubling consultation bookings.',
      },
      {
        brandName: 'Cedar Remodel · Snippet #1',
        coverImage: '/src/assets/images/wp_seo_cedar_clean_16x9_1795204991380.jpg',
        images: [
          '/src/assets/images/wp_seo_cedar_clean_16x9_1795204991380.jpg',
        ],
        isWidescreen: true,
        badgeLabel: 'Snippet #1 + GSC →',
        caption: 'Renovation cost guides capturing Google Featured Snippets & high-margin quote leads.',
      },
      {
        brandName: 'Peak Cloud Ops · Google #1',
        coverImage: '/src/assets/images/wp_seo_peak_final_16x9_1795205024808.jpg',
        images: [
          '/src/assets/images/wp_seo_peak_final_16x9_1795205024808.jpg',
        ],
        isWidescreen: true,
        badgeLabel: 'Google #1 + GSC →',
        caption: 'Bottom-of-funnel SaaS comparison content ranking #1 and lifting organic trial signups.',
      },
    ],
  },
  {
    number: '07',
    name: 'UI/UX Design — Landing Pages & Mobile Apps',
    category: 'UI/UX Design & App Optimization',
    summary:
      'Three high-converting landing page UI/UX builds paired with three human-crafted iOS mobile app experiences—engineered in Figma for zero friction and measurable revenue lift.',
    deliverables: ['3 Landing Page UI/UX Builds', '3 Mobile App UI/UX Flows', 'Figma Systems & CRO'],
    col1Images: [
      '/src/assets/images/uiux_forma_clean_16x9_1795205886055.jpg',
      '/src/assets/images/uiux_mobile_kora_travel_clean_1795334702073.jpg',
    ],
    col2Image: '/src/assets/images/uiux_mobile_vela_audio_clean_1795334701137.jpg',
    brandCollections: [
      {
        brandName: 'Forma Furniture · Landing UX',
        coverImage: '/src/assets/images/uiux_forma_clean_16x9_1795205886055.jpg',
        images: [
          '/src/assets/images/uiux_forma_clean_16x9_1795205886055.jpg',
        ],
        isWidescreen: true,
        badgeLabel: 'Landing · +46% ATC →',
        caption: 'Restructured sofa PDP hierarchy, swatch picker & delivery clarity lifting mobile ATC.',
      },
      {
        brandName: 'PulsePay · SaaS Landing UX',
        coverImage: '/src/assets/images/uiux_pulsepay_clean_16x9_1795205884893.jpg',
        images: [
          '/src/assets/images/uiux_pulsepay_clean_16x9_1795205884893.jpg',
        ],
        isWidescreen: true,
        badgeLabel: 'Landing · 4.3% CVR →',
        caption: 'Conversion-focused fintech hero, transparent fee proof & enterprise demo capture flow.',
      },
      {
        brandName: 'Sable Studio · Wireframe to UI',
        coverImage: '/src/assets/images/uiux_sable_clean_16x9_1795205884484.jpg',
        images: [
          '/src/assets/images/uiux_sable_clean_16x9_1795205884484.jpg',
        ],
        isWidescreen: true,
        badgeLabel: 'Landing · +52% CVR →',
        caption: 'Full Figma wireframe audit to high-craft editorial UI eliminating fold drop-off.',
      },
      {
        brandName: 'Kora Travel · Mobile App UX',
        coverImage: '/src/assets/images/uiux_mobile_kora_travel_clean_1795334702073.jpg',
        images: [
          '/src/assets/images/uiux_mobile_kora_travel_clean_1795334702073.jpg',
        ],
        isWidescreen: true,
        badgeLabel: 'Mobile App · iOS UX →',
        caption: '3-screen Kyoto trip hub, itinerary timeline & digital boarding pass (+38% completion).',
      },
      {
        brandName: 'Nori Fitness · Workout App UX',
        coverImage: '/src/assets/images/uiux_mobile_nori_fitness_1795334682928.jpg',
        images: [
          '/src/assets/images/uiux_mobile_nori_fitness_1795334682928.jpg',
        ],
        isWidescreen: true,
        badgeLabel: 'Mobile App · App UI →',
        caption: 'Dark-mode strength coaching flow with live rest timer & weekly volume analytics.',
      },
      {
        brandName: 'Vela Audio · Podcast App UX',
        coverImage: '/src/assets/images/uiux_mobile_vela_audio_clean_1795334701137.jpg',
        images: [
          '/src/assets/images/uiux_mobile_vela_audio_clean_1795334701137.jpg',
        ],
        isWidescreen: true,
        badgeLabel: 'Mobile App · Flow UX →',
        caption: 'Calm editorial podcast queue, dark chapter player & 1-tap transcript highlight saving.',
      },
    ],
  },
];

export type SampleCategory =
  | 'Mobile Apps'
  | 'Websites'
  | 'SaaS & Dashboards'
  | 'E-Commerce';

export interface WebsiteSample {
  id: string;
  title: string;
  category: SampleCategory;
  year: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  palette: string[];
}

export const WEBSITE_SAMPLES: WebsiteSample[] = [
  {
    id: 'finly-mobile-banking',
    title: 'Finly Mobile Banking App',
    category: 'Mobile Apps',
    year: '2026',
    tagline: 'Three-screen iOS fintech experience for instant transfers & spend clarity.',
    description:
      'Human-centered mobile banking UI designed around calm visual hierarchy, 1-tap peer transfers, monthly category analytics, and friction-free confirmation flows.',
    highlights: ['iOS Design System', 'Transfer Flow UX', 'Spend Analytics'],
    image: '/src/assets/images/ui_sample_finly_app_clean_1795209516652.jpg',
    palette: ['#F7F4EC', '#1D4ED8', '#1E293B'],
  },
  {
    id: 'kobe-atelier-web',
    title: 'Kobe Atelier Architecture',
    category: 'Websites',
    year: '2026',
    tagline: 'Editorial desktop & mobile flagship built around spatial light and restraint.',
    description:
      'Responsive studio website pairing timeless serif typography, generous architectural whitespace, and fluid mobile breakpoints to showcase residential work.',
    highlights: ['Responsive Grid', 'Editorial Typography', 'Mobile Flagship'],
    image: '/src/assets/images/ui_sample_forma_web_16x9_1795209474607.jpg',
    palette: ['#FAF9F6', '#D6CFC7', '#1C1917'],
  },
  {
    id: 'sora-health-app',
    title: 'Sora Health & Sleep Tracker',
    category: 'Mobile Apps',
    year: '2026',
    tagline: 'Calm biometric recovery scoring, guided breathwork, and sleep consistency.',
    description:
      'Tactile mobile wellness interface balancing morning readiness rings, soothing audio wind-down sessions, and weekly sleep trend charts without clinical clutter.',
    highlights: ['Biometric Rings', 'Audio Player UI', 'Sleep Telemetry'],
    image: '/src/assets/images/ui_sample_vitals_app_clean_1795209516829.jpg',
    palette: ['#DCE6E1', '#E7B089', '#1F2937'],
  },
  {
    id: 'metricflow-saas-dashboard',
    title: 'MetricFlow Revenue Suite',
    category: 'SaaS & Dashboards',
    year: '2026',
    tagline: 'B2B subscription intelligence dashboard with cohort growth and MRR tables.',
    description:
      'Clean web application interface engineered for RevOps and founders, unifying live MRR KPI cards, stacked revenue area charts, and searchable customer retention tables.',
    highlights: ['SaaS Web App UI', 'Data Visualization', 'Account Tables'],
    image: '/src/assets/images/ui_sample_metricflow_saas_clean_1795209516611.jpg',
    palette: ['#F8FAFC', '#4338CA', '#0F766E'],
  },
  {
    id: 'harvest-grocery-app',
    title: 'Harvest Fresh Delivery App',
    category: 'Mobile Apps',
    year: '2026',
    tagline: 'Local farm-to-door mobile commerce with live 14-minute courier tracking.',
    description:
      'Warm, appetite-driven iOS grocery app covering category discovery, artisan item quick-add, live delivery ETA progress bars, and streamlined 1-tap checkout.',
    highlights: ['Mobile Commerce', 'Live Order Tracking', '1-Tap Checkout'],
    image: '/src/assets/images/ui_sample_cartly_app_16x9_1795209474409.jpg',
    palette: ['#F9F6F0', '#166534', '#D97706'],
  },
  {
    id: 'solace-home-ecommerce',
    title: 'Solace Home Ceramics Store',
    category: 'E-Commerce',
    year: '2026',
    tagline: 'Artisan stoneware desktop & mobile storefront engineered for high AOV.',
    description:
      'Sensory digital retail flagship combining warm product photography, clear price-first merchandising cards, and synced mobile product detail pages.',
    highlights: ['D2C Storefront UI', 'Product Merchandising', 'Mobile PDP'],
    image: '/src/assets/images/ui_sample_solace_ecom_16x9_1795209474770.jpg',
    palette: ['#F5EFE6', '#9C7A5B', '#292524'],
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  service: string;
  outcome: string;
  quote: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'omar-aurelia',
    name: 'Omar Al-Mansoor',
    role: 'Founder',
    company: 'Aurelia Skincare',
    service: 'Social Media Strategy',
    outcome: '+210% Organic Reach in 4 Months',
    quote:
      'Our Instagram looked inconsistent and engagement had stalled below 1%. Shafaq rebuilt our visual grid, hooked our Reels around ingredient education, and turned our feed into our #1 acquisition channel.',
  },
  {
    id: 'claire-pulsepay',
    name: 'Claire Bennett',
    role: 'Head of Growth',
    company: 'PulsePay',
    service: 'Meta Ads & Creative Ads',
    outcome: '3.8x Blended ROAS Across Paid Social',
    quote:
      'Before working with Shafaq, our Meta CPA kept climbing past $42. She introduced structured hook testing and crisp comparison creatives that cut our cost per signup by 37% inside six weeks.',
  },
  {
    id: 'tariq-harbor',
    name: 'Tariq Mahmood',
    role: 'Managing Partner',
    company: 'Harbor Legal Group',
    service: 'WordPress & SEO Content',
    outcome: 'Page #1 Rankings · 4.2x Search Clicks',
    quote:
      'We needed a fast WordPress site paired with articles that actually ranked in Search Console. Within 90 days, six of our core practice guides hit top-three Google positions and consultation bookings doubled.',
  },
  {
    id: 'nadia-strata',
    name: 'Nadia Kovacs',
    role: 'VP of Marketing',
    company: 'Strata Cloud Systems',
    service: 'B2B Content & Lead Gen',
    outcome: '+140% Qualified Inbound Demos',
    quote:
      'Our executive LinkedIn presence felt generic and was not generating pipeline. Shafaq built a founder voice playbook and lead magnet funnel that started 28 enterprise sales conversations in one quarter.',
  },
  {
    id: 'hannah-kora',
    name: 'Hannah Sato',
    role: 'Product Lead',
    company: 'Kora Travel',
    service: 'Mobile App UI/UX Design',
    outcome: '+38% Onboarding Completion',
    quote:
      'Drop-off between trip planning and boarding pass setup was hurting our iOS retention. Shafaq simplified the three-step itinerary flow in Figma, and activation climbed from 51% to 70% right after launch.',
  },
  {
    id: 'daniel-forma',
    name: 'Daniel Brooks',
    role: 'Co-Founder',
    company: 'Forma Furniture',
    service: 'Landing Page UI/UX',
    outcome: '+46% Add-to-Cart on Mobile PDPs',
    quote:
      'Visitors spent time browsing our sofas but rarely tapped add-to-cart on mobile. Shafaq restructured sizing specs, delivery clarity, and thumb-zone CTA hierarchy—lifting conversion almost immediately.',
  },
  {
    id: 'laila-onda',
    name: 'Laila Haddad',
    role: 'Brand Director',
    company: 'Onda Living',
    service: 'Copywriting & Messaging',
    outcome: 'Unified Web & Packaging Voice',
    quote:
      'Our previous website copy sounded stiff and indistinguishable from competitors. Shafaq interviewed our buyers, rewrote every headline and product story, and delivered a messaging guide our team uses daily.',
  },
  {
    id: 'marcus-meridian',
    name: 'Marcus Weber',
    role: 'Director of Digital',
    company: 'Meridian FinOps',
    service: 'Content Strategy & SEO',
    outcome: '3.1x Non-Branded Organic Traffic',
    quote:
      'Instead of publishing disconnected blog posts, Shafaq mapped our bottom-of-funnel buyer keywords and rewrote twelve cornerstone pages—bringing consistent CFO-level inbound leads every week.',
  },
];


