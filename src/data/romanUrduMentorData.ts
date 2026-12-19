export interface RomanUrduSubTopicNote {
  explainerNote: string;
  flashcardTip: string;
  rubricTip: string;
}

export const ROMAN_URDU_SUBTOPICS: Record<string, RomanUrduSubTopicNote> = {
  // Element 1
  '1.1': {
    explainerNote:
      'Bhai seedhi si baat hai: HSE manage karne ki 3 wajoohaat hain — Moral (insaniyat: kisi ka bap ya bhai ghar wapis na jaye to kitna dukh hota hai), Legal (qanoon: jurmana, jail aur Prohibition Notice), aur Financial (paisa: shutdown aur lost contract se business doob sakta hai).',
    flashcardTip:
      'Yaad rakhne ka shortcut: "M-L-F" (Moral, Legal, Financial) — har GIC1 Task 1 mein teeno alag heading bana kar scenario ka waqia likhein.',
    rubricTip:
      'Sirf "moral means duty of care" likhne se mark nahi milta. Scenario ke zakhmi worker ka naam aur cancelled contract ki rakam lazmi jorein.',
  },
  '1.2': {
    explainerNote:
      'Accident ka kharcha iceberg (barf ke pahar) ki tarah hota hai. Insurance sirf upar wale chhote hisse (direct insured costs) ko cover karti hai. Neeche chhupe bare nuqsanat — production rukna, retraining, client ka naraz hona, aur fines — sab company apni jeb se bharti hai.',
    flashcardTip:
      'Insured = chhota hissa (EL claim, building repair). Uninsured = bada hissa (fines, downtime, lost reputation).',
    rubricTip:
      'Exam mein examiner puchta hai "why insurance won’t save the company". Criminal fines aur lost contracts ko UNINSURED zaroor likhein.',
  },
  '1.3': {
    explainerNote:
      'ILO Convention C155 ek international agreement hai jo mulkon aur employers ko farz deta hai ke safe workplace, machinery, aur training dein. Workers ka bhi farz hai ke apni safety ka khayal rakhein, PPE pehnein aur khatra foran report karein.',
    flashcardTip:
      'C155 = legally binding framework (Article 16 employer duties, Article 19 worker duties). R164 = extra detailed guidance.',
    rubricTip:
      'Employer aur Worker duties mix na karein. Dono ki alag list banayein aur scenario mein jo rule toota hai usse link karein.',
  },
  '1.4': {
    explainerNote:
      'Agar aap bahar se contractor bulate hain to zimmedari khatam nahi hoti! Hiring se pehle unka safety policy, insurance, accident record, aur RAMS check karna lazmi hai. Site par aate hi induction dein aur kaam monitor karein.',
    flashcardTip:
      'Contractor control ke 5 steps: Select (check RAMS/policy) → Induct → Coordinate → Monitor → Review.',
    rubricTip:
      'Sirf "give them induction" kaafi nahi — pre-qualification checks aur Permit-to-Work oversight bhi marks dilaati hai.',
  },

  // Element 2
  '2.1': {
    explainerNote:
      'ISO 45001 aur ILO-OSH 2001 dono "PDCA" cycle par chalte hain: Plan (soch kar policy aur target banayein), Do (plan par amal karein), Check (audit/inspection karein), Act (galtiyan theek karein aur system behtar banayein).',
    flashcardTip:
      'PDCA ko ghar ke budget ya road trip ki tarah sochein: Plan → Do → Check → Act (continuous improvement).',
    rubricTip:
      'Jab scenario mein company ne audit na kiya ho ya lessons na seekhe hon, to seedha batayein ke PDCA ka Check/Act hissa toot chuka hai.',
  },
  '2.2': {
    explainerNote:
      'Health & Safety Policy ke 3 lazmi hisse hote hain: (1) Statement of Intent — maalik ka wada aur signature; (2) Organisation — kis ka kya role hai (who does what); (3) Arrangements — practical kaam kaise honge (how we do it, e.g., forklift, fire, PTW).',
    flashcardTip:
      '3 Parts = Intent (WHAT/WHY + CEO sign) · Organisation (WHO) · Arrangements (HOW).',
    rubricTip:
      'Policy par purane director ka sign hona ya generic office text hona scenario mein hamesha red flag hota hai — isay exact date ke saath cite karein.',
  },
  '2.3': {
    explainerNote:
      'Sirf ye kehna ke "safety behtar karo" bekaar target hai. Target hamesha SMART hona chahiye taake pata chale ke kaam kab, kis ne aur kitna karna hai.',
    flashcardTip:
      'SMART: Specific · Measurable · Achievable · Realistic/Relevant · Time-bound.',
    rubricTip:
      'Exam mein vague target ko sudhar kar ek mukammal SMART objective likh kar dikhayein (number + percentage + deadline ke saath).',
  },

  // Element 3
  '3.1': {
    explainerNote:
      'Safety culture ka matlab hai "jab boss nahi dekh raha hota, tab workers kaise kaam karte hain." Bonus ki laalach ya blame culture ki wajah se log near misses chhupa lete hain. Human factors 3 groups mein bantay hain: Organisational, Job, aur Individual.',
    flashcardTip:
      'O-J-I Yaad rakhein: Organisational (company culture/budget), Job (design/tools), Individual (skills/attitude/fatigue).',
    rubricTip:
      'Culture indicators mein incident rates, staff turnover, worker complaints aur bonus schemes ko direct scenario quotes ke saath likhein.',
  },
  '3.2': {
    explainerNote:
      'Risk Assessment 5 simple steps mein hota hai: Hazard dhoondein → Kaun mutasir hoga → Evaluate risk (L×S) aur controls lagayein → Record karein → Review karein. SREDIM job ko tod kar safe tareeqa banane (SSOW) ka formula hai.',
    flashcardTip:
      'SREDIM: Select · Record · Evaluate · Develop · Implement · Monitor.',
    rubricTip:
      'Hazard (khatra, e.g., gila farsh) aur Risk (chot ka imkaan + shiddat) ka farq hamesha saaf rakhein.',
  },
  '3.3': {
    explainerNote:
      'Khatra control karne ki tartib (ERICPD) ahem hai: Pehle khatra khatam karne ki koshish karein, phir chhota/substitute karein, phir guard lagayein. PPE hamesha AAKHRI choice hai kyunki agar worker PPE na pehne to zero protection reh jati hai.',
    flashcardTip:
      'ERICPD: Eliminate · Reduce · Isolate · Control · PPE · Discipline.',
    rubricTip:
      'IG2 aur IG1 dono mein agar aap sirf PPE likhein to examiner marks kaat leta hai! Hamesha upar wale controls pehle likhein.',
  },
  '3.4': {
    explainerNote:
      'Permit-to-Work (PTW) ko air traffic control ki clearance samjhein — high-risk kaam (hot work, confined space, high voltage) ke liye likhit ijazat. Iske 4 sections lazmi hain: Issue, Receipt, Clearance, aur Cancellation.',
    flashcardTip:
      '4 Sections: Issue (manager ijazat) → Receipt (worker sign) → Clearance (kaam khatam/area safe) → Cancellation (permit band).',
    rubricTip:
      'Exam mein "hot work permit" likhna kaafi nahi; batayein ke gas test, fire watch, extinguisher, aur sign-off kaun sa section miss hua.',
  },
  '3.5': {
    explainerNote:
      'Emergency procedures aur First Aid ka maqsad zindagi bachana aur nuqsan rokna hai. First Aid ke "3 Ps" hamesha zehan mein rakhein: Preserve life, Prevent deterioration, Promote recovery.',
    flashcardTip:
      '3 Ps = Preserve life · Prevent worsening · Promote recovery (exact order).',
    rubricTip:
      'First-aider ki tadaad sirf employees dekh kar nahi, balke shifts, holidays, lone working aur hazard level dekh kar tay hoti hai.',
  },

  // Element 4
  '4.1': {
    explainerNote:
      'Monitoring 2 tarah ki hoti hai: Active (Proactive) — hadsa hone se PEHLE check karna (inspections, audits, health surveillance). Reactive — hadsa hone KE BAAD ginti karna (accident logs, near misses, enforcement notices).',
    flashcardTip:
      'Active = Before the accident (lagaye hue checks). Reactive = After the accident (baad ka data).',
    rubricTip:
      'Sirf "zero accidents" ko acha score samajhna badi galti hai — is se under-reporting chhup jati hai. Active + Reactive dono mix hone chahiye.',
  },
  '4.2': {
    explainerNote:
      'Incident investigation ka maqsad kisi ko saza dena nahi, balke ASLI wajah (Root cause) dhoond kar dubara hadsa rokna hai. Iske 4 steps: Gather info → Analyse → Identify controls → Plan & implement actions.',
    flashcardTip:
      'Immediate cause = seedhi galti (oil spill). Root cause = system ki kamzori (maintenance schedule aur training missing).',
    rubricTip:
      '"Worker careless tha" root cause nahi hota! Hamesha management system ki kami (policy, training, supervision) dhoondein.',
  },
  '4.3': {
    explainerNote:
      'Audit pure H&S system ka detailed test hota hai (3 evidence streams: documents, site observations, aur worker interviews). Internal audit apna banda karta hai (sasta, site jaanta hai par bias ho sakta hai); External audit bahar ka expert karta hai (unbiased, magar mehenga).',
    flashcardTip:
      'Triangulation yaad rakhein: Documents + Interviews + Observations = sach saamne aata hai.',
    rubricTip:
      'Scenario mein agar managers khud galti chhupa rahe hon to Internal audit bekaar hai — External audit ko justify karein.',
  },

  // Element 5
  '5.1': {
    explainerNote:
      'Shor (Noise) se sunnay ki taqat (NIHL) hamesha ke liye ja sakti hai. NEBOSH ke 3 magic numbers rat lein: 80 dB(A) Lower EAV (info + option earmuffs), 85 dB(A) Upper EAV (mandatory hearing protection zone + audiometry), 87 dB(A) ELV (kabhi cross nahi karna).',
    flashcardTip:
      '80 (Offer) · 85 (Mandatory + Zone + Health check) · 87 (Hard Limit — with PPE!).',
    rubricTip:
      'IG2 aur Vault questions mein exact dB(A) numbers + Peak values (135/137/140 dB(C)) likhne se seedhe technical marks milte hain.',
  },
  '5.2': {
    explainerNote:
      'Hilnay wali machines (drills, grinders = HAV) aur gaariyan (forklifts = WBV) se blood vessels aur kamar ko shadeed nuqsan hota hai. HAV limits: 2.5 EAV / 5.0 ELV m/s². WBV limits: 0.5 EAV / 1.15 ELV m/s².',
    flashcardTip:
      'HAV = Haath (2.5 / 5.0 m/s²). WBV = Body/Forklift (0.5 / 1.15 m/s²).',
    rubricTip:
      'Job rotation, trigger-time limit aur anti-vibration damped tools ko control measures mein zaroor shamil karein.',
  },
  '5.3': {
    explainerNote:
      'Ionising radiation (X-ray, gamma) body ke cells/DNA ko direct todti hai (ALARA + Time, Distance, Shielding). Non-ionising (UV welding arc, lasers, dhoop) aankhon aur jild ko jalati hai.',
    flashcardTip:
      'Protection formula: T-D-S (Time kam, Distance zyada, Shielding mazboot).',
    rubricTip:
      'Welding arc UV se "arc eye" aur skin burns hotay hain — curtains, screens aur auto-darkening helmets mention karein.',
  },
  '5.4': {
    explainerNote:
      'Dimaghi dabao (Stress) bhi real workplace hazard hai! HSE ke 6 Stress Management Standards yaad rakhein: Demands, Control, Support, Relationships, Role, Change. Violence aur nashay (substance abuse) se bhi safety-critical galti ho sakti hai.',
    flashcardTip:
      '6 Stress Standards = D-C-S-R-R-C (Demands, Control, Support, Relationships, Role, Change).',
    rubricTip:
      'Sirf "tell staff to relax" valid control nahi — workload balance, flexible support, aur clear role boundaries likhein.',
  },

  // Element 6
  '6.1': {
    explainerNote:
      'WRULDs (kalai, kandhay aur gardan ka dard) bar-bar ek hi movement, awkward posture ya kharab desk setup (DSE) se hoti hain. Ergonomics ka matlab hai kaam ko insaan ke jism ke mutabiq fit karna.',
    flashcardTip:
      'Ergonomics = "Fit the job to the worker", na ke worker ko machine par zabardasti fit karein.',
    rubricTip:
      'Keyboard/monitor height, wrist rests, adjustable chairs aur micro-breaks ko controls mein likhein.',
  },
  '6.2': {
    explainerNote:
      'Manual handling (uthana, dhakelna, kheenchana) mein back injury ka sabse bada khatra hota hai. Assessment ka golden formula hai "TILE": Task, Individual, Load, Environment.',
    flashcardTip:
      'TILE = Task (jhukna/mudna), Individual (taqat/age/training), Load (wazan/grip/hot), Environment (andhera/slippery/stairs).',
    rubricTip:
      'Control hierarchy: Pehle lift ELIMINATE karein (forklift/hoist), phir Load chhota karein, phir safe lifting technique aur team lift.',
  },
  '6.3': {
    explainerNote:
      'Forklift, pallet truck, aur hoist se insan ki mehnat kam hoti hai, magar inke khud ke khatre hain — load girna, ulajhna, ya reversing impact. Pre-use checks aur trained operator lazmi hain.',
    flashcardTip:
      'LOLER yaad rakhein: Insaan uthane wale equipment = 6 mahine; aam load uthane wale = 12 mahine examination.',
    rubricTip:
      'Manual handling ko replace karke mechanical aid likhne ke saath uska LOLER check aur pedestrian separation bhi zaroor batayein.',
  },

  // Element 7
  '7.1': {
    explainerNote:
      'Chemicals 4 tareeqon se jism mein ghuste hain: Inhalation (saans — sabse aam!), Ingestion (muh se), Absorption (jild se), aur Injection (suyi/sharp se). Acute effect foran hota hai (e.g., burn/faint); Chronic mahinon-saalon baad (e.g., cancer/asthma).',
    flashcardTip:
      '4 Routes = I-I-A-I (Inhalation, Ingestion, Absorption, Injection). Acute = Achanak; Chronic = Aahista/lambe waqt baad.',
    rubricTip:
      'Hamesha batayein ke chemical kis form mein hai (dust, vapour, fume, mist) aur kis route se worker ko nuqsan de raha hai.',
  },
  '7.2': {
    explainerNote:
      'Workplace Exposure Limit (WEL) wo maximum chemical miqdaar hai jo hawa mein allow hoti hai (8-hr TWA ya 15-min STEL). Isay COSHH assessment ke zariye check aur control kiya jata hai.',
    flashcardTip:
      'SDS (Safety Data Sheet) mein 16 sections hote hain — chemical handling se pehle section 4, 7, 8 zaroor dekhein.',
    rubricTip:
      'Paper dust mask chemical vapours/fumes ko NAHI rokta! Vapour ke liye LEV extraction aur sahi cartridge/air-fed RPE chahiye.',
  },
  '7.3': {
    explainerNote:
      'Asbestos (saans ki bimari/mesothelioma), Legionella (paani ke 20–45°C temperature mein bacteria — thanda <20°C aur garam >50/60°C rakhein!), aur Blood-Borne Viruses (sharps/needles) sab high-risk biological/mineral hazards hain.',
    flashcardTip:
      'Legionella growth zone = 20°C se 45°C (dead legs khatam karein aur flushing karein).',
    rubricTip:
      'Asbestos ko kabhi dry-sweep ya normal vacuum na karein — licensed contractor aur air monitoring zaroor cite karein.',
  },
  '7.4': {
    explainerNote:
      'Chemical control mein pehle zehreela chemical hata kar safe formula lagayein (Substitute), phir Local Exhaust Ventilation (LEV) se dhuwan source par hi kheench lein. LEV ka thorough test har 14 mahine mein lazmi hai!',
    flashcardTip:
      'LEV test = har 14 months (COSHH). Face-fit testing = tight-fitting RPE ke liye lazmi.',
    rubricTip:
      'RPE pehnane se pehle higher controls (LEV/enclosure) mention karein, warna examiner "PPE over-reliance" flag karega.',
  },

  // Element 8
  '8.1': {
    explainerNote:
      'Insan ko sehatmand aur focused rehne ke liye saaf washrooms, peene ka paani, ventilation, munasib roshni (lighting), aur comfortable temperature chahiye. Welfare facilities luxury nahi, qanooni haq hai.',
    flashcardTip:
      'Welfare = Toilets, Washing, Drinking water, Rest area, Changing rooms.',
    rubricTip:
      'Outdoor ya night shift workers ke liye warm rest room, lighting, aur safe hot/cold drinking water lazmi highlight karein.',
  },
  '8.2': {
    explainerNote:
      'Working at Height ki tartib hamesha yaad rakhein: (1) Avoid (neeche se kaam karein), (2) Prevent fall (guardrails/scaffolding/MEWP), (3) Mitigate fall (nets/airbags/harness). Ladder sirf short-duration light work ke liye hai (3 points of contact)!',
    flashcardTip:
      '3-Step WAH Hierarchy: Avoid → Prevent → Mitigate. Ladder ratio = 1 out : 4 up (75°).',
    rubricTip:
      'Guardrail height, toe-boards, weekly scaffold inspection aur fragile roof crawling boards ke points high marks dilaate hain.',
  },
  '8.3': {
    explainerNote:
      'Confined spaces (tank, pit, silo) mein oxygen kam hone ya zehreeli gas ka khatra hota hai — aam rescue karne jaane wala doosra aadmi bhi mar sakta hai! Permit, gas test, standby person aur pre-planned rescue lazmi hain. Lone workers ke liye check-in system aur panic alarm chahiye.',
    flashcardTip:
      'Golden Rule: Bina BA/rescue gear ke kabhi behosh sathi ko bachane pit mein na koodein!',
    rubricTip:
      'Confined space entry par non-entry tripod/harness aur atmospheric monitoring (O2, LEL, CO, H2S) zaroor likhein.',
  },
  '8.4': {
    explainerNote:
      'Slips & trips sabse zyada chote aur bade hadson ki wajah bante hain (spills, cables, uneven floor). Workplace transport mein hamesha gari aur paidal chalne walon ko physical steel barrier se alag rakhein — sirf yellow line kaafi nahi!',
    flashcardTip:
      'Safe site transport = Safe Site (segregation) + Safe Vehicle (alarms/lights) + Safe Driver (training/speed).',
    rubricTip:
      'One-way system, reversing spotters/blue-spot lights aur driving hours/fatigue management zaroor cover karein.',
  },

  // Element 9
  '9.1': {
    explainerNote:
      'Machines ke 5 mechanical hazards zehan mein bitha lein: Entanglement (baal/kapde phansna), Trapping/Drawing-in (do rollers ke beech), Impact, Contact/Cutting, aur Ejection (tukda ud kar aankh mein lagna).',
    flashcardTip:
      'Non-mechanical hazards = Noise, Vibration, Electricity, Radiation, Heat, Dust.',
    rubricTip:
      'Hamesha exact mechanism batayein (e.g., loose sleeve rotating shaft mein phans kar entanglement kar sakti hai).',
  },
  '9.2': {
    explainerNote:
      '4 main guards: Fixed (bolts/tool se khule — sabse mazboot), Interlocked (darwaza khulte hi machine band), Adjustable (chisel/saw ke liye), aur Trip device (light curtain / mat jo foran roke).',
    flashcardTip:
      'Fixed Guard = Hamesha pehla option (jab roz andar jaane ki zaroorat na ho).',
    rubricTip:
      'Agar workers guard bypass ya override kar rahe hon to interlocked tamper-resistant switches + supervision recommend karein.',
  },
  '9.3': {
    explainerNote:
      'Maintenance sabse khatarnak waqt hota hai kyunki guards utre hote hain. Lock-Out / Tag-Out (LOTO) ka matlab hai energy isolate karke apna tala (padlock) lagana taake koi galti se switch on na kar de.',
    flashcardTip:
      'LOTO = Isolate → Lock → Tag → Verify Zero Energy (test try!).',
    rubricTip:
      'Sirf warning tag lagana kaafi nahi! Physical padlock + stored energy release (hydraulic/air/spring) lazmi likhein.',
  },

  // Element 10
  '10.1': {
    explainerNote:
      'Aag jalne ke liye 3 cheezein chahiye (Fire Triangle): Fuel + Oxygen + Heat. In mein se ek bhi hata do to aag bujh jayegi. Aag 4 tareeqon se phailti hai: Conduction, Convection, Radiation, aur Direct Burning.',
    flashcardTip:
      'Bujhane ke 3 tareeqe: Starvation (fuel hatao), Smothering (oxygen roko), Cooling (heat kam karo).',
    rubricTip:
      'Hot work sparks aur open solvent drums ka jor scenario mein classic Fire Triangle question banata hai.',
  },
  '10.2': {
    explainerNote:
      'Fire classes yaad rakhein: Class A (lakdi/kagaz — Water/Foam), B (petrol/oil — Foam/CO2/Powder), C (gases — Powder), D (metals — Special M28/L2), F (cooking oil — Wet Chemical). Electrical par PAANI ya FOAM kabhi nahi dalna — CO2 use karein!',
    flashcardTip:
      'Colour Bands: Red (Water), Cream (Foam), Black (CO2), Blue (Powder), Yellow (Wet Chemical).',
    rubricTip:
      'CO2 extinguisher chalate waqt horn frost se jalta hai (freeze burn) aur chhote band kamre mein oxygen kam karta hai — ye point zaroor likhein.',
  },
  '10.3': {
    explainerNote:
      'Fire risk assessment mein 5 steps apply karein: ignition sources, fuel, log (especially disabled/visitors), escape routes (unlocked outward-opening doors!), aur fire drills/evacuation assembly point.',
    flashcardTip:
      'Means of Escape: Locked/blocked fire exit kabhi maaf nahi hota — panic bar aur illuminated signage zaroori.',
    rubricTip:
      'Disabled workers ke liye PEEP (Personal Emergency Evacuation Plan) aur fire wardens ka zikr marks pakke karta hai.',
  },

  // Element 11
  '11.1': {
    explainerNote:
      'Bijli (Electricity) nazar nahi aati magar 5 bade nuqsan deti hai: Electric Shock (heart stop!), Burns, Fire, Arcing (dhamaka/blast), aur Secondary Falls (jhatka lag kar ladder se girna).',
    flashcardTip:
      '50mA AC current bhi insaan ko jaan se maar sakta hai!',
    rubricTip:
      'Gila mahaul (wet/damp conditions) shock ka risk kai guna barha deta hai — resistance kam ho jati hai.',
  },
  '11.2': {
    explainerNote:
      'Bachaao ke 2 sabse ahem numbers: Outdoor/construction tools ke liye 110V CTE (sirf 55V to earth — buhat mehfooz!) aur socket par 30mA / 30ms RCD jo current leak hote hi milliseconds mein trip kar deta hai.',
    flashcardTip:
      '110V CTE (55V earth) + RCD 30mA / 30ms + Earthing + Double Insulation.',
    rubricTip:
      'Fuse ya MCB sirf OVERLOAD/fire se machine bachata hai — insaan ko shock se bachane ke liye RCD lazmi hai!',
  },
  '11.3': {
    explainerNote:
      'Portable Appliance Testing (PAT) mein 3 layers hain: User visual check (plug/cable har use se pehle), Formal visual inspection, aur Combined Inspection & Test (meter ke saath competent electrician).',
    flashcardTip:
      'Test frequency fixed nahi hoti — environment (construction site vs office) dekh kar tay hoti hai.',
    rubricTip:
      'Damaged lead ko tape laga kar chalana sakht mana hai — foran tag karke service se hata dein (Quarantine).',
  },
};

export const ROMAN_URDU_COMMAND_WORDS: Record<string, string> = {
  Identify:
    'Identify mein sirf seedha naam ya chhota point likhein — lambi kahani mat banayein, magar scenario ka exact waqia/naam zaroor likhein.',
  Outline:
    'Outline mein heading + 1 se 2 lines ki brief context likhein jo direct scenario ke naam, date ya equipment se juri ho.',
  Describe:
    'Describe mein step-by-step tafseel (picture ki tarah) likhein ke site par kya, kaise aur kis tartib mein hona chahiye.',
  Explain:
    'Explain mein "KYUN" aur "KAISE" (Cause → Effect) sabit karein — "is wajah se ye hua, jis se ye nuqsan hua."',
  Justify:
    'Justify mein mazboot daleel (Moral, Legal, Financial aur evidence) de kar apni recommendation ko defend karein.',
  Comment:
    'Comment mein apni expert raye dein — kya theek chal raha hai, kya ghalat hai aur uska nateeja kya hai.',
  Assess:
    'Assess mein khatre ya control ki taqat/kamzori ko tol kar faisla dein — kya kafi hai aur kya mazeed chahiye.',
  State:
    'State mein seedha, mukhtasar aur accurate fact likhein — bina lambi tafseel ke.',
};

export const ROMAN_URDU_IG2_PARTS: Record<1 | 2 | 3 | 4, string> = {
  1: 'Ustad Tip (Part 1): Company ka industry, workers ki tadaad, shift timings aur activities (~150–200 words) saaf likhein, aur Methodology (~200 words) mein workers se baat-cheet + ILO/HSE standards zaroor likhein. HARGIZ kisi ka asli naam (e.g., John, Ali) na likhein — hamesha Job Title (e.g., Warehouse Supervisor) likhein!',
  2: 'Ustad Tip (Part 2): Kam az kam 10 mukhtalif aur serious hazards 5+ categories mein likhein. Chhote-mote hazards (paper cut, stubbed toe) se AUTOMATIC REFERRAL ho sakta hai! Har hazard ko 5×5 = 25 rate na karein — realistic variation rakhein aur PPE ko akela control na chhorein.',
  3: 'Ustad Tip (Part 3): Apne Top 3 sabse khatarnak actions chunein. Har action ke liye teeno arguments — Moral (insani dard), Legal (ILO C155 / qanoon), aur Financial (downtime/fines/lost contract) — PLUS apni Likelihood × Severity rating ki wajah lazmi likhein.',
  4: 'Ustad Tip (Part 4): Sirf "next year review" likhna kaafi nahi! Early review triggers (accident, new machine, law change), workers tak baat pohanchane ke tareeqe (toolbox talks, noticeboard, induction) aur follow-up checks (inspections, LOLER/LEV logs) sab clear likhein.',
};

export const ROMAN_URDU_DASHBOARD_NOTE =
  'Salam! Roman Urdu Mentor ON hai. Official NEBOSH headings, qanoon ke naam aur legal numbers English mein hi rahenge taake aap exam mein exact terminology likh sakein — aur neeche har screen par Ustad ki asaan Urdu guide milegi. Pehle Syllabus Elements 1–4 mukammal karein, phir GIC1 Exam Simulator aur GIC2 Risk Assessment Builder mein practice karein!';

export const ROMAN_URDU_ELEMENTS: Record<string, string> = {
  'el-1':
    'Element 1 (Core Foundation): Is element se GIC1 exam mein hamesha Task 1–2 aate hain. Moral, Legal (ILO C155/R164), Financial (Direct vs Indirect costs), aur Contractor Management ko scenario quotes ke saath jorna seekhein.',
  'el-2':
    'Element 2 (Management System): PDCA cycle (Plan-Do-Check-Act), Policy ke 3 hisse (Intent, Organisation, Arrangements), aur SMART objectives exam mein bar-bar pooche jaate hain.',
  'el-3':
    'Element 3 (Risk & Culture): Ye sabse bada element hai! Safety culture, Human Factors (O-J-I), Risk Assessment (5 steps), ERICPD hierarchy, Permit-to-Work (4 sections) aur First Aid (3 Ps) ismein aate hain.',
  'el-4':
    'Element 4 (Check & Act): Active vs Reactive monitoring, Root Cause Incident Investigation (sirf "worker careless tha" mat likhein!), aur Internal vs External Audit ka farq lazmi samjhein.',
  'el-5':
    'Element 5 (Physical & Psychological Health): Noise (80/85/87 dB), HAV (2.5/5.0 m/s²), WBV (0.5/1.15 m/s²), Radiation (T-D-S) aur Stress ke 6 standards ke numbers bilkul pakke rat lein!',
  'el-6':
    'Element 6 (Musculoskeletal & Lifting): Ergonomics/DSE, Manual Handling ka formula TILE, aur Mechanical Lifting ke LOLER intervals (6 mahine people / 12 mahine goods) yaad rakhein.',
  'el-7':
    'Element 7 (Chemicals & COSHH): 4 entry routes (I-I-A-I), Acute vs Chronic, WEL, Asbestos, Legionella (20–45°C danger zone!) aur LEV ka 14-month thorough test exam favorite hain.',
  'el-8':
    'Element 8 (General Workplace): Welfare facilities, Working at Height (Avoid → Prevent → Mitigate, Ladder 1:4), Confined Spaces (gas test + rescue), aur Forklift/Pedestrian steel barrier segregation.',
  'el-9':
    'Element 9 (Work Equipment): Machinery ke 5 mechanical hazards, 4 types of guards (Fixed/Interlocked/Adjustable/Trip), aur maintenance ke dauran LOTO (Isolate-Lock-Tag-Verify).',
  'el-10':
    'Element 10 (Fire Safety): Fire Triangle, Classes A/B/C/D/F + colour bands (Red/Cream/Black/Blue/Yellow), Escape Routes (unlocked!), aur PEEP for disabled workers.',
  'el-11':
    'Element 11 (Electricity): 50mA bhi jaanlewa ho sakta hai! 110V CTE (55V earth), RCD 30mA/30ms (shock se insaan bachata hai), aur PAT testing ki 3 layers lazmi yaad rakhein.',
};

export const ROMAN_URDU_VAULT_TABS: Record<'limits' | 'acronyms' | 'signs' | 'fire' | 'checker', string> = {
  limits:
    'Ustad Tip (Legal Numbers): In numbers ko exam mein bilkul exact English units ke saath likhein — Noise 80/85/87 dB(A), HAV 2.5/5.0 m/s², WBV 0.5/1.15 m/s², RCD 30mA/30ms, LOLER 6/12 months, LEV 14 months!',
  acronyms:
    'Ustad Tip (Acronyms): Har acronym ko English headings bana kar exam mein likhein — PDCA, SMART, SREDIM, ERICPD, TILE, LOTO aur 3 Ps se answer clean aur high-scoring banta hai.',
  signs:
    'Ustad Tip (ISO 7010 Signs): Asaan trick yaad rakhein — Gol (Circle) = behaviour (Red = Mana/Stop, Blue = Lazmi/PPE), Tikon (Triangle) = Khatra/Warning, Chaukhor (Square) = Safe/First-Aid/Fire location.',
  fire:
    'Ustad Tip (Fire Classes): Bijli (Electrical) aur Cooking Oil (Class F) par PAANI (Water) hargiz mat daalein — jaan ja sakti hai! Live electrical ke liye Black band CO2 use karein.',
  checker:
    'Ustad Tip (Live Threshold Checker): Koi bhi site reading (dB, m/s², mA/ms) yahan daal kar foran dekhein ke legal limit cross hui hai ya nahi — IG2 Part 2 aur exam revision ke liye zabardast tool hai!',
};
