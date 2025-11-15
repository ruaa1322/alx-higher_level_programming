import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const slides = [
    // Slide 1 - Title
    {
      type: 'title',
      title: 'LASERS IN DENTISTRY',
      subtitle: 'Modern Technology for Advanced Dental Care',
      presenter: 'Presented by Group C'
    },
    
    // Slide 2 - Table of Contents
    {
      type: 'toc',
      title: 'Table of Contents',
      sections: [
        { number: '01', title: 'Introduction & History', color: 'bg-dental-blue' },
        { number: '02', title: 'Physics & Classification', color: 'bg-dental-teal' },
        { number: '03', title: 'Clinical Applications', color: 'bg-dental-blue' },
        { number: '04', title: 'Endodontics', color: 'bg-dental-teal' },
        { number: '05', title: 'Safety & Future', color: 'bg-dental-blue' }
      ]
    },

    // Slide 3 - Section Divider
    {
      type: 'section',
      title: 'Introduction & History',
      subtitle: 'The Evolution of Laser Technology in Dentistry',
      number: '01'
    },

    // Slide 4 - Introduction Part 1
    {
      type: 'content',
      title: 'Introduction to Laser Dentistry',
      items: [
        {
          heading: 'Light as an Ancient Healing Tool',
          text: 'Greek and Egyptian physicians used sunlight for therapeutic purposes'
        },
        {
          heading: 'A Great 20th Century Innovation',
          text: 'The invention of laser devices was one of the greatest technological advances of the 20th century'
        },
        {
          heading: 'Laser in Modern Dentistry',
          text: 'Laser technology has become an essential part of modern dentistry, offering precise, minimally invasive, and efficient alternatives to traditional methods'
        }
      ]
    },

    // Slide 5 - Introduction Part 2
    {
      type: 'content',
      title: 'Understanding LASER',
      items: [
        {
          heading: 'Meaning of LASER',
          text: 'Light Amplification based on Stimulated Emission Of Radiation'
        },
        {
          heading: 'How a LASER Works',
          text: 'A laser emits a focused beam of light through optical amplification based on stimulated emission of electromagnetic radiation'
        },
        {
          heading: 'Continuous Technological Development',
          text: 'Ongoing advancements have led to the creation of various laser systems for both soft and hard tissue procedures'
        }
      ]
    },

    // Slide 6 - History Timeline 1
    {
      type: 'timeline',
      title: 'History of Lasers in Dentistry',
      subtitle: 'The Beginning (1917-1960s)',
      events: [
        { year: '1917', event: 'Albert Einstein\'s Theory of Stimulated Emission' },
        { year: '1959', event: 'Gordon Gould introduced the term "LASER"' },
        { year: '1960', event: 'Theodore Maiman built the first Ruby LASER' }
      ]
    },

    // Slide 7 - History Timeline 2
    {
      type: 'timeline',
      title: 'Dentistry Explores LASER',
      subtitle: '1960s - Early Challenges',
      events: [
        { year: 'Mid 1960s', event: 'Stern & Sognnaes used Ruby LASER on enamel' },
        { year: '1960s', event: 'Early challenges: thermal damage to pulp' },
        { year: '1960s', event: 'Leon Goldman pioneered biomedical laser applications' }
      ]
    },

    // Slide 8 - History Timeline 3
    {
      type: 'timeline',
      title: 'Expansion Era',
      subtitle: '1970s - 1985',
      events: [
        { year: '1974', event: 'Yamamoto: Caries prevention' },
        { year: '1977', event: 'Lenz: Oral & Maxillofacial Surgery' },
        { year: '1985', event: 'Pick: Periodontal Surgery' },
        { year: '1980s', event: 'Nd:YAG and CO₂ lasers for soft tissue and endodontics' }
      ]
    },

    // Slide 9 - History Timeline 4
    {
      type: 'content',
      title: 'Clinical Adoption',
      subtitle: '1990s - Present',
      items: [
        {
          heading: '1990s',
          text: 'FDA approval for intraoral procedures'
        },
        {
          heading: 'First Dental-Specific Laser',
          text: 'Myers introduced the first dental-specific laser system'
        },
        {
          heading: 'Widespread Use',
          text: 'Widespread adoption in endodontics and restorative dentistry'
        }
      ]
    },

    // Slide 10 - Section Divider
    {
      type: 'section',
      title: 'Physics & Classification',
      subtitle: 'Understanding Laser Technology',
      number: '02'
    },

    // Slide 11 - What is a Laser
    {
      type: 'split',
      title: 'What is a Laser?',
      left: {
        heading: 'Light Basics',
        points: [
          'Travels in waves → wavelength = distance between peaks',
          'Each color = different wavelength (blue < red)',
          'White light = mix of wavelengths (e.g., sunlight)'
        ]
      },
      right: {
        heading: 'Laser Light Properties',
        points: [
          'Coherent → waves move together',
          'Monochromatic → single wavelength',
          'Collimated → parallel rays'
        ]
      }
    },

    // Slide 12 - Laser Interaction with Tooth
    {
      type: 'content',
      title: 'Laser Interaction with Tooth Structure',
      items: [
        {
          heading: 'Caries Detection',
          text: 'Light exposure produces sound (photoacoustic effect). Sound strength depends on light color, related to optical absorption'
        },
        {
          heading: 'Effect on Enamel',
          text: 'Decreases enamel solubility through changes in water, carbonate, hydroxyl ions, and protein decomposition'
        },
        {
          heading: 'Caries Removal',
          text: 'Laser targets decayed areas (more water content). Removes tissue via micro-explosions caused by heated water molecules'
        }
      ]
    },

    // Slide 13 - Soft Tissue & Endodontics
    {
      type: 'split',
      title: 'Laser in Soft Tissue & Endodontics',
      left: {
        heading: 'Soft Tissue Action',
        points: [
          'Converts light → thermal energy',
          'Produces controlled heating for cutting/coagulation'
        ]
      },
      right: {
        heading: 'In Endodontics',
        points: [
          '< 50°C → pulp hyperthermia',
          '60-100°C → coagulation & protein changes',
          '≥ 100°C → ablation (vaporization)'
        ]
      }
    },

    // Slide 14 - Classification
    {
      type: 'content',
      title: 'Classification of Lasers in Dental Practice',
      items: [
        {
          heading: 'Based on Lasing Medium',
          text: 'Gas (argon, CO₂), Liquid (dyes), Solid (Nd:YAG, Er:YAG, diode), Semiconductor, and Excimers'
        },
        {
          heading: 'Other Criteria',
          text: 'Application to hard and soft tissues, wavelength range, and associated risks'
        }
      ]
    },

    // Slide 15 - Argon Lasers
    {
      type: 'laser-type',
      title: 'Argon Lasers',
      wavelength: '488 & 514 nm',
      description: 'Ionized gas laser used for soft tissue cutting and caries detection',
      uses: [
        'Minimally absorbed by enamel and dentin',
        'Kills harmful bacteria in periodontics',
        'Treats vascular lesions'
      ],
      risks: 'Bleeding, granuloma formation'
    },

    // Slide 16 - Diode Lasers
    {
      type: 'laser-type',
      title: 'Diode Lasers',
      wavelength: '800-900 nm',
      description: 'Solid semiconductor crystals of aluminum or indium',
      uses: [
        'Soft tissue surgery (gingivoplasty, sulcular debridement)',
        'Promotes healing',
        'Portable and compact'
      ],
      note: 'Does not affect hard tissues'
    },

    // Slide 17 - Nd:YAG Laser
    {
      type: 'laser-type',
      title: 'Nd:YAG Laser',
      wavelength: '1064 nm',
      description: 'Solid-state crystal with neodymium',
      uses: [
        'Soft-tissue cutting, coagulation, and hemostasis',
        'Can treat ulcers and early caries'
      ],
      risks: 'Possible pulp damage; less efficient for some tasks'
    },

    // Slide 18 - Erbium Lasers
    {
      type: 'laser-type',
      title: 'Erbium Lasers',
      wavelength: 'Er:YAG 2940 nm & Er,Cr:YSGG 2780 nm',
      description: 'Solid-state lasers for hard and soft tissue',
      uses: [
        'Remove caries and create clean margins',
        'Reduce pulpal trauma',
        'Provide natural anesthetic effect',
        'Cavity prep, etching, and tissue retraction'
      ],
      note: 'Produces rough bonding surfaces but may require acid etching'
    },

    // Slide 19 - CO2 Laser
    {
      type: 'laser-type',
      title: 'CO₂ Laser',
      wavelength: '10,600 nm',
      description: 'Gas laser absorbed by water, excellent for soft-tissue cutting and coagulation',
      uses: [
        'Mucosal lesion treatment with minimal pain'
      ],
      risks: 'Delayed healing, loss of tactile sensation, requires careful technique'
    },

    // Slide 20 - Section Divider
    {
      type: 'section',
      title: 'Clinical Applications',
      subtitle: 'Lasers in Modern Dental Practice',
      number: '03'
    },

    // Slide 21 - Restorative Dentistry
    {
      type: 'content',
      title: 'Laser in Restorative Dentistry',
      subtitle: 'Hard Tissue Applications',
      items: [
        {
          heading: 'Caries Removal',
          text: 'Erbium lasers selectively remove decay while preserving healthy tissue. Less heat, no microcracks, reduced patient anxiety'
        },
        {
          heading: 'Enamel Conditioning',
          text: 'Nd:YAG and Er lasers roughen enamel for stronger bonding. Avoids acid etching, ideal for sensitive teeth'
        },
        {
          heading: 'Cavity Preparation',
          text: 'Precise, minimally invasive preparation. Maintains sound tooth structure with antibacterial effects'
        }
      ]
    },

    // Slide 22 - Benefits & Limitations
    {
      type: 'split',
      title: 'Restorative Dentistry',
      left: {
        heading: 'Surgical Benefits',
        points: [
          'Minimally invasive',
          'Precise and clean working area',
          'Reduced pain, vibration, and anxiety',
          'Provide hemostasis (dry field)',
          'Better visibility and control'
        ]
      },
      right: {
        heading: 'Limitations',
        points: [
          'Longer treatment time than conventional methods',
          'Limited penetration depth',
          'Not ideal for deep caries',
          'Difficulty removing some restorations'
        ]
      }
    },

    // Slide 23 - Tooth Bleaching
    {
      type: 'content',
      title: 'Laser in Tooth Bleaching',
      items: [
        {
          heading: 'Mechanism',
          text: 'Laser-activated bleaching uses light-absorbing particles in the gel that convert laser energy into heat'
        },
        {
          heading: 'Enhanced Effectiveness',
          text: 'Boosts the bleaching effect and allows deeper activation of the bleaching gel'
        },
        {
          heading: 'Enamel Safety',
          text: 'Enamel remains smooth and undamaged with well-preserved hydroxyapatite structure'
        }
      ]
    },

    // Slide 24 - Prosthodontics
    {
      type: 'content',
      title: 'Laser in Prosthodontics',
      items: [
        {
          heading: 'Crown Lengthening',
          text: 'Exposes more tooth structure with minimal discomfort and fast healing'
        },
        {
          heading: 'Gingival Troughing',
          text: 'Replaces retraction cords; provides a clean, dry field for accurate impressions'
        },
        {
          heading: 'Restoration Removal',
          text: 'Er and Er,Cr lasers remove ceramic/composite restorations without harming tooth structure'
        }
      ]
    },

    // Slide 25 - Incisional & Excisional
    {
      type: 'content',
      title: 'Incisional & Excisional Procedures',
      items: [
        {
          heading: 'Applications',
          text: 'Biopsies, lesion removal, flap incisions, and other intraoral surgeries. Treats fibroma, mucocele, papilloma, gingival lesions, peri-implantitis'
        },
        {
          heading: 'Technique',
          text: 'Uses a small laser spot (0.1-0.5 mm) to make precise, thin cuts similar to a scalpel'
        },
        {
          heading: 'Advantages',
          text: 'Minimal bleeding and scarring, less postoperative pain, faster healing, often no sutures needed'
        }
      ]
    },

    // Slide 26 - Ablation & Vaporization
    {
      type: 'content',
      title: 'Ablation & Vaporization Procedures',
      items: [
        {
          heading: 'Purpose',
          text: 'Removes only superficial tissue layers (epithelium or submucosa). Ideal for surface lesions'
        },
        {
          heading: 'Applications',
          text: 'Treats leukoplakia, dysplasia, lichen planus, hyperplasia, hyperkeratosis, actinic cheilitis. Used in apicoectomy'
        },
        {
          heading: 'Advantages',
          text: 'Less bleeding, scarring, and pain. Prevents recurrence and malignant transformation. Quick and minimally invasive'
        }
      ]
    },

    // Slide 27 - Dental Implants
    {
      type: 'content',
      title: 'Laser in Dental Implants',
      items: [
        {
          heading: 'Concern',
          text: 'Possible thermal damage leading to implant failure'
        },
        {
          heading: 'Er:YAG Laser Benefits',
          text: 'Creates clean, precise cuts with minimal heat. No bone debris or damage. Faster and safer preparation process'
        }
      ]
    },

    // Slide 28 - TMD
    {
      type: 'content',
      title: 'Laser in Temporomandibular Joint Disorders',
      items: [
        {
          heading: 'Low-Level Laser Therapy (LLLT)',
          text: 'Provides pain relief, reduces inflammation, and stimulates healing'
        },
        {
          heading: 'Mechanism',
          text: 'Increases pain threshold by altering nerve activity and reflexes'
        },
        {
          heading: 'Infrared Laser',
          text: 'Effective in reducing muscle pain, tension, and trismus (limited mouth opening)'
        }
      ]
    },

    // Slide 29 - Vascular Malformations
    {
      type: 'content',
      title: 'Laser in Vascular Malformations',
      items: [
        {
          heading: 'Lasers Used',
          text: '980-nm diode, Er:YAG, and Nd:YAG lasers'
        },
        {
          heading: 'Effect',
          text: 'Achieved 45-95% reduction in lesion size'
        },
        {
          heading: 'Benefits',
          text: 'No complications or recurrence observed. Safe and effective for treating oral and facial vascular lesions'
        }
      ]
    },

    // Slide 30 - Head & Neck Tumors
    {
      type: 'content',
      title: 'Laser in Head & Neck Tumors',
      subtitle: 'Photodynamic Therapy (PDT)',
      items: [
        {
          heading: 'Effectiveness',
          text: 'Effective for accessible head and neck lesions'
        },
        {
          heading: 'Benefits',
          text: 'Allows treatment of multiple small or early tumors. High success rates in laryngeal and upper digestive tract lesions'
        },
        {
          heading: 'Limitation',
          text: 'Not suitable for large tumors'
        }
      ]
    },

    // Slide 31 - Biostimulation
    {
      type: 'content',
      title: 'Mechanism of Laser-Tissue Interaction',
      subtitle: 'Biostimulation',
      items: [
        {
          heading: 'Low-Level Laser Therapy (LLLT)',
          text: '<500 mW triggers cellular regeneration and healing'
        },
        {
          heading: 'Effects',
          text: 'Increases cell metabolism and proliferation. Reduces inflammation and edema. Stimulates collagen and fibroblast activity. Promotes growth factors aiding cell growth'
        }
      ]
    },

    // Slide 32 - Periodontal Therapy
    {
      type: 'content',
      title: 'Laser in Periodontal Therapy',
      items: [
        {
          heading: 'Applications',
          text: 'Lasers can treat gingiva, roots, and bone for periodontal diseases'
        },
        {
          heading: 'Combined Therapy',
          text: 'Combined with mechanical therapy, lasers improve debridement, decontamination, and wound healing'
        },
        {
          heading: 'Nd:YAG Laser',
          text: 'Shows slightly better pocket depth reduction, mainly due to gingival recession. Limited clinical improvement; more research needed'
        }
      ]
    },

    // Slide 33 - Gingivectomy
    {
      type: 'split',
      title: 'Laser in Gingivectomy',
      left: {
        heading: 'Benefits',
        points: [
          'Excellent hemostasis (bleeding control)',
          'No sutures needed',
          'Less anesthesia required'
        ]
      },
      right: {
        heading: 'Best For',
        points: [
          'Patients with bleeding disorders',
          'Anesthesia contraindications',
          'No major advantage over scalpel in standard cases'
        ]
      }
    },

    // Slide 34 - Orthodontics
    {
      type: 'split',
      title: 'Laser in Orthodontics',
      left: {
        heading: 'LLLT (Low-Level Laser Therapy)',
        points: [
          'Reduces pain during tooth movement',
          'Accelerates bone regeneration',
          'Enhances tooth movement and stability',
          'Stimulates fibroblast activity and collagen formation'
        ]
      },
      right: {
        heading: 'HILT (High-Intensity Laser Therapy)',
        points: [
          'Soft tissue surgeries',
          'Gingivectomy, frenectomy, fiberotomy',
          'Bloodless and atraumatic',
          'Quick procedures'
        ]
      }
    },

    // Slide 35 - Prophylaxis
    {
      type: 'content',
      title: 'Laser in Prophylaxis',
      subtitle: 'Oral Mucositis (OM)',
      items: [
        {
          heading: 'Condition',
          text: 'Painful ulcers caused by chemotherapy or radiation. Common in pediatric cancer patients'
        },
        {
          heading: 'Role of LLLT',
          text: 'Prevents or reduces OM severity. Decreases pain and inflammation. Enhances healing and immune response. Helps predict and manage risk of OM development'
        }
      ]
    },

    // Slide 36 - Oral Lesions
    {
      type: 'content',
      title: 'Laser in Oral Lesions',
      items: [
        {
          heading: 'CO₂ Lasers',
          text: 'Effective for treating oral mucosal lesions. Offer less pain, swelling, and scarring'
        },
        {
          heading: 'Considerations',
          text: 'Pathological margins can be affected by heat—requires expert evaluation. Careful diagnosis (clinical + pathological) is essential'
        },
        {
          heading: 'Follow-up',
          text: 'Surgery is still the gold standard. Long-term follow-up needed to monitor recurrence or malignancy'
        }
      ]
    },

    // Slide 37 - Section Divider
    {
      type: 'section',
      title: 'Endodontics',
      subtitle: 'Laser Applications in Root Canal Treatment',
      number: '04'
    },

    // Slide 38 - History & Analgesic Effects
    {
      type: 'content',
      title: 'Laser in Endodontics',
      subtitle: 'History & Pain Management',
      items: [
        {
          heading: 'History',
          text: 'Research began in early 1970s with Weichman, Johnson, and Lenz. Significant development occurred during the 1990s'
        },
        {
          heading: 'Analgesic Effects',
          text: 'Lasers control acute and chronic pain by reducing inflammatory mediators. Enhance ATP production and improve blood circulation. Increase pain thresholds and balance nerve activity'
        },
        {
          heading: 'LLLT Alternative',
          text: 'Can substitute acupuncture needles to relieve pain non-invasively'
        }
      ]
    },

    // Slide 39 - Nausea & Diagnosis
    {
      type: 'content',
      title: 'Additional Endodontic Applications',
      items: [
        {
          heading: 'Reduce Nausea',
          text: 'Applying low-level laser energy (around 2J) to the wrist\'s P6 acupuncture point reduces nausea during procedures'
        },
        {
          heading: 'Laser Doppler Flowmetry (LDF)',
          text: 'Non-invasive technique that measures blood flow in dental pulp to assess vitality. Especially useful in traumatized teeth where traditional tests fail'
        },
        {
          heading: 'Limitations',
          text: 'Difficulty in posterior teeth and interference from restorations. More research needed for accurate diagnostic thresholds'
        }
      ]
    },

    // Slide 40 - Pulp Capping & Cleaning
    {
      type: 'content',
      title: 'Pulp Treatment & Canal Cleaning',
      items: [
        {
          heading: 'Pulp Capping and Pulpotomy',
          text: 'Laser pulpotomy provides sterile, bloodless field. Higher success rates (up to 89%) compared to calcium hydroxide. Nd:YAG shows good results but may cause pulp damage if misused'
        },
        {
          heading: 'Cleaning and Disinfecting Root Canal',
          text: 'Over 35% of canal surfaces remain untouched after mechanical instrumentation. Lasers (CO₂, Nd:YAG, Er:YAG) enhance cleaning by removing debris and smear layers. Deeper disinfection than conventional methods'
        }
      ]
    },

    // Slide 41 - Obturation & Pain
    {
      type: 'content',
      title: 'Obturation & Postoperative Care',
      items: [
        {
          heading: 'Laser-Assisted Obturation',
          text: 'Lasers may help soften gutta-percha and prepare dentinal walls for better bonding. Current evidence is insufficient; more studies needed'
        },
        {
          heading: 'Postoperative Pain Reduction',
          text: 'LLLT promotes healing, reduces inflammation, and enhances tissue repair. Delays onset of pain, decreases intensity and duration. Minimizes need for analgesics after treatment'
        }
      ]
    },

    // Slide 42 - Retreatment & Surgery
    {
      type: 'content',
      title: 'Retreatment & Apical Surgery',
      items: [
        {
          heading: 'Endodontic Retreatment',
          text: 'Lasers aid in removing old filling materials and disinfecting canals. Nd:YAG and Er:YAG lasers remove gutta-percha efficiently. May replace toxic solvents used in traditional methods'
        },
        {
          heading: 'Apical Surgery',
          text: 'Lasers (Nd:YAG, CO₂, Er:YAG) provide precise incisions, better hemostasis, sterilization, and faster healing. Reduce contamination risks and postoperative pain'
        }
      ]
    },

    // Slide 43 - Section Divider
    {
      type: 'section',
      title: 'Safety & Future',
      subtitle: 'Best Practices and Emerging Technologies',
      number: '05'
    },

    // Slide 44 - Safety Measures
    {
      type: 'content',
      title: 'Protective Measures',
      items: [
        {
          heading: 'Personal Protection',
          text: 'All personnel must wear proper protective eyewear. Display warning signs and restrict access to operatory'
        },
        {
          heading: 'Environmental Safety',
          text: 'Use high-volume suction to remove laser plume (may contain infectious/carcinogenic particles). Use high-filtration masks (0.1 μm); regular masks are insufficient'
        },
        {
          heading: 'Equipment Maintenance',
          text: 'Maintain laser device to prevent unintended activation'
        }
      ]
    },

    // Slide 45 - Contraindications
    {
      type: 'content',
      title: 'Contraindications of Laser Therapy',
      items: [
        {
          heading: 'Medical Conditions',
          text: 'Pacemaker patients → avoid or use with caution. Pregnancy → avoid laser on uterine region. History of arrhythmia or chest pain → avoid'
        },
        {
          heading: 'Specific Conditions',
          text: 'Epileptic patients → avoid if frequency <800Hz. Avoid glands (e.g., thyroid) and tumorous tissues'
        },
        {
          heading: 'Photosensitivity',
          text: 'Lupus or patients sensitive to light → laser therapy forbidden'
        }
      ]
    },

    // Slide 46 - Benefits & Drawbacks
    {
      type: 'split',
      title: 'Benefits & Limitations',
      left: {
        heading: 'Benefits of Dental Lasers',
        points: [
          'Precision & selectivity',
          'Bacterial control',
          'Hemostasis (seals vessels)',
          'Postoperative comfort',
          'No smear layer on hard tissue',
          'Targets caries selectively'
        ]
      },
      right: {
        heading: 'Drawbacks / Limitations',
        points: [
          'Expensive equipment',
          'Requires specialized training',
          'Modified clinical techniques needed',
          'Risk of overheating and air embolism',
          'Cannot remove metallic restorations',
          'No single wavelength for all conditions'
        ]
      }
    },

    // Slide 47 - Current & Future
    {
      type: 'content',
      title: 'Current Applications & Future Advancements',
      items: [
        {
          heading: 'Current Applications',
          text: 'Most lasers used for soft-tissue procedures. Erbium and 9.3-μm CO₂ lasers suitable for teeth and bone. Photobiomodulation & photoactivated disinfection promising'
        },
        {
          heading: 'Future Diagnostics',
          text: 'Optical coherence tomography (3D imaging). Laser Doppler (inflammation assessment)'
        },
        {
          heading: 'Therapeutic Innovations',
          text: 'Selective calculus removal, enamel strengthening. Removal of separated instruments. Safer fiber-post removal. Accelerated root development in immature teeth'
        }
      ]
    },

    // Slide 48 - Femtosecond Laser
    {
      type: 'content',
      title: 'Femtosecond Laser',
      subtitle: 'The Future of Precision Dentistry',
      items: [
        {
          heading: 'Why Notable',
          text: 'Precise enamel & dentin ablation with minimal thermal damage. Ultrafast pulse duration (10⁻¹⁵s) → "cold ablation". Surface ideal for bonding & minimally invasive restorations'
        },
        {
          heading: 'Limitations',
          text: 'High cost, large size, limited in vivo studies'
        }
      ]
    },

    // Slide 49 - Conclusion
    {
      type: 'conclusion',
      title: 'Conclusion',
      points: [
        'Lasers have revolutionized modern dentistry',
        'Offer precision, minimal invasiveness, and improved patient comfort',
        'Wide range of applications from diagnostics to complex surgeries',
        'Continuous technological advancement promises even better outcomes',
        'Proper training and safety protocols are essential',
        'The future of dentistry is bright with laser technology'
      ]
    },

    // Slide 50 - Thank You
    {
      type: 'thankyou',
      title: 'Thank You',
      subtitle: 'Questions & Discussion',
      presenter: 'Presented by Group C'
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide(currentSlide + 1);
        setIsTransitioning(false);
      }, 300);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentSlide(currentSlide - 1);
        setIsTransitioning(false);
      }, 300);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const renderSlide = (slide) => {
    switch (slide.type) {
      case 'title':
        return (
          <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-dental-blue via-dental-dark to-dental-teal text-white p-16">
            <div className="text-center space-y-8 max-w-5xl">
              <div className="space-y-4">
                <div className="inline-block px-6 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-inter font-medium tracking-wider">
                  CHAPTER 5
                </div>
                <h1 className="text-7xl font-poppins font-bold tracking-tight leading-tight">
                  {slide.title}
                </h1>
                <div className="w-32 h-1 bg-dental-teal mx-auto rounded-full"></div>
              </div>
              <p className="text-2xl font-inter font-light text-white/90">
                {slide.subtitle}
              </p>
              <p className="text-lg font-inter text-white/70 mt-12">
                {slide.presenter}
              </p>
            </div>
          </div>
        );

      case 'toc':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-dental-light to-white p-16">
            <h2 className="text-5xl font-poppins font-bold text-dental-dark mb-12">
              {slide.title}
            </h2>
            <div className="grid grid-cols-1 gap-6 flex-1">
              {slide.sections.map((section, idx) => (
                <div
                  key={idx}
                  className={`${section.color} text-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer`}
                >
                  <div className="flex items-center space-x-6">
                    <div className="text-5xl font-poppins font-bold opacity-50">
                      {section.number}
                    </div>
                    <div className="text-2xl font-poppins font-semibold">
                      {section.title}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'section':
        return (
          <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-dental-blue to-dental-teal text-white p-16">
            <div className="text-center space-y-6 max-w-4xl">
              <div className="text-8xl font-poppins font-bold opacity-20 mb-4">
                {slide.number}
              </div>
              <h2 className="text-6xl font-poppins font-bold leading-tight">
                {slide.title}
              </h2>
              <div className="w-24 h-1 bg-white mx-auto rounded-full"></div>
              <p className="text-2xl font-inter font-light text-white/90">
                {slide.subtitle}
              </p>
            </div>
          </div>
        );

      case 'content':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-white to-dental-light p-16">
            <div className="mb-8">
              <h2 className="text-5xl font-poppins font-bold text-dental-dark mb-2">
                {slide.title}
              </h2>
              {slide.subtitle && (
                <p className="text-xl font-inter text-dental-blue">
                  {slide.subtitle}
                </p>
              )}
            </div>
            <div className="space-y-6 flex-1">
              {slide.items.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border-l-4 border-dental-teal"
                >
                  <h3 className="text-2xl font-poppins font-semibold text-dental-dark mb-3">
                    {item.heading}
                  </h3>
                  <p className="text-lg font-inter text-gray-700 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'timeline':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-white to-dental-light p-16">
            <div className="mb-8">
              <h2 className="text-5xl font-poppins font-bold text-dental-dark mb-2">
                {slide.title}
              </h2>
              <p className="text-xl font-inter text-dental-blue">
                {slide.subtitle}
              </p>
            </div>
            <div className="space-y-6 flex-1">
              {slide.events.map((event, idx) => (
                <div key={idx} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-24 h-24 bg-dental-blue text-white rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-sm font-poppins font-bold text-center px-2">
                        {event.year}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1 bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                    <p className="text-xl font-inter text-gray-800">
                      {event.event}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'split':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-white to-dental-light p-16">
            <h2 className="text-5xl font-poppins font-bold text-dental-dark mb-12">
              {slide.title}
            </h2>
            <div className="grid grid-cols-2 gap-8 flex-1">
              <div className="bg-gradient-to-br from-dental-blue to-dental-dark text-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-3xl font-poppins font-bold mb-6">
                  {slide.left.heading}
                </h3>
                <ul className="space-y-4">
                  {slide.left.points.map((point, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <span className="text-dental-teal text-2xl flex-shrink-0">•</span>
                      <span className="text-lg font-inter leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gradient-to-br from-dental-teal to-dental-blue text-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-3xl font-poppins font-bold mb-6">
                  {slide.right.heading}
                </h3>
                <ul className="space-y-4">
                  {slide.right.points.map((point, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <span className="text-white text-2xl flex-shrink-0">•</span>
                      <span className="text-lg font-inter leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );

      case 'laser-type':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-white to-dental-light p-16">
            <div className="bg-gradient-to-r from-dental-blue to-dental-teal text-white p-8 rounded-2xl shadow-xl mb-8">
              <h2 className="text-5xl font-poppins font-bold mb-3">
                {slide.title}
              </h2>
              <p className="text-2xl font-inter font-light">
                Wavelength: {slide.wavelength}
              </p>
            </div>
            <div className="space-y-6 flex-1">
              <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-dental-blue">
                <p className="text-xl font-inter text-gray-800">
                  {slide.description}
                </p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <h3 className="text-2xl font-poppins font-semibold text-dental-dark mb-4">
                  Clinical Uses
                </h3>
                <ul className="space-y-3">
                  {slide.uses.map((use, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <span className="text-dental-teal text-xl flex-shrink-0">✓</span>
                      <span className="text-lg font-inter text-gray-700">{use}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {slide.risks && (
                <div className="bg-red-50 p-6 rounded-xl shadow-md border-l-4 border-red-500">
                  <h3 className="text-xl font-poppins font-semibold text-red-800 mb-2">
                    Risks
                  </h3>
                  <p className="text-lg font-inter text-red-700">{slide.risks}</p>
                </div>
              )}
              {slide.note && (
                <div className="bg-blue-50 p-6 rounded-xl shadow-md border-l-4 border-blue-500">
                  <h3 className="text-xl font-poppins font-semibold text-blue-800 mb-2">
                    Note
                  </h3>
                  <p className="text-lg font-inter text-blue-700">{slide.note}</p>
                </div>
              )}
            </div>
          </div>
        );

      case 'conclusion':
        return (
          <div className="flex flex-col h-full bg-gradient-to-br from-dental-light to-white p-16">
            <h2 className="text-5xl font-poppins font-bold text-dental-dark mb-12">
              {slide.title}
            </h2>
            <div className="grid grid-cols-2 gap-6 flex-1">
              {slide.points.map((point, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-dental-blue to-dental-teal text-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 flex items-center"
                >
                  <div className="flex items-start space-x-4">
                    <span className="text-3xl font-poppins font-bold opacity-50">
                      {idx + 1}
                    </span>
                    <p className="text-lg font-inter leading-relaxed">
                      {point}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'thankyou':
        return (
          <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-dental-teal via-dental-blue to-dental-dark text-white p-16">
            <div className="text-center space-y-8 max-w-4xl">
              <h1 className="text-7xl font-poppins font-bold tracking-tight">
                {slide.title}
              </h1>
              <div className="w-32 h-1 bg-white mx-auto rounded-full"></div>
              <p className="text-3xl font-inter font-light text-white/90">
                {slide.subtitle}
              </p>
              <p className="text-xl font-inter text-white/70 mt-12">
                {slide.presenter}
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gray-900">
      {/* Slide Content */}
      <div
        className={`w-full h-full transition-opacity duration-300 ${
          isTransitioning ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {renderSlide(slides[currentSlide])}
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-6 bg-white/90 backdrop-blur-sm px-8 py-4 rounded-full shadow-2xl">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className={`px-6 py-2 rounded-full font-inter font-medium transition-all duration-300 ${
            currentSlide === 0
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-dental-blue text-white hover:bg-dental-dark hover:shadow-lg'
          }`}
        >
          Previous
        </button>
        
        <div className="flex items-center space-x-3">
          <span className="text-2xl font-poppins font-bold text-dental-blue">
            {currentSlide + 1}
          </span>
          <span className="text-gray-400 font-inter">/</span>
          <span className="text-lg font-inter text-gray-600">
            {slides.length}
          </span>
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className={`px-6 py-2 rounded-full font-inter font-medium transition-all duration-300 ${
            currentSlide === slides.length - 1
              ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
              : 'bg-dental-teal text-white hover:bg-dental-blue hover:shadow-lg'
          }`}
        >
          Next
        </button>
      </div>

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gray-200">
        <div
          className="h-full bg-gradient-to-r from-dental-blue to-dental-teal transition-all duration-300"
          style={{ width: `${((currentSlide + 1) / slides.length) * 100}%` }}
        ></div>
      </div>

      {/* Keyboard Hint */}
      <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg">
        <p className="text-sm font-inter text-gray-600">
          Use <span className="font-semibold text-dental-blue">← →</span> or <span className="font-semibold text-dental-blue">Space</span> to navigate
        </p>
      </div>
    </div>
  );
}

export default App;
