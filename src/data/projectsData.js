import projectSunset from "../assets/project-sunset.jpg";
import projectSunsetDetailed from "../assets/project-sunset-detailed.jpg";
import projectResidential from "../assets/project-residential.jpg";
import projectNight from "../assets/project-night.jpg";

export const projectsData = [
  {
    id: 1,
    title: "Mogadishu Seafront Villa",
    titleSo: "Guri-villa oo Muqdisho ku yaalla",
    category: "Residential",
    categorySo: "Guryaha",
    year: "2025",
    location: "Abdiaziz District, Mogadishu",
    locationSo: "Degmada Cabdicasiis, Muqdisho",
    status: "Completed",
    client: "Private Investor",
    desc: "A premium 3-story luxury residential villa overlooking the Indian Ocean, engineered with salt-water resistant materials and solar energy systems.",
    descSo: "Villa guri oo dabaqyo leh oo qurux badan oo fiirinaya Badweynta Hindiya, oo lagu dhisay qalab u adkaysta biyaha cusbada leh iyo nidaamka tamarta qorraxda.",
    scope: [
      "Custom structural engineering for sandy coastal environments",
      "End-to-end design and building phases",
      "High-end interior and exterior finishing including custom marble flooring",
      "Salt-spray proof facade claddings and double-glazed tempered windows"
    ],
    scopeSo: [
      "Injineernimada qaab-dhismeedka gaarka ah ee goobaha xeebta ee ciidda leh",
      "Marxaladaha naqshadaynta iyo dhismaha oo dhammaystiran",
      "Dhammaystirka gudaha iyo dibadda oo tayo sare leh oo ay ku jiraan dabaqyo marmar ah",
      "Claddings facade u adkaysta biyaha badda iyo daaqado laba-lakab ah oo adag"
    ],
    gallery: [
      projectResidential,
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 2,
    title: "Waaberi Commercial Tower",
    titleSo: "Dabaqa Ganacsiga ee Waaberi",
    category: "Commercial",
    categorySo: "Ganacsiga",
    year: "2026",
    location: "Makkah Al Mukarramah Avenue, Mogadishu",
    locationSo: "Waddada Maka Al Mukarama, Muqdisho",
    status: "In Progress",
    client: "Tarkiib Properties LLC",
    desc: "A modern 8-story corporate office building featuring a glass curtain wall, integrated high-speed elevator systems, and solar power integration.",
    descSo: "Dhisme xafiis ganacsi oo casri ah oo 8-dabaq ah oo leh derbiyo galaas ah, wiishash dheereeya, iyo tamar cadceed oo ku dhex jirta.",
    scope: [
      "Cast-in-place reinforced concrete structural frame",
      "Custom glass facade installation (curtain wall system)",
      "HVAC central cooling routing and energy-efficient ducting",
      "Multi-story underground parking garage excavation"
    ],
    scopeSo: [
      "Qaab-dhismeedka shubka ah ee la xoojiyay",
      "Ku rakibidda facade-ka galaaska ee gaarka ah (curtain wall)",
      "Habaynta qaboojiyaha dhexe ee HVAC iyo tuubooyinka badbaadinaya tamarta",
      "Qodista goobta baabuurta la dhigto ee dhulka hoostiisa ah ee dabaqyada badan leh"
    ],
    gallery: [
      projectNight,
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1428360938659-ee7360b0144e?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 3,
    title: "Wadajir Apartment Complex",
    titleSo: "Dhismaha Guryaha ee Wadajir",
    category: "Residential",
    categorySo: "Guryaha",
    year: "2024",
    location: "Wadajir District, Mogadishu",
    locationSo: "Degmada Wadajir, Muqdisho",
    status: "Completed",
    client: "Somali Housing Corporation",
    desc: "A premium 24-unit mixed residential development offering high-quality, secure family living space with modern utility configurations.",
    descSo: "Guryo isku dhafan oo ka kooban 24 unug oo bixiya nolol qoys oo tayo leh, ammaan ah iyo adeegyo casri ah.",
    scope: [
      "Reinforced concrete structural shell and blockwork partitions",
      "Acoustic insulation between apartment partitions",
      "Installation of standard water treatment and collection storage tanks",
      "Premium exterior finishing and secure perimeter wall configuration"
    ],
    scopeSo: [
      "Derbiyada shubka ah ee la xoojiyay iyo qaybaha blocks-ka",
      "Ningax dhawaqa u dhexeeya guryaha dabaqyada",
      "Rakibida haamaha daawaynta biyaha iyo kaydinta biyaha caadiga ah",
      "Dhammaystirka dibadda ee tayada leh iyo dhisidda deyrka amniga ee wareegsan"
    ],
    gallery: [
      projectSunset,
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 4,
    title: "Makkah Al Mukarramah Road Drainage Upgrade",
    titleSo: "Cusboonaysiinta Bullaacadaha Waddada Maka Al Mukarama",
    category: "Infrastructure",
    categorySo: "Kaabayaasha Dhaqaalaha",
    year: "2025",
    location: "Mogadishu Highway, Somalia",
    locationSo: "Jidka Weyn ee Muqdisho, Soomaaliya",
    status: "Completed",
    client: "Mogadishu Municipality",
    desc: "A civil engineering project comprising a 2.5 km stormwater drainage network, reinforced concrete channels, and utility trenching to prevent flooding.",
    descSo: "Mashruuc injineernimo madani ah oo ka kooban shabakad bullaacadeed oo 2.5 km ah, marinnada shubka ah ee concrete-ka ah, iyo qodista tuubooyinka si looga hortago daadadka.",
    scope: [
      "Topographical survey and hydraulic flow modeling",
      "Excavation and cast-in-place concrete box culverts",
      "Re-paving of affected roadway sections with high-durability asphalt",
      "Utility relocation management (telecom and water mains)"
    ],
    scopeSo: [
      "Sahan dhuleed iyo naqshadaynta socodka biyaha",
      "Qodista iyo sameynta marinnada shubka ah ee concrete box culverts",
      "Dib-u-laameynta qaybaha waddooyinka ee waxyeeloobay oo daamur tayo leh lagu shubay",
      "Maamulista wareejinta korontada, biyaha iyo isgaarsiinta"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 5,
    title: "Hamar Weyne Retail Facade Renovation",
    titleSo: "Dayactirka Facade-ka Ganacsiga ee Xamar Weyne",
    category: "Renovation",
    categorySo: "Cilad-bixinta & Dayactirka",
    year: "2025",
    location: "Hamar Weyne District, Mogadishu",
    locationSo: "Degmada Xamar Weyne, Muqdisho",
    status: "Completed",
    client: "Retail Property Management Group",
    desc: "Complete visual and structural transformation of a historical commercial facade, blending modern architectural paneling with classical local aesthetics.",
    descSo: "Isbeddel qaab-dhismeed iyo muuqaal ah ee facade ganacsi oo taariikhi ah, iyadoo la isku darayo naqshado casri ah iyo qurux maxali ah.",
    scope: [
      "Structural facade assessment and load mitigation",
      "Installation of lightweight aluminum composite panel (ACP) claddings",
      "Modern shopfront security glazing and energy-efficient LED signage integration",
      "Restoration of historic masonry accents"
    ],
    scopeSo: [
      "Qiimeynta qaab-dhismeedka facade-ka iyo yaraynta culayska dhismaha",
      "Ku rakibidda baalayaasha aluminiyamka composite panel (ACP) ee fudud",
      "Galaasyada amniga ee dukaamada iyo isku-dhafka calaamadaha LED ee badbaadinaya tamarta",
      "Soo celinta quruxdii hore ee derbiyada taariikhiga ah"
    ],
    gallery: [
      projectSunsetDetailed,
      "https://images.unsplash.com/photo-1581094288338-2314dddb7ecc?auto=format&fit=crop&w=800&q=80"
    ]
  },
  {
    id: 6,
    title: "Hodan Logistics Center",
    titleSo: "Xarunta Saadka ee Hodan",
    category: "Commercial",
    categorySo: "Ganacsiga",
    year: "2026",
    location: "Hodan District, Mogadishu",
    locationSo: "Degmada Hodan, Muqdisho",
    status: "In Progress",
    client: "Global Cargo East Africa",
    desc: "A heavy-duty warehouse and distribution hub with reinforced floor slabs to handle massive freight loads and dynamic forklift movements.",
    descSo: "Xarun bakhaar iyo qaybinta xamuulka oo culus oo leh dabaqyo shub ah oo la xoojiyay si loo maareeyo miisaanka weyn iyo dhaqdhaqaaqa wiishka forklift-ka.",
    scope: [
      "Pre-engineered steel building (PEB) design and erection",
      "Super-flat reinforced concrete floor slab with hardener treatment",
      "Custom loading dock levellers and automatic roll-up doors",
      "Solar array rooftop integration and high-lumen industrial LED setups"
    ],
    scopeSo: [
      "Naqshadaynta iyo dhisidda dhismo bir ah (PEB)",
      "Dabaq concrete ah oo aad u siman oo leh daaweynta adkaynta",
      "Qalabka wiishka lagu shubayo alaabta ee gaarka ah iyo albaabada otomaatiga ah ee kor u kaca",
      "Isku-dhafka tamarta qorraxda ee saqafka sare iyo nalalka LED-ka ee warshadaha ee waxtarka sare leh"
    ],
    gallery: [
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80"
    ]
  }
];
