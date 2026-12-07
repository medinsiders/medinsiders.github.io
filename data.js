// Tracker entries, checked 15 Nov 2026. Sources: Pavan's own videos, Shorts and reels, plus the official ghc.gaims.org site for GHC 2026.
// A field set to null shows as "Not stated": never guess eligibility, pay or dates, add them only when an official source says so.
// short = a 2–3 word name for compact places. logo = file in img/org/ (from the organiser's own site); mono = letters shown when there is no logo; dark = logo is white, so it sits on a navy tile; fee = shown instead of pay (null hides it).
// intl:true puts an entry under "International" on its tracker page (types starting "US conference" go there on their own); everything else is listed under "India".
// To add an entry: copy one object, fill what is known, keep the rest null.
// deadline (YYYY-MM-DD) makes Open / Closing soon / Closed automatic. Optional: status ("open"|"closed") to set it by hand,
// applyText to override the "Apply by" line, perks (short chips) for extras like free workshops.
// Approved community submissions come from this Google Apps Script web app (see backend/Code.gs). Empty = form shows "opens soon".
window.OPP_API="https://script.google.com/macros/s/AKfycbz6WmT6rawYOV3C69JjY__-5GVbOzz_2qHyc-K2P3vcOpJYej3YcyFjLxcqGn7vwNNN/exec";
window.OPP={
internships:[
{name:"MedSRT-6",short:"MedSRT-6",logo:"img/org/ccmb.png",org:"CSIR-CCMB",place:"Hyderabad",type:"Research internship",
 who:"MBBS Phase II and Phase III Part 1",pay:"Free to attend · stipend not stated",dates:"7–19 Dec 2026",deadline:"2026-10-26",
 links:[{k:"yt",t:"Watch before applying",u:"https://www.youtube.com/watch?v=zbIxmXxqhow"},{k:"yt",t:"Short",u:"https://www.youtube.com/shorts/Gbpf2gtUzus"},{k:"ig",t:"Reel",u:"https://www.instagram.com/reel/DeqNGprko9j/"}]},
{name:"MedEngage Scholarship",short:"MedEngage",logo:"img/org/medengage.png",dark:true,org:"MedEngage",place:null,type:"Scholarship / research grant",
 who:"MBBS and PG (MD / MS / DNB)",pay:"₹30,000",dates:null,deadline:"2026-12-31",
 links:[{k:"ig",t:"Reel",u:"https://www.instagram.com/reel/DfR3f1SAXbM/"},{k:"yt",t:"Decoding MedEngage",u:"https://www.youtube.com/watch?v=Bwi1MsX2wLY"}]},
{name:"IISc MBBS / MPH Internship 2026",short:"IISc internship",logo:"img/org/iisc.jpg",org:"Indian Institute of Science",place:"Bengaluru",type:"Internship",
 who:null,pay:"₹35,000",dates:null,deadline:null,
 links:[{k:"yt",t:"SOPs and Q&A",u:"https://www.youtube.com/watch?v=rmHBwLoY-po"}]},

// Added 15 Nov 2026 after reading the organisers' own pages (shared first via the @medicaldora Instagram posts).
{name:"Summer Research Fellowship 2027",short:"Science Academies SRFP",logo:"img/org/ias.png",dark:true,org:"Indian Academy of Sciences · INSA · NASI",place:"Research institutions across India",type:"Research fellowship",
 about:"Hands-on research project under a scientist at a reputed institution, run jointly by the three science academies.",
 who:"MBBS 2nd, 3rd and 4th year (other UG years also listed) · 65% or more average in core subjects from Class X",
 pay:"Monthly fellowship plus train fare (amount not stated)",dates:"Two months in 2027",deadline:"2026-11-30",
 benefits:"Real research project and mentoring. Apply once only. You need one teacher for a recommendation.",checked:"2026-11-15",
 links:[{k:"web",t:"Official notice and apply",u:"https://webjapps.ias.ac.in/fellowship2027/application_instructions.jsp"}]},
{intl:true,name:"Amgen Scholars Program 2027",short:"Amgen Scholars",logo:"img/org/amgen.svg",org:"Amgen Foundation",place:"Host universities in Asia, Europe and North America",type:"Summer research programme",
 about:"Summer research programme at partner universities. Apply to the region you are eligible for.",
 who:"Undergraduates. The Asia programme is for students in Asia · whether Indian MBBS students qualify is not confirmed: check the Asia page",
 pay:null,dates:"Summer 2027",deadline:"2027-02-01",
 benefits:"Support varies by host university. Check each host's page.",checked:"2026-11-15",
 links:[{k:"web",t:"Official site",u:"https://amgenscholars.com/"}]}
],
conferences:[
{name:"Global Healthcare Conclave 2026",short:"GHC 2026",logo:"img/org/ghc.jpg",org:"GAIMS",place:"Bharat Mandapam, New Delhi",type:"Conference",
 who:"Registered delegates, researchers and policymakers",pay:"₹2,500 GAIMS Elite · ₹3,000 others",dates:"28–29 Nov 2026",deadline:null,
 status:"open",applyText:"Registration open · abstracts closed 10 Nov",
 perks:["2 free workshops","Workshop certificates"],
 links:[{k:"web",t:"Official site",u:"https://ghc.gaims.org/#ghc-timeline"}]},
{name:"Research poster competition",short:"Poster competition",logo:"img/org/aiims.png",fee:null,org:"AIIMS Nagpur · SYBS India",place:"Nagpur",type:"Poster competition",
 who:null,pay:"₹1.5 lakh for 1 poster · ₹30 lakh total prize pool",dates:null,deadline:null,
 links:[{k:"ig",t:"Reel",u:"https://www.instagram.com/reel/De9pXQWgWQl/"}]},

// US conferences with abstract calls. Every date below was read on the organiser's own page (see "checked" on each entry).
// status:"later" = abstracts not open yet (shows "Opens soon"). Weekly refresh: re-read each link, update the dates, change "checked".
{name:"ASCO Annual Meeting 2027",short:"ASCO 2027",logo:"img/org/asco.png",org:"American Society of Clinical Oncology",place:"McCormick Place, Chicago",type:"US conference · abstracts",
 about:"The yearly ASCO meeting. Abstracts report primary scientific data or clinical observations in oncology.",
 who:"Any oncology abstract with primary data or clinical observations · student rules not stated",pay:null,dates:"4–8 Jun 2027",deadline:"2027-01-26",
 applyText:"26 Jan 2027, 11:59 pm ET · results late March",checked:"2026-11-15",
 links:[{k:"web",t:"Official abstract page",u:"https://www.asco.org/annual-meeting"}]},
{name:"Digestive Disease Week (DDW) 2027",short:"DDW 2027",logo:"img/org/ddw.png",org:"AASLD · AGA · ASGE · SSAT",place:"Washington, D.C. and online",type:"US conference · abstracts",
 about:"Large gastroenterology, hepatology, endoscopy and GI-surgery meeting run by four societies.",
 who:"Not stated on the abstract page · a free DDW account is needed",pay:null,dates:"15–18 May 2027",deadline:"2026-12-02",
 applyText:"2 Dec 2026, 9 pm ET · late-breaking 10–17 Mar 2027",
 benefits:"Abstract awards and travel grants are offered. DDW 2026 abstracts were published in GIE and Gastroenterology supplements.",checked:"2026-12-07",
 links:[{k:"web",t:"Official abstract page",u:"https://ddw.org/abstracts"}]},
{name:"SGIM Annual Meeting 2027",short:"SGIM 2027",logo:"img/org/sgim.png",org:"Society of General Internal Medicine",place:"Seattle",type:"US conference · abstracts",
 about:"Internal-medicine meeting for scientific abstracts, clinical vignettes and innovations.",
 who:"Student is an author category · awards are for Associate Members (student, resident, fellow)",pay:null,dates:"5–8 May 2027",deadline:"2026-12-11",
 applyText:"11 Dec 2026, 11:59 pm ET",
 benefits:"Accepted abstracts appear in the JGIM online supplement. Mack Lipkin Sr. awards go to top Associate Member oral abstracts.",checked:"2026-12-07",
 links:[{k:"web",t:"Official abstract page",u:"https://annualmeeting.sgim.org/present/scientific-abstracts"}]},
{name:"ACP Internal Medicine Meeting 2027 · abstract competition",short:"ACP abstracts",logo:"img/org/acp.png",org:"American College of Physicians",place:"Los Angeles",type:"US conference · abstracts",
 about:"ACP's national abstract competitions, with a medical-student category.",
 who:"Active ACP Medical Student Members, residents, fellows-in-training and early-career physicians. ACP membership is required.",
 pay:"$45 per abstract · presenters must register (reduced trainee rates)",dates:"15–17 Apr 2027",deadline:"2026-11-19",
 applyText:"19 Nov 2026, 3 pm ET (extended)",
 benefits:"Top-scoring abstracts present on the podium or compete in the poster competition. Winners are told in early Feb 2027.",checked:"2026-12-07",
 links:[{k:"web",t:"Official abstract page",u:"https://acponline.org/abstracts"}]},
{name:"AACR Annual Meeting 2027",short:"AACR 2027",logo:"img/org/aacr.jpg",org:"American Association for Cancer Research",place:"Orange County Convention Center, Orlando",type:"US conference · abstracts",
 about:"Cancer-research meeting. Regular abstracts closed on 10 Nov; the late-breaking and clinical-trial call opened on 2 Dec.",
 who:"Late-breaking or clinical-trial data only · every coauthor needs a myAACR account",pay:null,dates:"Starts 2 Apr 2027",deadline:"2027-01-06",
 applyText:"6 Jan 2027, 11:59 pm ET · notifications 3 Feb 2027",
 benefits:"Scholar-in-Training travel award applications close 18 Nov (see AACR for who qualifies).",checked:"2026-12-07",
 links:[{k:"web",t:"Official key dates",u:"https://www.aacr.org/meeting/aacr-annual-meeting-2027/key-dates/"}]},
{name:"AAN Annual Meeting 2027 · late-breaking",short:"AAN 2027",logo:"img/org/aan.svg",org:"American Academy of Neurology",place:"Washington, DC and online",type:"US conference · abstracts",
 about:"Neurology meeting. Regular abstracts closed on 13 Oct; the late-breaking call is open.",
 who:"Work done after the October deadline · case reports are not accepted",
 pay:"Late-breaking fee: $175 members · $275 non-members · $25 students and trainees",dates:"1–5 May 2027",deadline:"2027-02-10",
 applyText:"10 Feb 2027, 11:59 pm CT · notifications mid-March",
 benefits:"First authors of accepted abstracts get an early-registration extension code.",checked:"2026-12-07",
 links:[{k:"web",t:"Official abstract page",u:"https://www.aan.com/events/annual-meeting-abstracts-awards/"}]},
{name:"ATS 2027 International Conference · late-breaking",short:"ATS 2027",logo:"img/org/ats.png",org:"American Thoracic Society",place:"New Orleans",type:"US conference · abstracts",
 about:"Pulmonary, critical-care and sleep meeting. Regular abstracts are closed; late-breaking abstracts are next.",
 who:"The first author submits · no limit on abstracts per person",pay:null,dates:"May 2027",status:"later",
 applyText:"Late-breaking due 27 Jan 2027 · details posted in December",
 benefits:"Accepted abstracts are published in the AJRCCM Online Abstract Issue (May 2027).",checked:"2026-12-07",
 links:[{k:"web",t:"Official abstract page",u:"https://site.thoracic.org/conference/program/call-for-scientific-abstracts-and-case-reports"}]},
{name:"CHEST 2027",short:"CHEST 2027",logo:"img/org/chest.png",org:"American College of Chest Physicians",place:"Vancouver",type:"US conference · abstracts",
 about:"Chest-medicine meeting. CHEST says its 2027 abstract call will reopen in 2027.",
 who:"Not announced · in 2026 a medical student and resident case-report category existed",pay:null,dates:"24–27 Oct 2027",status:"later",
 applyText:"Not announced · the 2026 deadline was 26 Feb",
 benefits:"2026 awards included Young Investigator and top case report (2027 not posted).",checked:"2026-12-07",
 links:[{k:"web",t:"Official call page",u:"https://info.chestnet.org/chest-call-for-abstracts"}]},
{name:"ASN Kidney Week 2027",short:"ASN 2027",logo:"img/org/asn.png",org:"American Society of Nephrology",place:"San Diego",type:"US conference · abstracts",
 about:"Kidney-research meeting. The 2027 abstract call is not posted yet.",
 who:"Not announced · in 2026 ASN membership was not needed, only a free ASN login",pay:"2026: $80 per abstract (2027 not announced)",dates:"27–31 Oct 2027",status:"later",
 applyText:"Not announced · the 2026 call ran 1 Apr to 13 May",checked:"2026-12-07",
 links:[{k:"web",t:"ASN abstract rules (2026 page)",u:"https://www.asn-online.org/education/kidneyweek/2026/cfa.aspx"}]},
{name:"ACC.27 Together With WCC · late-breaking clinical trials",short:"ACC.27",org:"American College of Cardiology · World Heart Federation",place:"Houston, TX",type:"US conference · abstracts",
 about:"Cardiology meeting. Regular abstracts closed on 8 Oct; the late-breaking clinical trial call is open.",
 who:"Late-breaking clinical trial results",pay:null,dates:"10–12 Apr 2027",deadline:"2026-12-01",
 applyText:"1 Dec 2026, 1 pm ET",checked:"2026-11-29",
 links:[{k:"web",t:"Official meeting site",u:"https://accscientificsession.acc.org/"}]},
{name:"AHA Scientific Sessions 2027",short:"AHA 2027",logo:"img/org/aha.png",org:"American Heart Association",place:null,type:"US conference · abstracts",
 about:"The AHA's main yearly meeting. Scientific Sessions 2026 ran 6–9 Nov in Chicago; 2027 abstract dates are not posted.",
 who:null,pay:null,dates:null,status:"later",
 applyText:"Not announced · the 2026 general deadline was 8 Jun",checked:"2026-12-07",
 links:[{k:"web",t:"Official Submit Science page",u:"https://professional.heart.org/en/meetings/scientific-sessions/submit-science"}]}
]};

// Research mentor groups, from each group's own LinkedIn "About" page (checked 21 Nov 2026).
// fee: "free" | "semi" | "paid" | null (null shows "Fee not stated": only set it when the group's own page says so).
// claimed:false = listed by Medinsider; the group's mentor has not yet applied with LinkedIn + Scholar/PubMed.
// Sign-in for reviews and mentor applications needs a Google OAuth client ID (see backend/SETUP.md). Empty = forms show "opens soon".
window.GOOGLE_CLIENT_ID="1064912452637-supd6rf0nq3ukojsvuc68k7bhpguf5ct.apps.googleusercontent.com";
window.MENTORS=[
{id:"smak",name:"S.M.A.K (Society for Medical Academia & Knowledge)",base:"Mumbai",fee:null,claimed:false,
 about:"Research cohorts of 4–8 students over 2–3 months, mentored by faculty from India and the USA, with support from manuscript to publication. Also runs free workshops.",
 links:[{t:"Website",u:"https://www.smakresearch.org"},{t:"LinkedIn",u:"https://www.linkedin.com/company/s-m-a-k-soceity-for-medical-academia-knowledge/"}]},
{id:"mrm",name:"MedResearchMate",base:"Jaipur",fee:null,claimed:false,
 about:"Guides small teams through a full systematic review and meta-analysis, stage by stage, up to journal submission.",
 links:[{t:"Website",u:"https://www.medresearchmate.com"},{t:"LinkedIn",u:"https://www.linkedin.com/company/medresearchmate/"}]},
{id:"maa",name:"Meta-Analysis Academy",base:"Uruguay (online)",fee:null,claimed:false,
 about:"Training in systematic reviews and meta-analysis from basics to advanced methods. States that it does not guarantee publications or do research for students.",
 links:[{t:"Website",u:"https://research.metaanalysisacademy.com"},{t:"LinkedIn",u:"https://www.linkedin.com/company/metaanalysis-academy/"}]},
{id:"trc",name:"The Research Caduceus",base:"Mumbai",fee:null,claimed:false,
 about:"Group mentorship in batches of 5–7 for case reports, narrative reviews, original research and systematic reviews (6–16 weeks).",
 links:[{t:"Website",u:"https://linktr.ee/theresearchcaduceus"},{t:"LinkedIn",u:"https://www.linkedin.com/company/theresearchcaduceus/"}]},
{id:"for",name:"Friends of Research - Medical",base:"India (online)",fee:"free",claimed:false,
 about:"An open community run by student volunteers to bring research culture to peripheral medical colleges, starting with an open repository of ICMR STS topics.",
 links:[{t:"LinkedIn",u:"https://www.linkedin.com/company/friends-of-research/"}]},
{id:"es",name:"Evidence Synthesis",base:"Online",fee:null,claimed:false,
 about:"Research mentorship for international medical graduates: systematic reviews, publication guidance and research portfolios for the US match.",
 links:[{t:"LinkedIn",u:"https://www.linkedin.com/company/evidencesynthesis/"}]},
{id:"imgrh",name:"IMG Research Hub",base:"Lahore (online)",fee:null,claimed:false,
 about:"Small-group systematic review and meta-analysis cohorts, a Global Burden of Disease masterclass and specialty research modules.",
 links:[{t:"Instagram",u:"https://instagram.com/img.researchhub"},{t:"LinkedIn",u:"https://www.linkedin.com/company/img-research-hub/"}]},
{id:"msa",name:"The MetaSynth Academy",base:"Online",fee:null,claimed:false,
 about:"Project-based training in research methods, biostatistics, systematic reviews and meta-analysis, with one-on-one mentorship.",
 links:[{t:"LinkedIn",u:"https://www.linkedin.com/company/the-metasynth-academy/"}]}
];
