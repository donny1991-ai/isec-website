// Every translated line on the site. Each row is: English | Simplified Chinese | Bahasa Malaysia
// The English must match the page word for word. A line with no row here stays in English.
const WORDS = `
ISEC International Specialist Eye Centre | Eye specialists in Malaysia == ISEC 国际专科眼科中心 | 马来西亚眼科专科医生 == Pusat Pakar Mata Antarabangsa ISEC | Pakar mata di Malaysia
Skip to services == 跳到诊疗服务 == Langkau ke perkhidmatan
ISEC home == ISEC 首页 == Laman utama ISEC
Main == 主菜单 == Menu utama
Language == 语言 == Bahasa
Services == 诊疗服务 == Perkhidmatan
Doctors == 医生 == Doktor
Centres == 眼科中心 == Pusat kami
Your visit == 就诊须知 == Lawatan anda
Insurance == 保险 == Insurans
Book a visit == 预约就诊 == Tempah lawatan
Menu == 菜单 == Menu
Introduction == 简介 == Pengenalan
A specialist for every part of the eye. == 眼睛的每个部位，都有专科医生。 == Pakar untuk setiap bahagian mata.
Cataract, retina, cornea, glaucoma, children’s eyes. See a doctor trained in exactly that. == 白内障、视网膜、眼角膜、青光眼、儿童眼科，都由受过相关专科训练的医生为您诊治。 == Katarak, retina, kornea, glaukoma, mata kanak-kanak. Jumpa doktor yang terlatih khusus dalam bidang itu.
Find a doctor == 查找医生 == Cari doktor
It starts with a blur. == 起初，只是有点模糊。 == Semuanya bermula dengan kabur.
More than 50,000 consultations and 5,000 major eye operations, every year. == 每年超过 50,000 次诊症，5,000 例大型眼科手术。 == Lebih 50,000 konsultasi dan 5,000 pembedahan mata utama setiap tahun.
Our Kuala Lumpur centre is moving. == 吉隆坡中心即将搬迁。 == Pusat kami di Kuala Lumpur akan berpindah.
Our Kuala Lumpur centre has moved. == 吉隆坡中心已经搬迁。 == Pusat kami di Kuala Lumpur telah berpindah.
Monday 11 January 2027 == 2027 年 1 月 11 日（星期一） == Isnin, 11 Januari 2027
, open from 8 am == ，早上 8 点开始营业 == , dibuka mulai 8 pagi
Until then we’re at Centrepoint South, Mid Valley. If your appointment is on or after 11 January, message us for directions to the new centre. == 在此之前，我们仍在谷中城 Centrepoint South。如果您的预约在 1 月 11 日或之后，请发信息向我们询问新中心的路线。 == Sehingga itu, kami masih di Centrepoint South, Mid Valley. Jika janji temu anda pada atau selepas 11 Januari, hantar mesej kepada kami untuk arah ke pusat baharu.
We’re no longer at Centrepoint South, Mid Valley. Message us for directions to the new centre. == 我们已不在谷中城 Centrepoint South。请发信息向我们询问新中心的路线。 == Kami tidak lagi berada di Centrepoint South, Mid Valley. Hantar mesej kepada kami untuk arah ke pusat baharu.
Get directions on WhatsApp == 用 WhatsApp 询问路线 == Dapatkan arah melalui WhatsApp
day to go == 天后搬迁 == hari lagi
days to go == 天后搬迁 == hari lagi
See the difference for yourself. == 亲眼看看有什么不同。 == Lihat sendiri bezanya.
Pick a condition, then drag the handle to compare it with healthy sight. == 选择一种眼疾，再拖动滑块，与健康视力作比较。 == Pilih satu masalah mata, kemudian seret pemegang untuk membandingkannya dengan penglihatan sihat.
Condition == 眼疾 == Masalah mata
Cataract == 白内障 == Katarak
Glaucoma == 青光眼 == Glaukoma
Macular degeneration == 黄斑病变 == Degenerasi makula
Diabetic retinopathy == 糖尿病视网膜病变 == Retinopati diabetik
Short sight == 近视 == Rabun jauh
Healthy sight == 健康视力 == Penglihatan sihat
Compare healthy sight with the condition == 比较健康视力与患病视力 == Bandingkan penglihatan sihat dengan masalah mata
Early == 早期 == Awal
Advanced == 晚期 == Lanjut
How advanced the condition is == 病情的严重程度 == Tahap keterukan masalah
An illustration, not a test. == 这只是示意图，不是视力检查。 == Ini ilustrasi, bukan ujian.
Some symptoms can’t wait. == 有些症状不能等。 == Sesetengah simptom tidak boleh ditangguhkan.
Call us or go to the nearest hospital. == 请致电我们，或前往最近的医院。 == Hubungi kami atau pergi ke hospital terdekat.
Sudden loss of vision == 突然看不见 == Hilang penglihatan secara tiba-tiba
New flashes or floaters == 新出现闪光或飞蚊 == Kilatan cahaya atau bintik terapung yang baharu
Severe eye pain == 眼睛剧痛 == Sakit mata yang teruk
Close == 关闭 == Tutup
Jump to your problem == 直接查看您的问题 == Terus ke masalah anda
Talk to us == 联系我们 == Hubungi kami
Our centres == 我们的眼科中心 == Pusat-pusat kami
On this page == 本页内容 == Di halaman ini
More from ISEC == 更多 ISEC 资讯 == Lagi daripada ISEC
Insurance cover: == 保险查询： == Perlindungan insurans:
A Kuala Lumpur street with a bus, a parent and child, and a hand holding a phone == 吉隆坡的一条街道，有巴士、一位家长和孩子，以及一只拿着手机的手 == Sebatang jalan di Kuala Lumpur dengan bas, ibu bapa bersama anak, dan tangan yang memegang telefon
Eye check == 眼睛检查 == Periksa mata
Tuesday == 星期二 == Selasa
Colours fade and yellow, lights glare, and everything looks like it’s behind a steamed-up window. == 颜色变淡、发黄，灯光刺眼，看什么都像隔着一扇起雾的窗。 == Warna pudar dan kekuningan, lampu menyilaukan, dan semuanya kelihatan seperti di sebalik tingkap berwap.
Side vision goes first and slowly, so many people don’t notice until it’s advanced. == 周边视力最先慢慢丧失，因此很多人到了晚期才察觉。 == Penglihatan tepi hilang dahulu secara perlahan, jadi ramai yang tidak sedar sehingga ke tahap lanjut.
The centre goes, the edges stay. Faces and small print become hard. Straight lines may look wavy. == 中央视力受损，周边视力仍在。难以看清人脸和小字，直线看起来可能弯曲。 == Bahagian tengah hilang, bahagian tepi kekal. Wajah dan tulisan kecil sukar dilihat. Garisan lurus mungkin kelihatan beralun.
Leaking blood vessels leave dark patches and blur. Early on there may be no symptoms at all. == 血管渗漏造成黑影和视线模糊。早期可能完全没有症状。 == Salur darah yang bocor meninggalkan tompok gelap dan kekaburan. Pada peringkat awal, mungkin tiada simptom langsung.
The phone in your hand is sharp. The bus across the street isn’t. == 手里的手机很清楚，对街的巴士却很模糊。 == Telefon di tangan anda jelas. Bas di seberang jalan pula kabur.
Start with the part that’s bothering you. == 从不舒服的部位开始了解。 == Mulakan dengan bahagian yang mengganggu anda.
Cross-section of the eye, highlighting the part each service treats == 眼睛剖面图，标示每项服务所治疗的部位 == Keratan rentas mata yang menunjukkan bahagian yang dirawat oleh setiap perkhidmatan
See the doctors == 查看医生 == Lihat doktor
The lens == 晶状体 == Kanta
Cataract and lens implants == 白内障和人工晶状体植入物 == Katarak dan implan kanta
A cataract is a clouding of the eye’s natural lens. Glasses can’t sharpen vision through it. Surgery replaces the cloudy lens with a clear implant. == 白内障是眼睛天然的晶状体变得混浊，戴眼镜也无法看清。手术会取出混浊的晶状体，换上透明的人工晶状体。 == Katarak ialah kekeruhan pada kanta semula jadi mata. Cermin mata tidak dapat menjelaskan penglihatan melaluinya. Pembedahan menggantikan kanta yang keruh dengan implan yang jernih.
Phaco cataract surgery == 超声乳化白内障手术 == Pembedahan katarak fako
Multifocal lens implants == 多焦点人工晶状体 == Implan kanta multifokal
VERION image guidance == VERION 影像导航 == Panduan imej VERION
The cornea == 眼角膜 == Kornea
Cornea and anterior segment == 眼角膜与眼前节 == Kornea dan segmen anterior
The clear window at the front of the eye, and everything just behind it. == 眼睛最前面的透明“窗口”，以及紧接其后的部位。 == Tingkap jernih di hadapan mata, dan semua yang berada di belakangnya.
Corneal transplant == 角膜移植 == Pemindahan kornea
Pterygium surgery == 翼状胬肉手术 == Pembedahan pterigium
Cross-linking for keratoconus == 圆锥角膜交联治疗 == Rawatan cross-linking untuk keratokonus
Anterior segment reconstruction == 眼前节重建 == Pembinaan semula segmen anterior
The cornea, reshaped == 重塑眼角膜 == Kornea, dibentuk semula
Laser refractive surgery == 激光矫视手术 == Pembedahan refraktif laser
For short sight, long sight and astigmatism. An assessment comes first, because not every eye is suitable. == 适用于近视、远视和散光。手术前必须先评估，因为并非每只眼睛都适合。 == Untuk rabun jauh, rabun dekat dan astigmatisme. Penilaian dibuat dahulu kerana tidak semua mata sesuai.
ZEISS SMILE == ZEISS SMILE == ZEISS SMILE
LASIK and PRK == LASIK 和 PRK == LASIK dan PRK
Implantable Contact Lens (ICL) == 植入式隐形眼镜 (ICL) == Kanta sentuh boleh implan (ICL)
Phototherapeutic keratectomy (PTK) == 准分子激光治疗性角膜切削术 (PTK) == Keratektomi fototerapeutik (PTK)
The optic nerve == 视神经 == Saraf optik
Damage to the nerve that carries sight to the brain. It is monitored with field tests and nerve scans. == 把影像传到大脑的视神经受损。医生会以视野检查和视神经扫描来跟进病情。 == Kerosakan pada saraf yang membawa penglihatan ke otak. Ia dipantau dengan ujian medan penglihatan dan imbasan saraf.
Humphrey visual field test == Humphrey 视野检查 == Ujian medan penglihatan Humphrey
Optical coherence tomography (OCT) == 光学相干断层扫描 (OCT) == Tomografi koheren optik (OCT)
Medical and surgical treatment == 药物与手术治疗 == Rawatan ubat dan pembedahan
The macula == 黄斑 == Makula
Medical retinal diseases == 内科视网膜疾病 == Penyakit retina perubatan
The macula is the small spot that gives you fine, central detail. Diabetes and ageing both affect it. == 黄斑是一个很小的区域，负责中央的精细视力。糖尿病和老化都会影响它。 == Makula ialah titik kecil yang memberikan penglihatan tengah yang terperinci. Diabetes dan penuaan boleh menjejaskannya.
Anti-VEGF therapy == 抗 VEGF 治疗 == Terapi anti-VEGF
Fluorescein angiography == 荧光血管造影 == Angiografi fluorescein
OCT == OCT == OCT
Electrophysiology == 电生理检查 == Elektrofisiologi
The retina and vitreous == 视网膜和玻璃体 == Retina dan vitreus
Vitreous and retinal diseases == 玻璃体和视网膜疾病 == Penyakit vitreus dan retina
Surgery for the light-sensitive layer at the back of the eye, and the clear gel that fills it. == 为眼球后方的感光层，以及充满眼球的透明胶状物进行手术。 == Pembedahan untuk lapisan peka cahaya di belakang mata, dan gel jernih yang mengisi mata.
Retinal detachment surgery == 视网膜脱落手术 == Pembedahan retina tertanggal
Macular hole surgery == 黄斑裂孔手术 == Pembedahan lubang makula
Epiretinal membrane surgery == 视网膜前膜手术 == Pembedahan membran epiretina
Diabetic eye disease == 糖尿病眼病 == Penyakit mata diabetik
The uvea == 葡萄膜 == Uvea
Uveitis == 葡萄膜炎 == Uveitis
Inflammation in the eye’s middle layer, which includes the iris. Diagnosis and treatment for the full range of ocular inflammation. == 眼球中间层（包括虹膜）的炎症。我们诊断和治疗各类眼部炎症。 == Keradangan pada lapisan tengah mata, termasuk iris. Diagnosis dan rawatan untuk semua jenis keradangan mata.
Diagnosis of ocular inflammation == 诊断眼部炎症 == Diagnosis keradangan mata
Treatment and follow-up == 治疗与复诊 == Rawatan dan susulan
The eyelids and orbit == 眼睑和眼眶 == Kelopak mata dan orbit
Oculoplastics == 眼整形 == Okuloplastik
Eyelids, tear ducts and the bony socket around the eye, for function and appearance. == 治疗眼睑、泪道和眼眶，兼顾功能与外观。 == Kelopak mata, saluran air mata dan soket tulang di sekeliling mata, untuk fungsi dan rupa.
Ptosis correction == 眼睑下垂矫正 == Pembetulan ptosis (kelopak mata jatuh)
Blepharoplasty and double eyelid == 眼睑整形与双眼皮手术 == Blefaroplasti dan kelopak mata berganda
Thyroid eye disease == 甲状腺眼病 == Penyakit mata tiroid
Orbital reconstruction == 眼眶重建 == Pembinaan semula orbit
The eye muscles == 眼肌 == Otot mata
Strabismus (squint) == 斜视 == Strabismus (juling)
The eyes point in different directions. It usually starts in childhood, and adults can be treated too. == 两只眼睛望向不同方向。斜视通常始于童年，但成人也可以接受治疗。 == Kedua-dua mata menghala ke arah berbeza. Ia biasanya bermula semasa kanak-kanak, dan orang dewasa juga boleh dirawat.
Assessment in children and adults == 儿童与成人评估 == Penilaian kanak-kanak dan dewasa
Glasses where they help == 适合时配戴眼镜 == Cermin mata jika membantu
Squint surgery == 斜视手术 == Pembedahan juling
The growing eye == 成长中的眼睛 == Mata yang sedang membesar
Paediatric ophthalmology == 小儿眼科 == Oftalmologi pediatrik
Children’s eyes change quickly, and children rarely tell you when they can’t see well. == 孩子的眼睛变化很快，而他们很少会主动说自己看不清楚。 == Mata kanak-kanak berubah dengan cepat, dan mereka jarang memberitahu apabila tidak dapat melihat dengan jelas.
Visual screening == 视力筛查 == Saringan penglihatan
Myopia control clinic == 近视控制诊所 == Klinik kawalan miopia
Paediatric cataract == 儿童白内障 == Katarak pediatrik
Retinopathy of prematurity == 早产儿视网膜病变 == Retinopati bayi pramatang
Find your doctor. == 找到合适的医生。 == Cari doktor anda.
I need help with == 我想诊治 == Saya perlukan bantuan untuk
in == ，地点在 == di
from someone who speaks == ，医生会说 == daripada seseorang yang bertutur
Eye problem == 眼睛问题 == Masalah mata
Centre == 眼科中心 == Pusat
anything == 任何眼睛问题 == apa-apa masalah mata
cataract == 白内障 == katarak
the cornea == 眼角膜 == kornea
glaucoma == 青光眼 == glaukoma
LASIK or laser surgery == LASIK 或激光手术 == LASIK atau pembedahan laser
the retina == 视网膜 == retina
eyelids == 眼睑 == kelopak mata
a child’s eyes == 儿童眼睛 == mata kanak-kanak
a squint == 斜视 == mata juling
uveitis == 葡萄膜炎 == uveitis
any city == 任何城市 == mana-mana bandar
any language == 任何语言 == mana-mana bahasa
English == 英语 == Bahasa Inggeris
Bahasa Malaysia == 马来语 == Bahasa Malaysia
Mandarin == 华语 == Mandarin
Cantonese == 广东话 == Kantonis
Hokkien == 福建话 == Hokkien
Hakka == 客家话 == Hakka
Tamil == 淡米尔语 == Tamil
Iban == 伊班语 == Iban
Teochew == 潮州话 == Teochew
Thai == 泰语 == Thai
Russian == 俄语 == Rusia
Kuala Lumpur == 吉隆坡 == Kuala Lumpur
Penang == 槟城 == Pulau Pinang
Klang == 巴生 == Klang
Seremban == 芙蓉 == Seremban
Melaka == 马六甲 == Melaka
Johor Bahru == 新山 == Johor Bahru
Ipoh and Kampar == 怡保和金宝 == Ipoh dan Kampar
Kuching == 古晋 == Kuching
Sibu == 诗巫 == Sibu
Singapore == 新加坡 == Singapura
Yangon == 仰光 == Yangon
{n} person == {n} 位 == {n} orang
{n} people == {n} 位 == {n} orang
Nobody matches all three. Try any city or any language. == 没有人同时符合三个条件。请试试“任何城市”或“任何语言”。 == Tiada sesiapa yang sepadan dengan ketiga-tiganya. Cuba mana-mana bandar atau mana-mana bahasa.
Show everyone == 显示全部 == Tunjukkan semua
Show all {n} == 显示全部 {n} 位 == Tunjukkan semua {n}
Book on WhatsApp == 用 WhatsApp 预约 == Tempah melalui WhatsApp
Call {n} == 致电 {n} == Hubungi {n}
Retinal and vitreous diseases, cataract == 视网膜和玻璃体疾病、白内障 == Penyakit retina dan vitreus, katarak
Paediatric ophthalmology, strabismus, refractive surgery == 小儿眼科、斜视、屈光手术 == Oftalmologi pediatrik, strabismus, pembedahan refraktif
Cornea, LASIK and refractive surgery == 眼角膜、LASIK 与屈光手术 == Kornea, LASIK dan pembedahan refraktif
Refractive and cataract surgery == 屈光与白内障手术 == Pembedahan refraktif dan katarak
Vitreoretinal surgery, cataract == 玻璃体视网膜手术、白内障 == Pembedahan vitreoretina, katarak
Glaucoma, cataract == 青光眼、白内障 == Glaukoma, katarak
Uveitis, medical retina, cataract == 葡萄膜炎、内科视网膜、白内障 == Uveitis, retina perubatan, katarak
Oculoplastic, orbital and reconstructive surgery == 眼整形、眼眶与重建手术 == Pembedahan okuloplastik, orbit dan rekonstruktif
Cornea and external eye diseases, cataract == 眼角膜与外眼疾病、白内障 == Penyakit kornea dan mata luaran, katarak
Cataract, vitreoretinal and cornea surgery == 白内障、玻璃体视网膜与眼角膜手术 == Pembedahan katarak, vitreoretina dan kornea
Paediatric ophthalmology, strabismus, cataract == 小儿眼科、斜视、白内障 == Oftalmologi pediatrik, strabismus, katarak
Paediatric ophthalmology, strabismus == 小儿眼科、斜视 == Oftalmologi pediatrik, strabismus
Oculoplastic, orbital and lacrimal surgery == 眼整形、眼眶与泪道手术 == Pembedahan okuloplastik, orbit dan lakrimal
General ophthalmology, paediatric interest == 普通眼科、关注小儿眼科 == Oftalmologi am, minat dalam pediatrik
Cataract and laser refractive surgery == 白内障与激光屈光手术 == Pembedahan katarak dan refraktif laser
Comprehensive ophthalmology, cataract == 综合眼科、白内障 == Oftalmologi komprehensif, katarak
Consultant anaesthetist == 顾问麻醉医生 == Pakar perunding bius
Chief optometrist == 首席验光师 == Ketua optometris
Optometrist == 验光师 == Optometris
Orthoptist == 视轴矫正师 == Ortoptis
Paediatric, strabismus and oculoplastic surgery, cataract == 小儿眼科、斜视与眼整形手术、白内障 == Pembedahan pediatrik, strabismus dan okuloplastik, katarak
Cornea, glaucoma and refractive surgery == 眼角膜、青光眼与屈光手术 == Pembedahan kornea, glaukoma dan refraktif
Laser refractive, ICL and cataract surgery == 激光屈光、ICL 与白内障手术 == Pembedahan refraktif laser, ICL dan katarak
LASIK, refractive and cataract surgery == LASIK、屈光与白内障手术 == Pembedahan LASIK, refraktif dan katarak
Glaucoma, cataract and refractive surgery == 青光眼、白内障与屈光手术 == Pembedahan glaukoma, katarak dan refraktif
Oculoplastic, cataract and refractive surgery == 眼整形、白内障与屈光手术 == Pembedahan okuloplastik, katarak dan refraktif
Oculoplastic surgery, cataract == 眼整形手术、白内障 == Pembedahan okuloplastik, katarak
Cataract and comprehensive ophthalmology == 白内障与综合眼科 == Katarak dan oftalmologi komprehensif
Cataract surgery == 白内障手术 == Pembedahan katarak
Ophthalmology and eye surgery == 眼科与眼科手术 == Oftalmologi dan pembedahan mata
LASIK and ICL surgery == LASIK 与 ICL 手术 == Pembedahan LASIK dan ICL
Vitreoretinal surgery == 玻璃体视网膜手术 == Pembedahan vitreoretina
Ophthalmology == 眼科 == Oftalmologi
Optometrist and ocularist == 验光师与义眼师 == Optometris dan okularis
Your first visit takes about an hour. == 初诊大约需要一小时。 == Lawatan pertama anda mengambil masa kira-kira sejam.
We test your sight == 检查视力 == Kami menguji penglihatan anda
The consultation starts here. Bring the glasses you normally wear. == 诊症从这里开始。请带上您平时戴的眼镜。 == Konsultasi bermula di sini. Bawa cermin mata yang biasa anda pakai.
Drops go in == 滴眼药水 == Ubat titis dimasukkan
They may be needed to widen your pupils so the doctor can see the back of the eye. == 可能需要用眼药水放大瞳孔，让医生看到眼底。 == Ia mungkin diperlukan untuk membesarkan anak mata supaya doktor dapat melihat bahagian belakang mata.
You wait 30 minutes == 等候 30 分钟 == Anda tunggu 30 minit
Your pupils open slowly. Things may look bright and blurry, so arrange a lift home. == 瞳孔会慢慢放大。您可能会觉得刺眼和模糊，请安排别人接送回家。 == Anak mata anda membesar perlahan-lahan. Pandangan mungkin silau dan kabur, jadi aturkan orang untuk menghantar anda pulang.
You see the specialist == 见专科医生 == Anda berjumpa pakar
Bring referral letters, reports and scans if you have them. == 如有转诊信、报告和扫描片子，请一并带来。 == Bawa surat rujukan, laporan dan imbasan jika ada.
Coming about LASIK? == 来咨询 LASIK 吗？ == Datang untuk LASIK?
Leave soft contact lenses out for at least one week before, and hard or semi-rigid lenses for at least two. == 软性隐形眼镜请在就诊前至少停戴一周，硬性或半硬性隐形眼镜至少停戴两周。 == Jangan pakai kanta sentuh lembut sekurang-kurangnya seminggu sebelumnya, dan kanta keras atau separa keras sekurang-kurangnya dua minggu.
In 2009, ISEC became the first eye centre in South East Asia and the Far East with JCI accreditation. == 2009 年，ISEC 成为东南亚及远东地区首家获得 JCI 认证的眼科中心。 == Pada 2009, ISEC menjadi pusat mata pertama di Asia Tenggara dan Timur Jauh yang mendapat akreditasi JCI.
Joint Commission International checks hospitals against global standards for safety and quality of care. == 国际联合委员会 (JCI) 按照全球标准，审核医院的安全与护理质量。 == Joint Commission International menilai hospital berdasarkan piawaian global untuk keselamatan dan kualiti penjagaan.
consultation rooms == 间诊疗室 == bilik konsultasi
laser suites == 间激光室 == bilik laser
operating theatres == 间手术室 == dewan bedah
All in Kuala Lumpur, with VIP rooms and full general anaesthetic services. It’s an ambulatory centre, set up for operations that don’t need an overnight stay. == 全部设于吉隆坡，并有贵宾室和全面的全身麻醉服务。这里是日间手术中心，专做无需住院过夜的手术。 == Semuanya di Kuala Lumpur, dengan bilik VIP dan perkhidmatan bius am penuh. Ia pusat ambulatori untuk pembedahan yang tidak memerlukan anda bermalam.
Your insurer may pay us directly. == 保险公司可能会直接付款给我们。 == Syarikat insurans anda mungkin membayar kami terus.
If you’re covered by a panel insurer or administrator, you may not need to pay for surgery up front. Tell our counsellors who covers you when you schedule it. == 如果您的保险公司或管理机构在我们的合作名单内，您可能无需预先支付手术费。安排手术时，请告诉我们的辅导员您由哪家公司承保。 == Jika anda dilindungi oleh syarikat insurans atau pentadbir panel, anda mungkin tidak perlu membayar kos pembedahan terlebih dahulu. Beritahu kaunselor kami siapa yang melindungi anda semasa menjadualkannya.
Who covers you? == 您由谁承保？ == Siapa yang melindungi anda?
Type an insurer or employer == 输入保险公司或雇主名称 == Taip insurans atau majikan
Type of cover == 保障类型 == Jenis perlindungan
Insurance and medical cards == 保险与医疗卡 == Insurans dan kad perubatan
Employers == 雇主 == Majikan
{n} is on our panel list. == {n} 在我们的合作名单内。 == {n} ada dalam senarai panel kami.
{n} is on our panel list, through {m}. == {n} 在我们的合作名单内（通过 {m}）。 == {n} ada dalam senarai panel kami, melalui {m}.
That name isn’t on our list. == 这个名称不在我们的名单内。 == Nama itu tiada dalam senarai kami.
You may not need to pay for surgery up front. Our counsellors can check your cover. == 您可能无需预先支付手术费。我们的辅导员可以为您核对保障。 == Anda mungkin tidak perlu membayar kos pembedahan terlebih dahulu. Kaunselor kami boleh menyemak perlindungan anda.
You can usually pay and claim back. Our counsellors can tell you how. == 通常可以先付款，再索偿。我们的辅导员会告诉您怎么做。 == Biasanya anda boleh bayar dahulu dan tuntut semula. Kaunselor kami boleh menerangkan caranya.
Panel list dated February 2025. Not listed? You can usually pay and claim back. == 名单更新于 2025 年 2 月。不在名单内？通常可以先付款，再向保险公司索偿。 == Senarai panel bertarikh Februari 2025. Tiada dalam senarai? Biasanya anda boleh bayar dahulu dan tuntut semula.
Find a centre near you. == 查找离您最近的中心。 == Cari pusat berhampiran anda.
Choose a centre == 选择中心 == Pilih pusat
Whole map == 整张地图 == Seluruh peta
At this address until the move on 11 January 2027 == 2027 年 1 月 11 日搬迁前，仍在此地址 == Di alamat ini sehingga perpindahan pada 11 Januari 2027
This centre moved on 11 January 2027. Message us for directions to the new address. == 本中心已于 2027 年 1 月 11 日搬迁。请发信息向我们询问新地址的路线。 == Pusat ini telah berpindah pada 11 Januari 2027. Hantar mesej kepada kami untuk arah ke alamat baharu.
See the centre’s own website for clinic details == 诊所详情请看该中心的网站 == Lihat laman web pusat itu untuk maklumat klinik
See the doctor == 查看医生 == Lihat doktor
See both doctors == 查看两位医生 == Lihat kedua-dua doktor
See all {n} doctors == 查看全部 {n} 位医生 == Lihat semua {n} doktor
Book here == 在此预约 == Tempah di sini
Visit website == 前往网站 == Lawati laman web
Directions == 路线 == Arah
Tell us what’s wrong. We’ll find you a time. == 告诉我们哪里不舒服，我们为您安排时间。 == Beritahu kami masalah anda. Kami akan carikan masa.
What’s the problem? == 有什么问题？ == Apakah masalahnya?
Which centre? == 哪个中心？ == Pusat yang mana?
When suits you? == 什么时候方便？ == Bila masa yang sesuai?
As soon as possible == 越快越好 == Secepat mungkin
A weekday morning == 平日上午 == Pagi hari bekerja
A weekday afternoon == 平日下午 == Petang hari bekerja
Saturday morning == 星期六上午 == Pagi Sabtu
I’m not sure, or a general check == 不确定，或一般检查 == Saya tidak pasti, atau pemeriksaan am
LASIK or laser vision correction == LASIK 或激光矫视 == LASIK atau pembetulan penglihatan laser
Retina, floaters or diabetes == 视网膜、飞蚊症或糖尿病 == Retina, bintik terapung atau diabetes
Cornea or eye surface == 眼角膜或眼表 == Kornea atau permukaan mata
Eyelids == 眼睑 == Kelopak mata
A child’s eyes == 儿童眼睛 == Mata kanak-kanak
Squint == 斜视 == Mata juling
Send on WhatsApp == 用 WhatsApp 发送 == Hantar melalui WhatsApp
Opens WhatsApp with your message ready. You can edit it before you send. == 会打开 WhatsApp，信息已经写好，发送前可以修改。 == WhatsApp akan dibuka dengan mesej anda yang sudah siap. Anda boleh mengubahnya sebelum menghantar.
{n} takes bookings by phone. {h}. == {n}接受电话预约。{h}。 == {n} menerima tempahan melalui telefon. {h}.
Hello ISEC, I’d like to book a visit in {c}.\\nAbout: {p}\\nWhen: {w} == 您好 ISEC，我想预约到{c}就诊。\\n问题：{p}\\n时间：{w} == Helo ISEC, saya ingin menempah lawatan di {c}.\\nTentang: {p}\\nBila: {w}
Hello ISEC, I’d like an appointment with {x} in {c}. == 您好 ISEC，我想在{c}预约 {x}。 == Helo ISEC, saya ingin membuat janji temu dengan {x} di {c}.
Hello ISEC == 您好 ISEC == Helo ISEC
Hello ISEC, please send me directions to the new KL centre. == 您好 ISEC，请把吉隆坡新中心的路线发给我。 == Helo ISEC, sila hantar arah ke pusat baharu di KL.
First visit == 初次就诊 == Lawatan pertama
International patients == 国际患者 == Pesakit antarabangsa
Careers == 工作机会 == Kerjaya
Personal data notice == 个人数据保护通知 == Notis data peribadi
Design prototype. Content needs ISEC approval and a KKLIU advertising number before launch. == 设计样本。内容须经 ISEC 批准，并取得 KKLIU 广告编号后才能推出。 == Prototaip reka bentuk. Kandungan memerlukan kelulusan ISEC dan nombor iklan KKLIU sebelum dilancarkan.
Call == 致电 == Telefon
Book == 预约 == Tempah
Pick a city to see its centre. == 选择城市，查看该中心。 == Pilih bandar untuk melihat pusatnya.
Tap a city to see its centre. == 点选城市，查看该中心。 == Ketik bandar untuk melihat pusatnya.
All Malaysian centres close on Sundays and public holidays. == 马来西亚各中心在星期日和公共假期休息。 == Semua pusat di Malaysia tutup pada hari Ahad dan cuti umum.
All about cataract surgery == 白内障手术详情 == Semua tentang pembedahan katarak
View profile == 查看简介 == Lihat profil
{n} doctors == {n} 位医生 == {n} doktor
{n} doctor == {n} 位医生 == {n} doktor
On the home page == 首页内容 == Di laman utama
Skip to the main content == 跳到主要内容 == Terus ke kandungan utama
Questions people ask == 常见问题 == Soalan yang sering ditanya
Will my insurance cover it? == 我的保险能支付吗？ == Adakah insurans saya melindunginya?
If you’re covered by a panel insurer, they may pay us directly. == 如果您的保险公司是我们的合作伙伴，费用可能由他们直接支付。 == Jika syarikat insurans anda ialah panel kami, mereka mungkin membayar kami secara terus.
Check who we work with == 查看合作公司 == Semak panel kami
Cataract surgery | ISEC International Specialist Eye Centre == 白内障手术 | ISEC 国际专科眼科中心 == Pembedahan katarak | ISEC International Specialist Eye Centre
A cataract clouds the lens in your eye. == 白内障会让眼内的晶状体变浑浊。 == Katarak mengeruhkan kanta di dalam mata anda.
It usually comes on slowly and without pain. Glasses can’t sharpen your sight through it. == 它通常慢慢出现，没有疼痛。戴眼镜也无法让视线变清晰。 == Ia biasanya berlaku perlahan-lahan tanpa rasa sakit. Cermin mata tidak dapat menjelaskan penglihatan anda.
What happens on the day == 手术当天的过程 == Apa yang berlaku pada hari pembedahan
Surgery takes the cloudy lens out and puts a clear one in. == 手术会取出浑浊的晶状体，换上清晰的人工晶体。 == Pembedahan mengeluarkan kanta yang keruh dan menggantikannya dengan kanta yang jernih.
An illustration. Results differ from person to person. == 示意图。效果因人而异。 == Ilustrasi sahaja. Hasil berbeza bagi setiap orang.
Signs of a cataract == 白内障的征兆 == Tanda-tanda katarak
They tend to creep up on you. Many people only notice once driving at night or reading gets hard. == 症状往往不知不觉地出现。很多人直到夜间驾驶或阅读变得吃力才察觉。 == Ia datang tanpa disedari. Ramai yang hanya perasan apabila memandu waktu malam atau membaca menjadi sukar.
See what a cataract looks like == 看看白内障患者眼中的世界 == Lihat kesan katarak pada penglihatan
Blurred or misty sight == 视线模糊或像蒙上雾气 == Penglihatan kabur atau berkabus
Glare from lights, mostly at night == 灯光刺眼，夜间尤其明显 == Silau lampu, terutamanya pada waktu malam
Colours that look faded or yellow == 颜色变淡或发黄 == Warna kelihatan pudar atau kekuningan
Glasses that keep needing to change == 经常需要更换眼镜度数 == Cermin mata yang kerap perlu ditukar
Double vision, in rare cases == 少数人会看到重影 == Penglihatan berganda, dalam kes yang jarang berlaku
When is it time for surgery? == 什么时候需要手术？ == Bilakah masa untuk pembedahan?
When your sight gets in the way of daily life. If you’re not sure, a specialist can check. == 当视力影响到日常生活时。如果不确定，可请专科医生检查。 == Apabila penglihatan mengganggu kehidupan harian anda. Jika tidak pasti, pakar boleh memeriksanya.
Aged 60 or over? == 60 岁或以上？ == Berumur 60 tahun ke atas?
Have a full eye exam with drops at least every two years. == 至少每两年做一次全面的散瞳眼科检查。 == Jalani pemeriksaan mata penuh dengan titisan mata sekurang-kurangnya setiap dua tahun.
The operation takes about 10 to 15 minutes. == 手术大约需要 10 至 15 分钟。 == Pembedahan mengambil masa kira-kira 10 hingga 15 minit.
This is phaco surgery, the standard method at ISEC. Here it is, step by step. == 这是超声乳化手术，ISEC 的标准做法。以下是每个步骤。 == Inilah pembedahan fako, kaedah biasa di ISEC. Berikut langkah demi langkah.
Drops numb the eye == 滴眼药水麻醉眼睛 == Titisan mengebaskan mata
Most cataract surgery is day care, using numbing drops and no injection. Most people are awake and relaxed throughout. == 大多数白内障手术当天即可回家，只用麻醉眼药水，不需打针。多数人全程清醒而放松。 == Kebanyakan pembedahan katarak ialah rawatan harian, menggunakan titisan kebas tanpa suntikan. Kebanyakan pesakit sedar dan tenang sepanjang masa.
A small opening is made == 开一个小切口 == Bukaan kecil dibuat
It’s made at the edge of the cornea, the clear front of the eye. It usually needs no stitches. == 切口在角膜边缘，角膜是眼睛前方的透明部分。通常不需缝线。 == Ia dibuat di tepi kornea, bahagian jernih di hadapan mata. Biasanya tidak memerlukan jahitan.
The cloudy lens comes out == 取出浑浊的晶状体 == Kanta yang keruh dikeluarkan
A fine ultrasound probe breaks it into tiny pieces and draws them out. The thin capsule around the lens stays in place. == 细小的超声探头把它打碎并吸出。包住晶状体的薄囊会保留。 == Alat ultrabunyi yang halus memecahkannya kepada serpihan kecil lalu menyedutnya keluar. Kapsul nipis di sekeliling kanta dikekalkan.
A clear lens goes in == 放入清晰的人工晶体 == Kanta jernih dimasukkan
It’s folded to fit through the same opening, then opens up inside the capsule. You won’t see it or feel it. == 人工晶体折叠后经同一切口放入，再在囊内展开。您看不到也感觉不到它。 == Ia dilipat untuk melalui bukaan yang sama, kemudian terbuka di dalam kapsul. Anda tidak akan nampak atau merasainya.
You go home the same day == 当天就能回家 == Anda pulang pada hari yang sama
Many people see clearly within a day, but everyone heals differently. Arrange for someone to take you home. == 很多人一天内就能看清楚，但每个人恢复的速度不同。请安排人接您回家。 == Ramai yang dapat melihat dengan jelas dalam masa sehari, tetapi setiap orang pulih secara berbeza. Aturkan seseorang untuk membawa anda pulang.
Choose what your new lens does. == 选择新晶体的功能。 == Pilih fungsi kanta baharu anda.
Your doctor will ask how much you read, drive at night or use a screen, then talk through what suits your eyes. == 医生会了解您阅读、夜间驾驶和使用屏幕的习惯，再说明哪种适合您的眼睛。 == Doktor akan bertanya tentang tabiat membaca, memandu malam atau menggunakan skrin, kemudian menerangkan apa yang sesuai untuk mata anda.
Single focus == 单焦点 == Fokus tunggal
Multifocal == 多焦点 == Multifokal
Toric == 散光矫正 == Torik
Far: clear == 远处：清晰 == Jauh: jelas
Near: clear == 近处：清晰 == Dekat: jelas
Near: reading glasses == 近处：需戴老花镜 == Dekat: cermin mata membaca
Near: depends on the lens == 近处：视晶体而定 == Dekat: bergantung pada kanta
Set for one distance, usually far. Most people still wear reading glasses. == 只对准一个距离，通常是远处。多数人仍需戴老花镜。 == Ditetapkan untuk satu jarak, biasanya jauh. Kebanyakan orang masih memakai cermin mata membaca.
Works for far, near and the distances between, so you may rely on glasses less. Some people see glare or halos around lights at night. == 兼顾远、中、近距离，可能减少对眼镜的依赖。有些人夜间会看到灯光周围有眩光或光晕。 == Berfungsi untuk jarak jauh, dekat dan pertengahan, jadi anda mungkin kurang bergantung pada cermin mata. Ada yang melihat silau atau lingkaran cahaya di sekeliling lampu pada waktu malam.
Also corrects astigmatism, where the cornea is curved unevenly. The VERION system guides the surgeon in lining it up. == 同时矫正散光，即角膜弧度不均。VERION 系统协助医生对准位置。 == Turut membetulkan astigmatisme, iaitu lengkungan kornea yang tidak sekata. Sistem VERION membantu pakar bedah menyelaraskannya.
An illustration. Not every lens suits every eye. == 示意图。并非每种晶体都适合每个人。 == Ilustrasi sahaja. Tidak semua kanta sesuai untuk setiap mata.
Looking after your eye == 术后护理 == Menjaga mata anda
Some mild discomfort is normal in the first week. Your own doctor’s instructions come first. == 第一周有轻微不适是正常的。请以您医生的指示为准。 == Sedikit rasa tidak selesa adalah biasa pada minggu pertama. Utamakan arahan doktor anda sendiri.
First 24 hours == 最初 24 小时 == 24 jam pertama
Keep the eye patch or shield on. Start your drops when you’re told to. == 不要取下眼罩或护眼罩。按指示的时间开始滴眼药水。 == Kekalkan penutup atau pelindung mata. Mulakan titisan mata apabila diarahkan.
First week == 第一周 == Minggu pertama
Wear the shield when you sleep. Keep water out of the eye, don’t press on it, and don’t lift anything over 10 kg. Reading, television and walks are fine. == 睡觉时戴护眼罩。不要让水进入眼睛，不要按压，不要提超过 10 公斤的重物。可以阅读、看电视和散步。 == Pakai pelindung semasa tidur. Jangan biarkan air masuk ke mata, jangan tekan mata, dan jangan angkat apa-apa melebihi 10 kg. Membaca, menonton televisyen dan berjalan kaki dibenarkan.
Two to four weeks == 两至四周 == Dua hingga empat minggu
Leave off mascara, eyeliner and other eye make-up for at least this long. == 至少在这段时间内不要使用睫毛膏、眼线和其他眼部化妆品。 == Jangan pakai maskara, celak dan solekan mata lain sekurang-kurangnya sepanjang tempoh ini.
Your check-up == 复诊 == Pemeriksaan susulan
Come to every appointment, even if you see well. Ask your doctor when you can drive and go back to work. == 即使看得清楚，也请按时复诊。何时可以开车和上班，请询问医生。 == Hadiri setiap janji temu walaupun penglihatan anda baik. Tanya doktor bila anda boleh memandu dan kembali bekerja.
After surgery, call us straight away for any of these. == 手术后如有以下任何情况，请立即致电。 == Selepas pembedahan, hubungi kami segera jika mengalami mana-mana yang berikut.
Ask for the nursing staff. == 请转接护理人员。 == Minta bercakap dengan jururawat.
Severe pain, or pain that won’t go == 剧痛，或疼痛持续不退 == Sakit yang teruk atau tidak hilang
A lot of discharge == 分泌物很多 == Lelehan mata yang banyak
Sight that suddenly gets worse == 视力突然变差 == Penglihatan tiba-tiba merosot
Is it done with a laser? == 是用激光做的吗？ == Adakah ia menggunakan laser?
Usually not. The standard method uses ultrasound. ISEC also offers laser cataract surgery, so ask your surgeon whether it would make a difference for you. == 通常不是。标准做法使用超声波。ISEC 也提供激光白内障手术，可询问医生对您是否有分别。 == Biasanya tidak. Kaedah biasa menggunakan ultrabunyi. ISEC juga menawarkan pembedahan katarak laser, jadi tanya pakar bedah sama ada ia memberi perbezaan untuk anda.
What are the risks? == 有什么风险？ == Apakah risikonya?
In most cases sight improves. But as with any operation, problems can happen during or after surgery, and some are serious enough to affect your sight. Your surgeon will go through your own risks with you. == 大多数情况下视力会改善。但和任何手术一样，术中或术后都可能出现问题，有些严重到会影响视力。医生会向您说明您个人的风险。 == Dalam kebanyakan kes, penglihatan bertambah baik. Namun seperti mana-mana pembedahan, masalah boleh berlaku semasa atau selepasnya, dan ada yang cukup serius untuk menjejaskan penglihatan. Pakar bedah akan menerangkan risiko anda sendiri.
Will I still need glasses? == 我还需要戴眼镜吗？ == Adakah saya masih memerlukan cermin mata?
That depends on the lens. With a single-focus lens, most people still need reading glasses. A multifocal lens can reduce how often you need them. == 视晶体而定。使用单焦点晶体，多数人仍需戴老花镜。多焦点晶体可以减少戴眼镜的次数。 == Ia bergantung pada kanta. Dengan kanta fokus tunggal, kebanyakan orang masih memerlukan cermin mata membaca. Kanta multifokal boleh mengurangkan keperluan itu.
Does the new lens wear out? == 新晶体会用坏吗？ == Adakah kanta baharu akan haus?
No. It’s made to last a lifetime and needs no care from you. == 不会。它的设计可使用一生，不需保养。 == Tidak. Ia dibuat untuk tahan seumur hidup dan tidak memerlukan penjagaan.
Can a cataract spread to my other eye? == 白内障会传到另一只眼睛吗？ == Bolehkah katarak merebak ke mata sebelah lagi?
No. But both eyes can develop one, because the most common cause is ageing. == 不会。但两只眼睛都可能出现白内障，因为最常见的原因是年龄增长。 == Tidak. Tetapi kedua-dua mata boleh mengalaminya kerana punca paling biasa ialah penuaan.
Doctors who treat cataracts == 治疗白内障的医生 == Doktor yang merawat katarak
Show me doctors in == 显示以下城市的医生 == Tunjukkan doktor di
Have your eyes checked for a cataract. == 预约白内障检查。 == Periksa mata anda untuk katarak.
A cloudy lens turning clear, with the Kuala Lumpur skyline coming into focus through it == 浑浊的晶状体逐渐变清，吉隆坡天际线在其中清晰浮现 == Kanta keruh menjadi jernih, dengan pemandangan Kuala Lumpur semakin jelas melaluinya
Cross-section of the eye, showing each step of the operation == 眼睛剖面图，显示手术的每个步骤 == Keratan rentas mata yang menunjukkan setiap langkah pembedahan
Type of lens == 晶体类型 == Jenis kanta
Numbing drops == 麻醉眼药水 == Titisan kebas
An opening of 2 to 2.5 mm == 2 至 2.5 毫米的切口 == Bukaan 2 hingga 2.5 mm
Ultrasound breaks up the cloudy lens == 超声波打碎浑浊的晶状体 == Ultrabunyi memecahkan kanta yang keruh
The new lens == 新晶体 == Kanta baharu
Light reaches the back of the eye == 光线到达眼底 == Cahaya sampai ke belakang mata
Dr. Wong Jun Shyan | ISEC International Specialist Eye Centre == Dr. Wong Jun Shyan | ISEC 国际专科眼科中心 == Dr. Wong Jun Shyan | ISEC International Specialist Eye Centre
Dr. Wong Jun Shyan == Dr. Wong Jun Shyan == Dr. Wong Jun Shyan
Retina, vitreous and cataract specialist == 视网膜、玻璃体及白内障专科医生 == Pakar retina, vitreus dan katarak
Consultant ophthalmologist. Chief Executive Officer, ISEC Healthcare Ltd. == 眼科顾问医生。ISEC Healthcare Ltd. 首席执行官。 == Pakar perunding oftalmologi. Ketua Pegawai Eksekutif, ISEC Healthcare Ltd.
Book with Dr. Wong == 预约 Dr. Wong == Tempah dengan Dr. Wong
What Dr. Wong treats == Dr. Wong 的诊治范围 == Rawatan oleh Dr. Wong
Moving on 11 January 2027 == 2027 年 1 月 11 日搬迁 == Berpindah pada 11 Januari 2027
Languages == 语言 == Bahasa
Medical council no. == 医药理事会编号 == No. Majlis Perubatan
Trained in Singapore, Melbourne and Boston == 在新加坡、墨尔本和波士顿受训 == Dilatih di Singapura, Melbourne dan Boston
Two fellowships in vitreoretinal surgery, the operations that treat the back of the eye. == 曾两度完成玻璃体视网膜手术专科培训，即治疗眼底的手术。 == Dua latihan felo dalam pembedahan vitreoretina, iaitu pembedahan yang merawat bahagian belakang mata.
Medical degree (MBBS) == 医学学士学位（MBBS） == Ijazah perubatan (MBBS)
National University of Singapore == 新加坡国立大学 == Universiti Nasional Singapura
Master of Medicine in Ophthalmology == 眼科医学硕士 == Sarjana Perubatan Oftalmologi
Fellow of the Royal College of Surgeons == 皇家外科学院院士 == Felo Royal College of Surgeons
Edinburgh == 爱丁堡 == Edinburgh
Fellowship in vitreoretinal surgery == 玻璃体视网膜手术专科培训 == Latihan felo pembedahan vitreoretina
Royal Victorian Eye and Ear Hospital, Melbourne == 墨尔本皇家维多利亚眼耳医院 == Royal Victorian Eye and Ear Hospital, Melbourne
Beetham Eye Institute, Joslin Diabetes Centre and Harvard Medical School, Boston == 波士顿 Beetham 眼科研究所、Joslin 糖尿病中心及哈佛医学院 == Beetham Eye Institute, Joslin Diabetes Centre dan Harvard Medical School, Boston
papers in scientific journals == 篇科学期刊论文 == kertas dalam jurnal saintifik
As listed by ISEC. Dr. Wong is also a member of the Retina Society, USA. == 数据来自 ISEC。Dr. Wong 也是美国视网膜学会会员。 == Seperti yang disenaraikan oleh ISEC. Dr. Wong juga ahli Retina Society, Amerika Syarikat.
Others who treat the retina in Kuala Lumpur == 吉隆坡其他视网膜医生 == Doktor retina lain di Kuala Lumpur
Cross-section of the eye, highlighting the part being treated == 眼睛剖面图，标出治疗的部位 == Keratan rentas mata yang menunjukkan bahagian yang dirawat
Hello ISEC, I’d like an appointment with {x} in {c}.\\nWhen: {w} == 您好 ISEC，我想预约{c}的 {x}。\\n时间：{w} == Helo ISEC, saya ingin membuat janji temu dengan {x} di {c}.\\nMasa: {w}
Dr. Then Kong Yong | ISEC International Specialist Eye Centre == Dr. Then Kong Yong | ISEC 国际专科眼科中心 == Dr. Then Kong Yong | ISEC International Specialist Eye Centre
Dr. Kok Howe Sen | ISEC International Specialist Eye Centre == Dr. Kok Howe Sen | ISEC 国际专科眼科中心 == Dr. Kok Howe Sen | ISEC International Specialist Eye Centre
Dr. Then Kong Yong == Dr. Then Kong Yong == Dr. Then Kong Yong
Dr. Kok Howe Sen == Dr. Kok Howe Sen == Dr. Kok Howe Sen
Consultant ophthalmologist == 眼科顾问医生 == Pakar perunding oftalmologi
Cornea, external eye and cataract specialist == 眼角膜、外眼及白内障专科医生 == Pakar kornea, mata luaran dan katarak
Book with Dr. Then == 预约 Dr. Then == Tempah dengan Dr. Then
What Dr. Then treats == Dr. Then 的诊治范围 == Rawatan oleh Dr. Then
Cornea and external eye diseases == 眼角膜与外眼疾病 == Penyakit kornea dan mata luaran
The cornea is the clear window at the front of the eye. External eye diseases affect the parts around it, such as the white of the eye and the eyelids. == 眼角膜是眼睛最前面的透明“窗口”。外眼疾病影响它周围的部位，例如眼白和眼睑。 == Kornea ialah tingkap jernih di hadapan mata. Penyakit mata luaran melibatkan bahagian di sekelilingnya, seperti bahagian putih mata dan kelopak mata.
Everything you see passes through the cornea first. == 您看到的一切，都先经过眼角膜。 == Semua yang anda lihat melalui kornea dahulu.
When it’s scarred or changes shape, sight blurs. ISEC’s cornea treatments include corneal transplant, cross-linking for keratoconus, and pterygium surgery. == 眼角膜留疤或变形时，视力会变得模糊。ISEC 的眼角膜治疗包括角膜移植、圆锥角膜交联治疗和翼状胬肉手术。 == Apabila kornea berparut atau berubah bentuk, penglihatan menjadi kabur. Rawatan kornea di ISEC termasuk pemindahan kornea, cross-linking untuk keratokonus dan pembedahan pterigium.
A blank eye-drop bottle, glasses and a glass of water on a bedside table == 床头柜上的空白眼药水瓶、眼镜和一杯水 == Botol titisan mata tanpa label, cermin mata dan segelas air di atas meja sisi katil
Could it be dry eye? == 会不会是干眼症？ == Mungkinkah mata kering?
Many of our patients have dry eye. These are the common signs. If they don’t go away, have your eyes checked. == 我们有许多病人患有干眼症。以下是常见症状。如果症状持续，请检查眼睛。 == Ramai pesakit kami mengalami mata kering. Inilah tanda-tanda biasa. Jika ia tidak hilang, dapatkan pemeriksaan mata.
A gritty feeling == 有沙砾感 == Rasa berpasir
Or a feeling that something is in your eye. == 或觉得眼睛里有东西。 == Atau rasa seperti ada sesuatu di dalam mata.
Watery eyes == 流眼泪 == Mata berair
A sore, dry surface can make your eyes water more. == 眼表干涩不适时，反而会更常流泪。 == Permukaan mata yang kering dan tidak selesa boleh membuat mata lebih berair.
Mucus in the morning == 早晨有黏液分泌物 == Lendir pada waktu pagi
You may notice it when you wake up. == 醒来时可能会发现。 == Anda mungkin menyedarinya apabila bangun tidur.
Qualified in the United Kingdom == 在英国取得专业资格 == Berkelayakan dari United Kingdom
Medical degree, master’s and specialist training certificate, all from the UK. == 医学学位、硕士学位和专科培训证书均在英国取得。 == Ijazah perubatan, sarjana dan sijil latihan pakar, semuanya dari UK.
University of London == 伦敦大学 == University of London
Master of Science == 理学硕士 == Sarjana Sains
London == 伦敦 == London
Certificate of Completion of Training == 专科培训完成证书（CCT） == Sijil Tamat Latihan Pakar (CCT)
United Kingdom == 英国 == United Kingdom
Others who treat the cornea in Kuala Lumpur == 吉隆坡其他眼角膜医生 == Doktor kornea lain di Kuala Lumpur
Uveitis, medical retina and cataract specialist == 葡萄膜炎、内科视网膜及白内障专科医生 == Pakar uveitis, retina perubatan dan katarak
Book with Dr. Kok == 预约 Dr. Kok == Tempah dengan Dr. Kok
What Dr. Kok treats == Dr. Kok 的诊治范围 == Rawatan oleh Dr. Kok
Uveitis and eye inflammation == 葡萄膜炎与眼部炎症 == Uveitis dan keradangan mata
Inflammation in the eye’s middle layer, which includes the iris. It can also affect the layers next to it. == 眼球中间层（包括虹膜）的炎症，也可能影响相邻的组织层。 == Keradangan pada lapisan tengah mata, termasuk iris. Ia juga boleh melibatkan lapisan di sebelahnya.
A scan shows what’s happening at the back of your eye. == 一次扫描，看清眼底的情况。 == Imbasan menunjukkan apa yang berlaku di bahagian belakang mata anda.
ISEC’s retinal tests include OCT scans and fluorescein angiography. Treatments include anti-VEGF therapy. == ISEC 的视网膜检查包括 OCT 扫描和荧光血管造影，治疗包括抗 VEGF 治疗。 == Ujian retina di ISEC termasuk imbasan OCT dan angiografi fluorescein. Rawatan termasuk terapi anti-VEGF.
A person with silver hair reading a book by a bright window == 一位银发人士在明亮的窗边看书 == Seorang berambut perak membaca buku di tepi tingkap yang cerah
Could it be uveitis? == 会不会是葡萄膜炎？ == Mungkinkah uveitis?
You may not have all of these signs, and they can be mild or severe. Uveitis needs prompt treatment, so have them checked soon. == 您不一定会出现所有症状，轻重也因人而异。葡萄膜炎需要及时治疗，请尽快检查。 == Anda mungkin tidak mengalami semua tanda ini, dan tahapnya boleh ringan atau teruk. Uveitis perlu dirawat segera, jadi dapatkan pemeriksaan secepat mungkin.
Blurred sight with floaters == 视线模糊并有飞蚊 == Penglihatan kabur dengan bintik terapung
Small spots or threads that drift across what you see. == 小黑点或细丝在视线中飘动。 == Bintik atau benang halus yang bergerak merentasi penglihatan anda.
Light hurts your eyes == 光线让眼睛疼痛 == Cahaya menyakitkan mata
Bright rooms or sunshine feel painful. == 明亮的房间或阳光会让您感到疼痛。 == Bilik terang atau cahaya matahari terasa menyakitkan.
A red eye == 眼睛发红 == Mata merah
Slightly pink or very red. == 可能微微发红，也可能很红。 == Sedikit merah atau sangat merah.
Qualified in Ireland, then Moorfields in London == 在爱尔兰取得资格，后于伦敦 Moorfields 深造 == Berkelayakan dari Ireland, kemudian Moorfields di London
Two fellowships at Moorfields Eye Hospital: one in uveitis, one in medical retina. == 在 Moorfields 眼科医院完成两项专科培训：葡萄膜炎和内科视网膜。 == Dua latihan felo di Moorfields Eye Hospital: satu dalam uveitis, satu dalam retina perubatan.
Medical degree (MB BCh BAO) == 医学学士学位（MB BCh BAO） == Ijazah perubatan (MB BCh BAO)
Royal College of Surgeons in Ireland == 爱尔兰皇家外科学院 == Royal College of Surgeons in Ireland
Licentiate of the Royal Colleges of Physicians and Surgeons == 皇家内科及外科学院执业资格 == Lesen Royal Colleges of Physicians and Surgeons
Ireland == 爱尔兰 == Ireland
Fellow of the Royal College of Ophthalmologists == 皇家眼科医学院院士 == Felo Royal College of Ophthalmologists
Fellowship in uveitis == 葡萄膜炎专科培训 == Latihan felo uveitis
Moorfields Eye Hospital, London == 伦敦 Moorfields 眼科医院 == Moorfields Eye Hospital, London
Fellowship in medical retina == 内科视网膜专科培训 == Latihan felo retina perubatan
Your first visit | ISEC International Specialist Eye Centre == 初次就诊 | ISEC 国际专科眼科中心 == Lawatan pertama anda | ISEC International Specialist Eye Centre
Your first visit, from start to finish. == 初次就诊，全程了解。 == Lawatan pertama anda, dari mula hingga akhir.
Allow up to an hour. Here’s what to bring and what will happen. == 请预留最多一小时。以下是需要携带的物品和就诊过程。 == Peruntukkan masa sehingga sejam. Inilah yang perlu dibawa dan apa yang akan berlaku.
What to bring == 需要带什么 == Apa yang perlu dibawa
The glasses you normally wear == 您平时戴的眼镜 == Cermin mata yang biasa anda pakai
Letters, reports and scans == 转介信、报告和扫描片 == Surat, laporan dan imbasan
Anything your doctor or optician gave you about your eyes. == 医生或验光师给您的任何眼睛资料。 == Apa-apa tentang mata anda daripada doktor atau pakar optik.
Someone to take you home == 陪您回家的人 == Seseorang untuk membawa anda pulang
Drops can leave your sight bright and blurry for a while. == 眼药水可能使您的视线短时间内发亮和模糊。 == Titisan mata boleh membuat penglihatan silau dan kabur buat sementara.
What happens in the hour == 这一小时会做什么 == Apa yang berlaku dalam sejam itu
Ask anything you like. It helps to write your questions down before you come. == 有任何问题都可以问。来之前先写下问题会很有帮助。 == Tanyalah apa sahaja. Elok tulis soalan anda sebelum datang.
Soft contact lenses and LASIK == 软性隐形眼镜与 LASIK == Kanta lekap lembut dan LASIK
If you’re coming about LASIK, leave them out for at least one week before. == 如果是为 LASIK 而来，请至少提前一周停戴。 == Jika anda datang untuk LASIK, tanggalkan sekurang-kurangnya seminggu sebelumnya.
Hard or semi-rigid lenses and LASIK == 硬性或半硬性隐形眼镜与 LASIK == Kanta lekap keras atau separa keras dan LASIK
Leave these out for at least two weeks before. == 请至少提前两周停戴。 == Tanggalkan sekurang-kurangnya dua minggu sebelumnya.
How long will my first visit take? == 初次就诊需要多久？ == Berapa lamakah lawatan pertama saya?
Allow up to an hour. That includes about 30 minutes for the drops to work, if you need them. == 请预留最多一小时。如需滴眼药水，其中约 30 分钟是等待药效。 == Peruntukkan masa sehingga sejam. Ini termasuk kira-kira 30 minit untuk titisan berkesan, jika anda memerlukannya.
Can I drive home afterwards? == 之后我可以自己开车回家吗？ == Bolehkah saya memandu pulang selepas itu?
Plan not to. If you have drops, your sight may be bright and blurry for a while, so arrange a lift. == 请不要这样安排。滴药后视线可能会短时间发亮和模糊，请安排人接送。 == Elakkan. Jika anda diberi titisan, penglihatan mungkin silau dan kabur seketika, jadi aturkan orang untuk menghantar anda.
I don’t know which doctor I need. What should I do? == 我不知道该看哪位医生，怎么办？ == Saya tidak tahu doktor mana yang saya perlukan. Apa patut saya buat?
Call +603-2284 8989 or email enquiries@isec.my and tell us what you’ve noticed. We’ll point you to the right specialist. == 请致电 +603-2284 8989 或电邮 enquiries@isec.my，告诉我们您的情况。我们会为您介绍合适的专科医生。 == Hubungi +603-2284 8989 atau e-mel enquiries@isec.my dan beritahu apa yang anda alami. Kami akan mencadangkan pakar yang sesuai.
Which languages do you speak at reception? == 前台会说哪些语言？ == Bahasa apakah yang digunakan di kaunter penerimaan?
English, Chinese, Bahasa Malaysia and Tamil. == 英语、中文、马来语和淡米尔语。 == Inggeris, Cina, Bahasa Malaysia dan Tamil.
Ready to book your first visit? == 准备预约初次就诊了吗？ == Sedia menempah lawatan pertama anda?
A first visit == 初次就诊 == Lawatan pertama
International patients | ISEC International Specialist Eye Centre == 国际病人 | ISEC 国际专科眼科中心 == Pesakit antarabangsa | ISEC International Specialist Eye Centre
Flying in to see an eye specialist? == 要飞来看眼科专科医生？ == Terbang ke sini untuk berjumpa pakar mata?
Our reception team speaks English, Chinese, Bahasa Malaysia and Tamil. Start with a message, and we’ll help you plan the rest. == 我们的前台会说英语、中文、马来语和淡米尔语。先发信息给我们，其余的我们协助您安排。 == Kakitangan penerimaan kami bertutur dalam bahasa Inggeris, Cina, Bahasa Malaysia dan Tamil. Mulakan dengan satu mesej, dan kami akan membantu anda merancang selebihnya.
Message us == 给我们发信息 == Hantar mesej
How long to stay == 需要停留多久 == Tempoh penginapan
Before you fly == 启程之前 == Sebelum anda terbang
Four things to sort out before you book your flight. == 订机票前，先处理好这四件事。 == Empat perkara untuk diuruskan sebelum menempah penerbangan.
Make an appointment first == 先预约 == Buat janji temu dahulu
Tell us about your eyes and our reception will help you choose the right doctor. == 告诉我们您的眼睛情况，前台会协助您选择合适的医生。 == Ceritakan tentang mata anda dan kaunter penerimaan akan membantu memilih doktor yang sesuai.
Collect your records == 整理病历 == Kumpulkan rekod anda
Bring your old medical reports and scans with you. == 请带上以往的医疗报告和扫描片。 == Bawa laporan perubatan dan imbasan lama anda.
Check if you need a visa == 查看是否需要签证 == Semak sama ada anda memerlukan visa
If you do, ask us for a doctor’s letter to support your application. We can email it. == 如果需要，可向我们索取医生信函以支持申请。我们可用电邮发送。 == Jika perlu, minta surat doktor untuk menyokong permohonan anda. Kami boleh menghantarnya melalui e-mel.
Leave your contact lenses out for LASIK == 做 LASIK 前停戴隐形眼镜 == Tanggalkan kanta lekap untuk LASIK
Soft lenses for one week, hard or semi-rigid lenses for two weeks. == 软性镜片停戴一周，硬性或半硬性镜片停戴两周。 == Kanta lembut selama seminggu, kanta keras atau separa keras selama dua minggu.
How many nights to stay == 需要住几晚 == Berapa malam perlu menginap
nights for cataract surgery == 晚：白内障手术 == malam untuk pembedahan katarak
nights for LASIK == 晚：LASIK == malam untuk LASIK
nights or more for complex retina surgery == 晚或以上：复杂的视网膜手术 == malam atau lebih untuk pembedahan retina yang kompleks
A guide only. Your doctor will confirm. Most planned operations are done from Monday to Friday. == 仅供参考，请以医生的说明为准。大多数预定手术在周一至周五进行。 == Panduan sahaja. Doktor anda akan mengesahkannya. Kebanyakan pembedahan terancang dijalankan dari Isnin hingga Jumaat.
By taxi == 乘出租车 == Dengan teksi
Allow about 45 minutes from Kuala Lumpur International Airport. == 从吉隆坡国际机场出发约需 45 分钟。 == Kira-kira 45 minit dari Lapangan Terbang Antarabangsa Kuala Lumpur.
By train == 乘火车 == Dengan kereta api
Airport trains and buses run to KL Sentral, where you can change for the rest of the way. == 机场火车和巴士都到吉隆坡中央车站，可在那里转车。 == Kereta api dan bas lapangan terbang pergi ke KL Sentral, tempat anda boleh bertukar untuk meneruskan perjalanan.
Our Kuala Lumpur centre moves on 11 January 2027. == 我们的吉隆坡中心将于 2027 年 1 月 11 日搬迁。 == Pusat kami di Kuala Lumpur berpindah pada 11 Januari 2027.
Tell us when you’d like to come. == 告诉我们您想什么时候来。 == Beritahu kami bila anda ingin datang.
Treatment for a patient from overseas == 海外病人就诊 == Rawatan untuk pesakit dari luar negara
Careers | ISEC International Specialist Eye Centre == 加入我们 | ISEC 国际专科眼科中心 == Kerjaya | ISEC International Specialist Eye Centre
Help people see better. == 帮助人们看得更清楚。 == Bantu orang melihat dengan lebih jelas.
We look for people with and without a medical background who care about sight. == 无论有没有医疗背景，只要您关心视力健康，我们都欢迎。 == Kami mencari mereka yang prihatin tentang penglihatan, sama ada berlatar belakang perubatan atau tidak.
Email your CV == 电邮您的简历 == E-mel CV anda
What you get == 员工福利 == Apa yang anda dapat
Benefits for our staff include all of these. ISEC is an equal opportunity employer. == 员工福利包括以下各项。ISEC 提供平等就业机会。 == Faedah kakitangan kami termasuk semua ini. ISEC ialah majikan yang memberi peluang sama rata.
Medical insurance == 医疗保险 == Insurans perubatan
Paid annual leave and sick leave == 有薪年假和病假 == Cuti tahunan dan cuti sakit bergaji
Lower prices on eye care and medicine == 眼科护理和药物优惠 == Harga lebih rendah untuk penjagaan mata dan ubat
Parking allowance == 停车津贴 == Elaun letak kereta
Long-service gratuity == 长期服务酬金 == Ganjaran perkhidmatan lama
Regular training in-house == 定期内部培训 == Latihan dalaman berkala
A third of our patients travel far to see us. == 三分之一的病人远道而来。 == Satu pertiga pesakit kami datang dari jauh.
How to apply == 如何申请 == Cara memohon
Send everything in one email to our HR team. == 请把所有资料放在一封电邮中发给人力资源部。 == Hantar semuanya dalam satu e-mel kepada pasukan HR kami.
Your CV == 您的简历 == CV anda
A letter saying what you’d like to do == 说明您想做什么工作的信 == Surat yang menyatakan kerja yang anda minati
Glasses, a glasses case and an envelope on a table == 桌上的眼镜、眼镜盒和信封 == Cermin mata, bekasnya dan sampul surat di atas meja
A bright hotel room overlooking Kuala Lumpur == 可眺望吉隆坡的明亮酒店房间 == Bilik hotel yang cerah menghadap Kuala Lumpur
Gloved hands holding a small clear lens in tweezers == 戴手套的双手用镊子夹着一片小小的透明晶体 == Tangan bersarung memegang kanta jernih yang kecil dengan penyepit
Personal data notice | ISEC International Specialist Eye Centre == 个人数据保护通知 | ISEC 国际专科眼科中心 == Notis data peribadi | ISEC International Specialist Eye Centre
How we look after your personal data. == 我们如何保护您的个人数据。 == Cara kami menjaga data peribadi anda.
What we use it for == 用途 == Tujuan penggunaannya
Your medical record == 您的病历 == Rekod perubatan anda
Appointments == 预约 == Janji temu
Emergencies == 紧急情况 == Kecemasan
Tests and second opinions == 检查和其他医生的意见 == Ujian dan pendapat kedua
When we share it == 何时会提供给他人 == Bila kami berkongsi data
You agree in writing == 您书面同意 == Anda bersetuju secara bertulis
The law or a court requires it == 法律或法庭要求 == Dikehendaki oleh undang-undang atau mahkamah
Another healthcare provider is helping with your care == 其他医疗机构协助您的治疗 == Penyedia kesihatan lain membantu rawatan anda
They must also follow Malaysia’s personal data law. == 他们也必须遵守马来西亚的个人数据保护法。 == Mereka juga mesti mematuhi undang-undang data peribadi Malaysia.
Read the full notice == 阅读完整通知 == Baca notis penuh
This page is a summary. The full notice is the one that applies. == 本页只是摘要，以完整通知为准。 == Halaman ini ringkasan sahaja. Notis penuh ialah yang terpakai.
Open the full notice == 打开完整通知 == Buka notis penuh
Questions about your data? == 对您的数据有疑问？ == Ada soalan tentang data anda?
Prefer email? == 想用电邮联系？ == Lebih suka e-mel?
When you become a patient, you agree that ISEC can use your personal and medical details. Here’s what for, and who sees them. == 成为病人即表示您同意 ISEC 使用您的个人和医疗资料。以下说明用途，以及谁能看到。 == Apabila menjadi pesakit, anda bersetuju ISEC boleh menggunakan butiran peribadi dan perubatan anda. Inilah tujuannya, dan siapa yang melihatnya.
We use your details to treat you and stay in touch with you. == 我们使用您的资料为您治疗，并与您保持联系。 == Kami menggunakan butiran anda untuk merawat dan menghubungi anda.
Details such as your name and phone number are kept with your clinical history, so your doctor has the full picture at each visit. == 您的姓名、电话等资料会与就诊记录一起保存，让医生每次都能全面了解您的情况。 == Butiran seperti nama dan nombor telefon disimpan bersama sejarah klinikal anda, supaya doktor mendapat gambaran penuh pada setiap lawatan.
We may contact you to confirm a visit, remind you about it, or answer something you’ve asked. == 我们可能会联系您，以确认或提醒预约，或回复您的询问。 == Kami mungkin menghubungi anda untuk mengesahkan lawatan, mengingatkan anda, atau menjawab pertanyaan anda.
If something urgent happens, we may need to reach you or your family. == 如发生紧急情况，我们可能需要联系您或您的家人。 == Jika berlaku kecemasan, kami mungkin perlu menghubungi anda atau keluarga anda.
If you need an outside test or another doctor’s opinion, we may pass your details to the healthcare provider doing it. == 如需在外检查或征询其他医生的意见，我们可能会把您的资料交给负责的医疗机构。 == Jika anda memerlukan ujian luar atau pendapat doktor lain, kami mungkin memberikan butiran anda kepada penyedia kesihatan yang menjalankannya.
Two people’s hands passing a closed folder across a desk == 两个人隔着桌子递交一份合上的文件夹 == Tangan dua orang menyerahkan fail tertutup di atas meja
Your records aren’t given to anyone outside ISEC, except in these cases. == 除以下情况外，您的病历不会提供给 ISEC 以外的任何人。 == Rekod anda tidak diberikan kepada sesiapa di luar ISEC, kecuali dalam keadaan berikut.
For example, when you ask for a medical report, or want your records sent to another doctor. == 例如，您要求出具医疗报告，或希望把病历转给其他医生时。 == Contohnya, apabila anda meminta laporan perubatan, atau mahu rekod dihantar kepada doktor lain.
We have to hand over what the law or the court order asks for. == 我们必须提供法律或法庭命令所要求的资料。 == Kami mesti menyerahkan apa yang diminta oleh undang-undang atau perintah mahkamah.
Who at ISEC can see my records? == ISEC 的哪些人能看到我的病历？ == Siapakah di ISEC yang boleh melihat rekod saya?
Only staff who are authorised to. Everyone who handles your records must keep them secure and confidential. == 只有获授权的员工。所有处理您病历的人都必须确保其安全和保密。 == Hanya kakitangan yang diberi kebenaran. Semua yang mengendalikan rekod anda mesti memastikannya selamat dan sulit.
Can I get a copy of my medical report? == 我可以索取医疗报告吗？ == Bolehkah saya mendapatkan salinan laporan perubatan saya?
Yes. Ask us, and give your consent in writing. The same applies if you’d like it sent to someone else, such as your insurer or another doctor. == 可以。请向我们提出，并给予书面同意。如果您希望把报告交给其他人，例如保险公司或其他医生，也同样如此。 == Boleh. Mintalah daripada kami dan beri persetujuan bertulis. Perkara yang sama terpakai jika anda mahu ia dihantar kepada orang lain, seperti syarikat insurans atau doktor lain.
Can I see or correct the details you hold? == 我可以查看或更正你们保存的资料吗？ == Bolehkah saya melihat atau membetulkan butiran yang disimpan?
Yes. Malaysia’s Personal Data Protection Act gives you the right to ask for your personal data and to have mistakes corrected. Call or email us to start. == 可以。马来西亚《个人数据保护法》赋予您索取个人数据和要求更正错误的权利。请致电或电邮我们。 == Boleh. Akta Perlindungan Data Peribadi Malaysia memberi anda hak untuk meminta data peribadi anda dan membetulkan kesilapan. Hubungi atau e-mel kami untuk bermula.
Can I withdraw my consent? == 我可以撤回同意吗？ == Bolehkah saya menarik balik persetujuan?
Yes, by telling us in writing. We may still have to keep some records by law, and it could affect the care we’re able to give you. Talk to us first if you’re unsure. == 可以，请以书面通知我们。依法我们可能仍需保留部分记录，这也可能影响我们能为您提供的治疗。如不确定，请先与我们沟通。 == Boleh, dengan memaklumkan kami secara bertulis. Kami mungkin masih perlu menyimpan sebahagian rekod mengikut undang-undang, dan ia boleh menjejaskan rawatan yang dapat kami berikan. Berbincanglah dengan kami dahulu jika tidak pasti.
What happens when I book on WhatsApp? == 用 WhatsApp 预约时会怎样？ == Apa yang berlaku apabila saya menempah melalui WhatsApp?
The form on this website only writes the message for you. Nothing reaches us until you press send in WhatsApp, which has its own privacy terms. You can leave out anything you’d rather tell us in person. == 本网站的表格只是替您写好信息。您在 WhatsApp 按下发送之前，我们不会收到任何内容。WhatsApp 有自己的隐私条款。想当面说的内容，可以先不写。 == Borang di laman web ini hanya menulis mesej untuk anda. Kami tidak menerima apa-apa sehingga anda menekan hantar di WhatsApp, yang mempunyai terma privasinya sendiri. Anda boleh tinggalkan apa-apa yang ingin diberitahu secara bersemuka.
What does this website remember about me? == 本网站会记住我的哪些资料？ == Apakah yang diingati oleh laman web ini tentang saya?
Only the language you chose, and that stays on your own device. The booking form doesn’t save your answers. == 只有您选择的语言，而且只保存在您自己的设备上。预约表格不会保存您的回答。 == Hanya bahasa yang anda pilih, dan ia kekal pada peranti anda sendiri. Borang tempahan tidak menyimpan jawapan anda.
Which ISEC companies does this cover? == 这适用于哪些 ISEC 公司？ == Syarikat ISEC manakah yang diliputi?
ISEC Sdn. Bhd. and its related and affiliated companies. == ISEC Sdn. Bhd. 及其关联和附属公司。 == ISEC Sdn. Bhd. serta syarikat berkaitan dan sekutunya.
Can’t find your answer? Send us a message and we’ll help. == 没找到答案？给我们发信息，我们会协助您。 == Tidak jumpa jawapan? Hantar mesej dan kami akan membantu.
Ask on WhatsApp == 用 WhatsApp 询问 == Tanya melalui WhatsApp
Two recent character references == 两份近期品格推荐信 == Dua surat rujukan peribadi yang terkini
From people who know you through work. == 由工作上认识您的人撰写。 == Daripada orang yang mengenali anda melalui kerja.
`;
// Chinese names as ISEC prints them on isec.my/cn. Doctors without one there keep their English name.
const NAMES_ZH = { 'Dr. Wong Jun Shyan': '黄俊贤', 'Dr. Choong Yee Fong': '钟宇峰', 'Dr. Michael S. H. Law': '刘世豪', 'Dr. Fang Seng Kheong': '方承强', 'Dr. Kok Howe Sen': '郭豪生', 'Dr. Lim Kian Seng': '林健成', 'Dr. Cheah May Hong': '谢美凤', 'Dr. Then Kong Yong': '郑康勇', 'Dr. Ronald Arun Das': '罗纳德', 'Datin Dr. Teoh Su Lin': '张淑玲', 'Ms. Anne Tang CK': '郑秋娟', 'Ms. Tang Shin Ying': '陈芯盈', 'Dr. Gan Eng Hui': '颜荣辉', 'Dr. Chan Jan Bond': '陈政榜', 'Dr. Ho Whye Onn': '何维安', 'Dr. Alan Ang Jin Soon': '洪仁顺', 'Dr. Tsiang Ung': '洪君翔', 'Dr. Adrian Tey': '郑拨坚', 'Dr. Chua Chung Nen': '蔡钟能', 'Dr. Robert Yeo Kim Chuan': '杨金全', 'Dr. Danny Wong': '黄友明', 'Dr. Liu Han Seng': '刘汉盛' };
const LANG = (() => { const ok = ['en', 'zh', 'ms'], q = new URLSearchParams(location.search).get('lang'); let s; try { s = localStorage.lang; if (ok.includes(q)) localStorage.lang = q; } catch {} return ok.includes(q) ? q : ok.includes(s) ? s : 'en'; })();
const DICT = Object.fromEntries(WORDS.trim().split('\n').map(l => { const [en, zh, ms] = l.replaceAll('\\n', '\n').split(' == '); return [en, { zh, ms }]; }));
const missing = new Set();
const fill = (s, v) => v ? s.replace(/\{(\w)\}/g, (_, k) => v[k]) : s;
function t(s, v) { const r = LANG === 'en' ? s : DICT[s]?.[LANG]; if (!r) missing.add(s); return fill(r || s, v); }
// WhatsApp messages: Chinese ones carry the English underneath, so any member of staff can read them
const message = (s, v = {}) => t(s, Object.fromEntries(Object.entries(v).map(([k, x]) => [k, DICT[x] ? t(x) : x]))) + (LANG === 'zh' ? '\n\n' + fill(s, v) : '');
const list = a => a.join(LANG === 'zh' ? '、' : ', '), stop = LANG === 'zh' ? '。' : '. ';
const DAY = { zh: { Mon: '周一', Fri: '周五', Sat: '周六', Sun: '周日', to: '至', call: '营业时间请致电查询' }, ms: { Mon: 'Isnin', Fri: 'Jumaat', Sat: 'Sabtu', Sun: 'Ahad', to: '–', call: 'hubungi untuk waktu operasi terkini' } }[LANG];
const hours = h => { if (!DAY || !h) return h; h = h.replace('call for current hours', DAY.call).replace(/\b(Mon)–(Fri|Sat|Sun)\b/g, (_, a, b) => DAY[a] + DAY.to + DAY[b]).replace(/\bSat\b/g, DAY.Sat); return LANG === 'zh' ? h.replace(/(\d)\.(\d)/g, '$1:$2').replace(/, /g, '，') : h; };

(() => {
  const root = document.documentElement; document.querySelectorAll('option:not([value])').forEach(o => o.value = o.textContent);
  if (LANG !== 'en') {
    root.lang = LANG === 'zh' ? 'zh-Hans' : 'ms'; document.title = t(document.title);
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, n => n.parentNode.closest('script,style,.lang') || !/[a-z]/i.test(n.data) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT);
    while (w.nextNode()) { const n = w.currentNode, s = n.data.trim().replace(/\s+/g, ' '); n.data = n.data.match(/^\s*/)[0] + t(s) + n.data.match(/\s*$/)[0]; }
    document.querySelectorAll('main img[alt]').forEach(e => { if (DICT[e.alt]) e.alt = t(e.alt); });
    document.querySelectorAll('[aria-label]').forEach(e => e.setAttribute('aria-label', t(e.getAttribute('aria-label'))));
    document.querySelectorAll('a[href*="wa.me"][href*="?text="]').forEach(a => { const [u, m] = a.href.split('?text='); a.href = u + '?text=' + encodeURIComponent(message(decodeURIComponent(m).replace("I'd", 'I’d'))); });
  }
  root.classList.remove('wait');
  // changing language: the words fade out, the page opens in the other language at the same place, and they fade back in
  const swift = matchMedia('(prefers-reduced-motion:reduce)').matches;
  document.querySelectorAll('.lang a').forEach(a => { const here = a.dataset.l === LANG; if (here) a.setAttribute('aria-current', 'true');
    a.addEventListener('click', ev => { if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return; ev.preventDefault(); if (here || root.classList.contains('swap')) return;
      const s = [...document.querySelectorAll('main>section')].reverse().find(x => x.getBoundingClientRect().top <= 100), r = s?.getBoundingClientRect(); try { sessionStorage.place = JSON.stringify(s ? [s.id, -r.top / r.height] : []); } catch {}
      a.parentNode.querySelectorAll('a').forEach(x => x === a ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
      root.classList.add('fading', 'swap'); setTimeout(() => location.href = a.href, swift ? 0 : 240); }); });
  addEventListener('pageshow', e => { if (e.persisted) root.classList.remove('fading', 'swap'); });
  let place; try { place = JSON.parse(sessionStorage.place || 'null'); sessionStorage.removeItem('place'); } catch {}
  if (place) { let own = false; for (const e of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(e, () => own = true, { once: true, passive: true });
    const back = () => { const s = place[0] && document.getElementById(place[0]); if (s && !own) scrollTo({ top: s.getBoundingClientRect().top + scrollY + place[1] * s.offsetHeight, behavior: 'instant' }); };
    addEventListener('load', back);
    addEventListener('DOMContentLoaded', () => { back(); Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 700))]).then(() => { back(); setTimeout(() => { root.classList.add('fading'); root.classList.remove('swap'); setTimeout(() => root.classList.remove('fading'), 600); }, 60); }); }); }
})();

// Long jumps fade straight to their place. Scrolling would race through every pinned scene on the way
const HOP = { calm: matchMedia('(prefers-reduced-motion:reduce)').matches, busy: false };
function hop(where, done) { // where() gives the page position to land on
  const root = document.documentElement; if (HOP.busy) return;
  if (Math.abs(where() - scrollY) < innerHeight * 1.2) { scrollTo({ top: where() }); done?.(); return; }
  HOP.busy = true; root.classList.add('hop'); const land = () => scrollTo({ top: where(), behavior: 'instant' });
  setTimeout(() => { land(); done?.(); setTimeout(() => { land(); root.classList.remove('hop'); HOP.busy = false; }, HOP.calm ? 0 : 120); }, HOP.calm ? 0 : 230);
}
const topOf = e => () => e.id === 'hero' ? 0 : e.getBoundingClientRect().top + scrollY - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0);
document.addEventListener('click', ev => { const a = ev.target.closest('a[href^="#"]'); if (!a || ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
  const to = a.hash.length > 1 && document.getElementById(a.hash.slice(1)); if (!to) return; ev.preventDefault();
  hop(topOf(to), () => { if (!to.matches('a,button,input,[tabindex]')) to.tabIndex = -1; to.focus({ preventScroll: true }); if (location.hash !== a.hash) history.pushState(null, '', a.hash); }); });

// Numbers that count up once, one after another, when they come into view. Used by every page
function countUp(els) {
  if (!els.length || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  els.forEach(e => { e.style.minWidth = e.offsetWidth + 'px'; e.setAttribute('aria-label', e.dataset.n = e.textContent); e.classList.add('count'); e.textContent = 0; });
  new IntersectionObserver((v, o) => { if (!v[0].isIntersecting) return; o.disconnect();
    els.forEach((e, i) => { const n = +e.dataset.n, t0 = performance.now() + i * 260, T = 900 + n * 45; e.style.transitionDelay = i * 260 + 'ms'; e.classList.add('in');
      requestAnimationFrame(function go(t) { const p = Math.min(1, Math.max(0, (t - t0) / T)); e.textContent = Math.round(n * (1 - (1 - p) ** 2.4)); if (p < 1) requestAnimationFrame(go); }); });
  }, { threshold: .9, rootMargin: '0px 0px -12% 0px' }).observe(els[0]);
}
