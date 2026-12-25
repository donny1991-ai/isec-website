// Everything here was read from isec.my on 25 December 2026. Edit this file to update the site.
const PHOTO = 'https://www.isec.my/wp-content/uploads/';
// name | role | focus areas (keys) | centre key | languages (codes) | photo path
// focus: cat cataract, cor cornea, gla glaucoma, ref refractive, ret retina, ocu oculoplastics, pae paediatric, squ squint, uve uveitis
// languages: E English, B Bahasa Malaysia, M Mandarin, C Cantonese, H Hokkien, K Hakka, T Tamil, I Iban, O Teochew, S Thai, R Russian
const DOCTORS = `
Dr. Wong Jun Shyan|Retinal and vitreous diseases, cataract|ret cat|kl|EBMC|2019/09/DR-WONG-FB-1.jpg
Dr. Choong Yee Fong|Paediatric ophthalmology, strabismus, refractive surgery|pae squ ref cat|kl|EBM|2019/09/DR-CHOONG-FB.jpg
Dr. Then Kong Yong|Cornea and external eye diseases, cataract|cor cat|kl|EBMCH|2019/09/DR-THEN-FB-1.jpg
Dr. Michael S. H. Law|Cornea, LASIK and refractive surgery|cor ref cat|kl|EBMC|2019/09/DR-MICHAEL-FB.jpg
Dr. Chan Jan Bond|Refractive and cataract surgery|ref cat|kl|EBMC|2019/09/DR-CHAN-FB.jpg
Dr. Barkeh Jumaat|Vitreoretinal surgery, cataract|ret cat|kl|EB|2019/09/DR-BARKEH-FB.jpg
Dr. Fang Seng Kheong|Glaucoma, cataract|gla cat|kl|EBHC|2019/09/DR-FANG-FB.jpg
Dr. Kok Howe Sen|Uveitis, medical retina, cataract|uve ret cat|kl|EBHC|2021/03/Dr-Kok-999x1067-1.jpg
Dr. Lim Kian Seng|Vitreoretinal surgery, cataract|ret cat|kl|EBMH|2019/09/DR-LIM-FB.jpg
Dr. Kamala Devi Lingam|Oculoplastic, orbital and reconstructive surgery|ocu|kl|EB|2019/09/DR-KAMALA-FB.jpg
Dr. Ronald Arun Das|Vitreoretinal surgery, cataract|ret cat|kl|EB|2019/09/DR-RONALD-FB.jpg
Datin Dr. Teoh Su Lin|Refractive and cataract surgery|ref cat|kl|EB|2019/09/DR-TEOH-FB.jpg
Dr. Gan Eng Hui|Glaucoma, cataract|gla cat|kl|EBMCH|2019/09/DR-GAN-FB-1.jpg
Dr. Ho Whye Onn|Cataract, vitreoretinal and cornea surgery|cat ret cor|kl|EBCMHK|2019/09/DR-HO-FB.jpg
Dr. Azura Ramlee|Paediatric ophthalmology, strabismus, cataract|pae squ cat|kl|EB|2021/02/Dr-Azura-e1689316867849.jpg
Dr. Sangeetha Tharmathurai|Paediatric ophthalmology, strabismus|pae squ|kl|EBT|2026/10/Dr-Sangeetha-white-bg.webp
Dr. Kavitha R. Saravanamuthu|Oculoplastic, orbital and lacrimal surgery|ocu|kl|EBT|2026/10/Dr-Kavitha-white-bg.webp
Dr. Nor Ismarudi Ismail|Vitreoretinal surgery, cataract|ret cat|kl|EB|2026/05/WhatsApp-Image-2026-05-13-at-10.00.03.webp
Dr. Chua Shee Wen|General ophthalmology, paediatric interest|pae|kl|EBMC|2026/05/Dr-Chua-ISEC-KL.webp
Dr. Tan Chai Keong|Glaucoma|gla|kl|EMBKC|2025/02/Dr-CK-Tan-1.png
Dr. Seow Shu Yee|Cataract and laser refractive surgery|cat ref|kl|EMB|2025/05/Dr-Seow-scaled.jpg
Dr. Nicholas Goh Ee Pian|Comprehensive ophthalmology, cataract|cat|kl klang|EMBHC|2024/03/Dr_Nicholas_Goh-scaled.jpg
Dr. Cheah May Hong|Consultant anaesthetist||kl|EB|2019/09/DR-CHEAH-FB.jpg
Ms. Tang Shin Ying|Chief optometrist||kl|EBM|2019/09/SHIN-YING-FB.jpg
Ms. Anne Tang CK|Optometrist||kl|EB|2019/09/ANNE-FB.jpg
Ms. Sherlene Kee|Orthoptist||kl|EMCOHB|2023/03/sherlene-e1689057869390.png
Dr. Alan Ang Jin Soon|Vitreoretinal surgery, cataract|ret cat|penang|EB|2019/09/DR-ALAN-FB-1.jpg
Dr. Tsiang Ung|Paediatric, strabismus and oculoplastic surgery, cataract|pae squ ocu cat|penang|EB|2018/01/image_5e9b2473.webp
Dr. Adrian Tey|Cornea, glaucoma and refractive surgery|cor gla ref cat|penang|EBHC|2019/09/DR-ADRIAN-FB-1.jpg
Dr. Neoh Yee Ling|Laser refractive, ICL and cataract surgery|ref cat|penang|EMBHC|2023/10/dr_neoh-yee-ling.jpeg
Dr. Robert Yeo Kim Chuan|Comprehensive ophthalmology, cataract|cat|melaka|EB|2019/09/DR-ROBERT-FB.jpg
Dr. Danny Wong|Retinal and vitreous diseases, cataract|ret cat|melaka|EB|2019/09/DR-DANNY-FB.jpg
Dr. Liu Han Seng|LASIK, refractive and cataract surgery|ref cat|melaka|EB|2019/09/DR-LIU-FB.jpg
Dr. Ang Wen Jeat, Peter|Glaucoma, cataract and refractive surgery|gla cat ref|melaka|EBMH|2023/03/Dr-Ang-Wen-Jeat-SSEC-1-e1689058005972.png
Dr. Ivan Cheng En Yoo|Comprehensive ophthalmology, cataract|cat|melaka|EBM|2023/12/Dr-Ivan-latest-scaled.jpg
Dr. Alene Ng Ker Hsin|Oculoplastic, cataract and refractive surgery|ocu cat ref|melaka|EBMCHSR|2024/01/half-body-scaled.jpg
Dr. Chua Chung Nen|Oculoplastic surgery, cataract|ocu cat|sibu kuching|EMBH|2019/09/DR-CHUA-FB.jpg
Dr. Intan Anak Gudom|Cataract and comprehensive ophthalmology|cat|kuching|EBI|2023/12/dr_intan_anak_gudom.jpeg
Dr. Tan Siow Wei|Oculoplastic surgery, cataract|ocu cat|johor|EMCB|2022/07/dr_tan_siow_wei.jpeg
Dr. Terrence Teo Bin Hoo|Comprehensive ophthalmology, cataract|cat|johor|EMB|2024/12/Dr.-Terrence-Teo-Bin-Hoo-1.jpg
Dr. Tham Han Shu|Cataract surgery|cat|johor|EMB|2025/02/Dr_Tham.jpg
Dr. Loh Ui Lyn|Comprehensive ophthalmology, cataract|cat|seremban|EMB|2026/09/Dr-Loh-Ui-Lyn-500x531-1.webp
Dr. Ng Lay Hui|Ophthalmology and eye surgery||seremban|EMB|2026/09/Dr-Ng-Lay-Hui-500x531-1.webp
Dr. Shin Hoy Choong|LASIK and ICL surgery|ref|ipoh|EMCB|2022/08/Dr-Shin-Ipoh-Eye-2.png
Dr. Jane Foo Mei Li|Vitreoretinal surgery|ret|ipoh|EMCB|2022/06/Dr-Foo.png
Dr. Long Li Ying|Comprehensive ophthalmology, cataract|cat|ipoh|EMCB|2024/07/WhatsApp-Image-2024-06-04-at-11.40.41-AM1-1.jpeg
Dr. Yong Ked Sheong|Ophthalmology||ipoh|EMCB|2022/07/Dr-Yong-e1689316815465.png
Dr. Chan Suet Mei|Ophthalmology||ipoh|EMCB|2022/11/Dr-Chan-Suet-Mei-New.jpg
Dr. Michael Cheng Heng Liang|Ophthalmology||ipoh|EMCB|2022/12/Dr-Michael-Cheng-Close-up-2-e1689316909881.png
Dr. Ong Wu Zhuan|Ophthalmology||ipoh|EMCBH|2025/04/Dr-Ong-Wu-Zhuan-Ipoh.png
Dr. Chong Soh Yee|Ophthalmology||ipoh|EMCBK|2025/04/Dr-Chong-Soh-Yee-Ipoh.png
Ms. Izzah Azreena|Optometrist and ocularist||ipoh|EB|2019/09/IZZAH-FB.jpg
`.trim().split('\n').map(l => { const [name, role, focus, centre, langs, photo] = l.split('|');
  return { name, role, focus: focus.split(' ').filter(Boolean), centre: centre.split(' '), langs: [...langs], photo: PHOTO + photo }; });

// doctors who have their own page
const PAGES = { 'Dr. Wong Jun Shyan': 'dr-wong-jun-shyan.html' };

const LANGS = { E:'English', B:'Bahasa Malaysia', M:'Mandarin', C:'Cantonese', H:'Hokkien', K:'Hakka', T:'Tamil', I:'Iban', O:'Teochew', S:'Thai', R:'Russian' };

const CENTRES = [
 { k:'kl', city:'Kuala Lumpur', name:'ISEC Mid Valley', addr:'Level 7 & 8, Centrepoint South, The Boulevard, Mid Valley City, 59200 Kuala Lumpur', note:'At this address until the move on 11 January 2027', hrs:'Mon–Fri 8.30–5.30, Sat 8.30–1.00', tel:'+603-2284 8989', wa:'60322848989', email:'enquiries@isec.my' },
 { k:'penang', city:'Penang', name:'ISEC Penang', addr:'Lot 1047, No 56, Jalan Larut, 10050 George Town', hrs:'Mon–Fri 8.30–5.30, Sat 8.30–1.00', tel:'+604-210 7015', wa:'60139170012', email:'enquiries@isecpenang.my' },
 { k:'klang', city:'Klang', name:'ISEC Klang', addr:'43-G & 41-G, Jalan Bayu Tinggi 1A/KS6, Taman Bayu Tinggi, 41200 Klang', hrs:'Mon–Fri 9.00–5.30, Sat 9.00–1.30', tel:'+603-3319 1888', email:'isecklang@isec.my' },
 { k:'seremban', city:'Seremban', name:'ISEC Seremban', addr:'215 & 216, Jalan S2 B23, Pusat Dagangan, Seremban 2, 70300 Seremban', hrs:'Mon–Fri 8.30–5.00, Sat 8.30–1.00', tel:'+606-603 0027', email:'isec.seremban@isec.my' },
 { k:'melaka', city:'Melaka', name:'Southern Specialist Eye Centre', addr:'309 & 310, Jalan Melaka Raya 1, Taman Melaka Raya, 75000 Melaka', hrs:'Mon–Fri 8.30–5.30, Sat 8.30–1.00', tel:'+606-283 3510', email:'info@ssec.my' },
 { k:'johor', city:'Johor Bahru', name:'Indah Specialist Eye Centre', addr:'75 & 77, Jalan Indah 15/2, Taman Bukit Indah, 81200 Johor Bahru', hrs:'Mon–Fri 9.00–5.00, Sat 9.00–12.30', tel:'+607-239 5399' },
 { k:'ipoh', city:'Ipoh and Kampar', name:'Ipoh Eye Specialist Centre', addr:'9-11-13, 7A-7B, Jalan Permaisuri Bainun, 30250 Ipoh', hrs:'Mon–Fri 8.30–5.00, Sat 8.30–4.00', tel:'+605-241 2468' },
 { k:'kuching', city:'Kuching', name:'ISEC Kuching', addr:'Lot 13007 & 13008, Galacity Commercial Centre, Jalan Tun Jugah, 93350 Kuching', hrs:'Mon–Sat, call for current hours', tel:'+6082-265 983', email:'iseckuching@isec.my' },
 { k:'sibu', city:'Sibu', name:'ISEC Sibu', addr:'20, 22 & 24, Lorong Chew Siik Hiong 7, 96000 Sibu', hrs:'Mon–Fri 8.30–5.30, Sat 8.30–1.00', tel:'+6084-220 227', email:'appointments@isecsibu.my' },
 { k:'sg', city:'Singapore', name:'Asia Pacific Eye Centre', addr:'See the centre’s own website for clinic details', hrs:'', web:'https://www.asiapacificeyecentre.com.sg/' },
 { k:'mm', city:'Yangon', name:'ISEC Myanmar', addr:'A5, MinYeKyawSwar Street, Lanmadaw Township, Yangon', hrs:'Mon–Sun 9.00–7.00', tel:'+95 1 386800', web:'https://www.isecmyanmar.com.mm/' }
];

const SERVICES = [
 { k:'cat', part:'lens', where:'The lens', name:'Cataract and lens implants', text:'A cataract is a clouding of the eye’s natural lens. Glasses can’t sharpen vision through it. Surgery replaces the cloudy lens with a clear implant.', list:['Phaco cataract surgery','Multifocal lens implants','VERION image guidance'] },
 { k:'cor', part:'cornea', where:'The cornea', name:'Cornea and anterior segment', text:'The clear window at the front of the eye, and everything just behind it.', list:['Corneal transplant','Pterygium surgery','Cross-linking for keratoconus','Anterior segment reconstruction'] },
 { k:'ref', part:'laser', where:'The cornea, reshaped', name:'Laser refractive surgery', text:'For short sight, long sight and astigmatism. An assessment comes first, because not every eye is suitable.', list:['ZEISS SMILE','LASIK and PRK','Implantable Contact Lens (ICL)','Phototherapeutic keratectomy (PTK)'] },
 { k:'gla', part:'nerve', where:'The optic nerve', name:'Glaucoma', text:'Damage to the nerve that carries sight to the brain. It is monitored with field tests and nerve scans.', list:['Humphrey visual field test','Optical coherence tomography (OCT)','Medical and surgical treatment'] },
 { k:'ret', part:'macula', where:'The macula', name:'Medical retinal diseases', text:'The macula is the small spot that gives you fine, central detail. Diabetes and ageing both affect it.', list:['Anti-VEGF therapy','Fluorescein angiography','OCT','Electrophysiology'] },
 { k:'ret', part:'vitreous', where:'The retina and vitreous', name:'Vitreous and retinal diseases', text:'Surgery for the light-sensitive layer at the back of the eye, and the clear gel that fills it.', list:['Retinal detachment surgery','Macular hole surgery','Epiretinal membrane surgery','Diabetic eye disease'] },
 { k:'uve', part:'uvea', where:'The uvea', name:'Uveitis', text:'Inflammation in the eye’s middle layer, which includes the iris. Diagnosis and treatment for the full range of ocular inflammation.', list:['Diagnosis of ocular inflammation','Treatment and follow-up'] },
 { k:'ocu', part:'lids', where:'The eyelids and orbit', name:'Oculoplastics', text:'Eyelids, tear ducts and the bony socket around the eye, for function and appearance.', list:['Ptosis correction','Blepharoplasty and double eyelid','Thyroid eye disease','Orbital reconstruction'] },
 { k:'squ', part:'muscles', where:'The eye muscles', name:'Strabismus (squint)', text:'The eyes point in different directions. It usually starts in childhood, and adults can be treated too.', list:['Assessment in children and adults','Glasses where they help','Squint surgery'] },
 { k:'pae', part:'whole', where:'The growing eye', name:'Paediatric ophthalmology', text:'Children’s eyes change quickly, and children rarely tell you when they can’t see well.', list:['Visual screening','Myopia control clinic','Squint surgery','Paediatric cataract','Retinopathy of prematurity'] }
];

// ISEC's published panel list, February 2025. Logo file | name | other words people may type | who runs the plan
// The first four are insurers and get the large tiles. Check the list and get permission for each logo before launch.
const panel = s => s.trim().split('\n').map(l => { const [k, name, also = '', via = ''] = l.split('|'); return { k, name, also, via }; });
const PANEL = { ins: panel(`
aia|AIA
greateastern|Great Eastern|GE
etiqa|Etiqa Insurance|Maybank
prubsn|Prudential BSN Takaful|PruBSN
micare|MiCare
pmcare|PMCare
cigna|Cigna
bupa|Bupa
tokio|Tokio Marine Insurance Group
generali|Generali Life Indonesia
europ|Europ Assistance|Europe
healthmetrics|HealthMetrics|Health Metrics
compumed|Compumed
mediexpress|Health Connect MediExpress|Medi Express
hth|HTH Worldwide
ihm|IHM|Integrated Healthcare Management
sequis|Sequis Life|Premium card holder
emas|eMAS|Eximius Medical Administration Solutions
miya|MIYA
ema|EMA Global
ixchange|iXchange
prestige|Prestige International`), emp: panel(`
simedarby|Sime Darby
perodua|Perodua
genting|Genting
pnb|PNB|Permodalan Nasional Berhad
mufg|MUFG
igb|IGB Corporation
piam|PIAM
amcorp|Amcorp
mas|Malaysia Airlines|MAS|MiCare
hongleong|Hong Leong Assurance|HLA|MiCare
alliance|Alliance Bank||MiCare
affin|Affin Bank||MiCare
bankislam|Bank Islam||MiCare
sdplantation|Sime Darby Plantation||MiCare
kwsp|EPF (KWSP)|Kumpulan Wang Simpanan Pekerja|PMCare
tm|TM|Telekom Malaysia|PMCare
shell|Shell||PMCare
bankrakyat|Bank Rakyat||PMCare
ambank|AmBank||PMCare
mida|MIDA|Malaysian Investment Development Authority|PMCare
bnm|Bank Negara Malaysia|BNM|PMCare`) };
