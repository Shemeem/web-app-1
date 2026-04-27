// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// Hamburger
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
document.querySelectorAll('.nav-link, .nav-btn').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Course Tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    const target = document.getElementById('tab-' + btn.dataset.tab);
    if (target) target.classList.add('active');
  });
});

// Phase Tabs (Thamheediyya)
document.querySelectorAll('.phase-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const group = btn.parentElement;
    group.querySelectorAll('.phase-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const phaseId = btn.dataset.phase;
    const section = btn.closest('.dates-section');
    section.querySelectorAll('.phase-content').forEach(c => c.classList.remove('active'));
    const target = document.getElementById(phaseId);
    if (target) target.classList.add('active');
  });
});

// Exam Centre Filter
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.centre-card').forEach(card => {
      if (filter === 'all' || card.dataset.region === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// College Data
const wafyResidential = [
  { dist: "Kasaragod", no: 54, name: "Umerali Shihab Thangal Islamic Academy", addr: "Kokkachal, Kayyar, Bandiyod, Kasaragod 671322", seats: 40, group: "Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "80", infra: "64.4", grade: "A" },
  { dist: "Kannur", no: 32, name: "Asshuhada Islamic Da'wa College", addr: "Mamba, Muzhappala, Chakkarakkal, Kannur 670611", seats: 30, group: "Humanities, Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "71.18", infra: "-", grade: "-" },
  { dist: "Kannur", no: 35, name: "MTM Islamic & Arts College", addr: "Kadukka Bazar, Chokli, Thalassery, Kannur 670672", seats: 30, group: "Humanities, Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "68.47", infra: "56.0", grade: "B" },
  { dist: "Kannur", no: 117, name: "Swahaba Islamic Academy", addr: "Ettikulam, Payyannur, Kannur 670308", seats: 30, group: "Humanities, Commerce", phase: "Thamheediyya", fee: "Yes", acad: "71.32", infra: "64.1", grade: "A" },
  { dist: "Kannur", no: 123, name: "Rahmaniya Islamic & Arts College", addr: "Irikkoor, Peruvalathu Paramba, Kannur 670593", seats: 30, group: "Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "69.83", infra: "58.0", grade: "B" },
  { dist: "Kozhikode", no: 101, name: "Madarijussunna Islamic College", addr: "Kalanthode, Kunnamangalam, Kozhikode 673601", seats: 30, group: "Humanities, Commerce", phase: "Thamheediyya", fee: "Yes", acad: "69.81", infra: "58.2", grade: "B" },
  { dist: "Kozhikode", no: 131, name: "Varakkal Mullakoya Thangal Wafy College", addr: "Perumundachery, Aroor, Kakkattil, Kozhikode 673507", seats: 30, group: "Biology Science", phase: "Thamheediyya", fee: "Yes", acad: "67.16", infra: "-", grade: "-" },
  { dist: "Kozhikode", no: 134, name: "Shamsul Ulama Memorial Riyalussaliheen Wafy College", addr: "Karoonhi, Koduvally, Kozhikode 673572", seats: 30, group: "Commerce", phase: "Thamheediyya", fee: "Yes", acad: "64.4", infra: "-", grade: "-" },
  { dist: "Malappuram", no: 1, name: "KKHM Islamic & Arts College", addr: "Markaz Campus, Karthala, Valanchery, Malappuram 679571", seats: 30, group: "Computer Science", phase: "Thamheediyya", fee: "Yes", acad: "73.84", infra: "73.7", grade: "A" },
  { dist: "Malappuram", no: 2, name: "Rasheediyya Islamic & Arts College", addr: "Edavannappara, Vazhakkad, Malappuram 673645", seats: 30, group: "Commerce", phase: "Thamheediyya", fee: "No", acad: "55.09", infra: "57.7", grade: "B" },
  { dist: "Malappuram", no: 4, name: "Majma'a Sharee-ath & Arts College", addr: "Rahmath Nagar, Kavanoor, Areecode, Malappuram 673639", seats: 30, group: "Commerce", phase: "Thamheediyya, Aliya, PG", fee: "No", acad: "70.84", infra: "-", grade: "-" },
  { dist: "Malappuram", no: 17, name: "Darul Uloom Islamic & Arts College", addr: "Wafy Campus, Paral, Thootha, Anamangad, Malappuram 679357", seats: 30, group: "Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "76.94", infra: "62.0", grade: "A" },
  { dist: "Malappuram", no: 33, name: "Darussalam Islamic & Arts College", addr: "Perunthuruthi, Tirur, Mangalam, Malappuram 676561", seats: 30, group: "Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "66.77", infra: "65.2", grade: "A" },
  { dist: "Malappuram", no: 51, name: "Darul Ihsan Islamic Academy", addr: "Punnakkal, Changaramkulam, Malappuram 679575", seats: 30, group: "Humanities", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "64.4", infra: "59.4", grade: "B" },
  { dist: "Malappuram", no: 76, name: "Majlis Umariyya Islamic & Arts College", addr: "Majlis Nagar, Puramannur, Valanchery, Malappuram 676552", seats: 40, group: "Biology Science", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "69.15", infra: "69.2", grade: "A" },
  { dist: "Malappuram", no: 85, name: "Shihab Thangal Islamic & Arts College", addr: "Vidya Nagar, Munduparamba, Malappuram 676509", seats: 30, group: "Commerce", phase: "Thamheediyya", fee: "Yes", acad: "68.67", infra: "-", grade: "-" },
  { dist: "Malappuram", no: 21, name: "Bafakhy Islamic & Arts College", addr: "Kadungathukund, Kalpakanchery, Valavannur, Malappuram 676551", seats: 30, group: "Commerce", phase: "Foundation, Thamheediyya, Aliya", fee: "Yes", acad: "-", infra: "-", grade: "-" },
  { dist: "Thrissur", no: 59, name: "Shamsul Huda Islamic Academy", addr: "Vadanappally Beach, Thrissur, Kerala 680614", seats: 30, group: "Commerce, Humanities", phase: "Thamheediyya", fee: "Yes", acad: "76.98", infra: "57.6", grade: "B" },
  { dist: "Kottayam", no: 148, name: "Falahiya Islamic Arabic College", addr: "S.H Junction, Bypass Road, Changanassery, Kottayam 686102", seats: 30, group: "Humanities", phase: "Thamheediyya", fee: "Yes", acad: "-", infra: "-", grade: "-" },
  { dist: "Kollam", no: 138, name: "Muneerul Islam Arabic (Wafy) College", addr: "Kundumon, Velichikkala, Kannanalloor, Kollam 691573", seats: 30, group: "Humanities, Computer Science", phase: "Thamheediyya", fee: "Yes", acad: "83.39", infra: "-", grade: "-" },
];

const wafyDay = [
  { dist: "Palakkad", no: 129, name: "Darul Athfal Wafy Arts College", addr: "Koppam, Pulasseri, Koppam, Palakkad 679307", seats: 30, group: "Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "61.35", infra: "-", grade: "-" },
];

const wafyProfessional = [
  { dist: "Malappuram", no: 126, name: "Pangil Ahmed Kutty Musliyar Wafy College", addr: "Nirappil, Pang South, Kolathur, Malappuram 679338", seats: 30, group: "Biology Science with NEET Coaching", phase: "Thamheediyya", fee: "Yes", acad: "-", infra: "-", grade: "-" },
];

const wafyFoundation = [
  { dist: "Kozhikode", no: 127, name: "Hujjathul Islam Wafy College", addr: "Perambra, Cheruvannur, Kakkaramukk, Kozhikode 673524", seats: 40, group: "Kerala Syllabus (English Medium)", phase: "Foundation, Thamheediyya", fee: "Yes", acad: "-", infra: "-", grade: "-" },
  { dist: "Malappuram", no: 11, name: "PMSA Pookoya Thangal Islamic & Arts College", addr: "Kattilangadi, Athavanad, Vettichira, Malappuram 676301", seats: 40, group: "Kerala Syllabus (English Medium)", phase: "Foundation, Aliya", fee: "Yes", acad: "-", infra: "-", grade: "-" },
  { dist: "Malappuram", no: 21, name: "Bafakhy Islamic & Arts College", addr: "Kadungathukund, Kalpakanchery, Valavannur, Malappuram 676551", seats: 30, group: "Kerala Syllabus (English Medium)", phase: "Foundation, Thamheediyya, Aliya", fee: "Yes", acad: "-", infra: "-", grade: "-" },
];

const wafiyyaResidential = [
  { dist: "Kasaragod", no: 141, name: "Hope Valley Women's College (Wafiyya)", addr: "Quthubi Nagar, Cherladka, Nekraje, Cherkala, Kasaragod 671543", seats: 30, group: "Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "74.57", infra: "-", grade: "-" },
  { dist: "Kannur", no: 38, name: "MTM Women's College", addr: "Olavilam, New Mahe, Kannur, Kerala 673313", seats: 30, group: "Humanities", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "72.88", infra: "64.3", grade: "A" },
  { dist: "Kannur", no: 106, name: "Shihab Thangal Educational Academy", addr: "Cheruvathala, Maniyoor, Chekkikulam, Koodali, Kannur 670592", seats: 30, group: "Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "77.62", infra: "67.3", grade: "A" },
  { dist: "Kannur", no: 107, name: "Wadeema Mohamed Butti Women's College", addr: "Karakkund, Thiruvatoor, Taliparamba, Kannur 670502", seats: 40, group: "Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "79.32", infra: "-", grade: "-" },
  { dist: "Wayanad", no: 58, name: "WMO Women's College (Wafiyya)", addr: "Meenangadi, Wayanad, Kerala 673591", seats: 30, group: "Humanities", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "73.22", infra: "66.1", grade: "B" },
  { dist: "Kozhikode", no: 82, name: "Vayalil Moyi Haji Memorial Islamic & Arts College for Women", addr: "Mukkam, Kozhikode, Kerala 673602", seats: 30, group: "Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "41.86", infra: "54", grade: "B" },
  { dist: "Kozhikode", no: 122, name: "CM Ayisha Hajjumma Institute of Advanced Studies (Wafiyya)", addr: "CM Makham, Madavoor, Narikkuni, Kozhikode 673585", seats: 30, group: "Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "79.83", infra: "66.1", grade: "A" },
  { dist: "Kozhikode", no: 146, name: "Chelakkad Muhammed Musliyar Islamic Arts College for Girls Wafiyya", addr: "Perumundachery, Aroor, Kakkattil, Kozhikode 673507", seats: 40, group: "Biology Science", phase: "Thamheediyya", fee: "Yes", acad: "77.14", infra: "-", grade: "-" },
  { dist: "Malappuram", no: 30, name: "Al Gaith Islamic & Arts College for Girls", addr: "Markaz Campus, Karthala, Kuttippuram, Malappuram 679571", seats: 40, group: "Computer Science, Biology Science", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "70.33", infra: "71.6", grade: "A" },
  { dist: "Malappuram", no: 48, name: "Bafakhy Wafiyya College", addr: "Valavannur, Kalpakanchery, Puthanathani, Malappuram 676551", seats: 30, group: "Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "75.93", infra: "72.2", grade: "A" },
  { dist: "Malappuram", no: 150, name: "Hyderali Shihab Thangal College for Women (Wafiyya)", addr: "Nirappil, Pang South, Kolathur, Malappuram 679338", seats: 30, group: "Biology Science", phase: "Thamheediyya", fee: "Yes", acad: "75.71", infra: "-", grade: "-" },
  { dist: "Malappuram", no: 80, name: "Al Farooq Islamic Women's College", addr: "Trippanachi, Kuzhimanna, Malappuram, Kerala 673641", seats: 40, group: "Humanities", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "86.61", infra: "64.3", grade: "A" },
  { dist: "Palakkad", no: 92, name: "Darul Athfal Islamic & Arts College for Women", addr: "Koppam, Pulasseri, Pattambi, Palakkad 679307", seats: 30, group: "Humanities", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "68.47", infra: "57.3", grade: "B" },
  { dist: "Thrissur", no: 72, name: "Sayyid Muhammedali Shihab Thangal Islamic & Arts Women's College", addr: "Anjangadi, Kadappuram, Thrissur 680514", seats: 30, group: "Humanities", phase: "Thamheediyya", fee: "Yes", acad: "-", infra: "-", grade: "-" },
  { dist: "Ernakulam", no: 60, name: "Beevi Khadeeja (R) Islamic & Arts Women's College", addr: "Nochima, Combara, Adivaram, Ernakulam, Kerala 683563", seats: 60, group: "Humanities, Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "86.77", infra: "69.3", grade: "A" },
];

const wafiyyaDay = [
  { dist: "Kasaragod", no: 95, name: "Fathima Zahra Women's College", addr: "A.K Road, Bekal, Kasaragod 671318", seats: 80, group: "Commerce, Biology Science", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "71.18", infra: "-", grade: "-" },
  { dist: "Malappuram", no: 108, name: "MIM Women's Islamic & Arts College", addr: "Velimukk, Velimukk South, Thirurangadi, Malappuram 676317", seats: 80, group: "Humanities, Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "68.81", infra: "52.2", grade: "B" },
  { dist: "Malappuram", no: 142, name: "Elite She Campus Wafiyya Arts College", addr: "Pattarnadakkav Kund Kulam, Ananthavoor, Tirunavaya, Malappuram 676301", seats: 60, group: "Humanities, Commerce", phase: "Thamheediyya, Aliya", fee: "Yes", acad: "60.33", infra: "-", grade: "-" },
  { dist: "Malappuram", no: 144, name: "PTM Arts & Science College for Girls (Wafiyya)", addr: "Vellila, Mankada, Malappuram, Kerala 679324", seats: 90, group: "Humanities, Commerce, Biology Science", phase: "Thamheediyya", fee: "Yes", acad: "67.14", infra: "-", grade: "-" },
  { dist: "Malappuram", no: 145, name: "Lore Academy Day College for Women", addr: "Muthuvallur, Kondotty, Malappuram, Kerala 673638", seats: 30, group: "Commerce", phase: "Thamheediyya", fee: "Yes", acad: "63.33", infra: "-", grade: "-" },
  { dist: "Kottayam", no: 149, name: "Soulpath College for Advanced Studies (Wafiyya)", addr: "Erattupetta, Nadakkal, Kottayam, Kerala 686121", seats: 60, group: "Humanities, Computer Science, Biology Science", phase: "Thamheediyya", fee: "Yes", acad: "78.09", infra: "-", grade: "-" },
];

const wafiyyaProfessional = [
  { dist: "Malappuram", no: 150, name: "Hyderali Shihab Thangal College for Women (Wafiyya)", addr: "Nirappil, Pang South, Kolathur, Malappuram 679338", seats: 30, group: "Biology Science with NEET Coaching", phase: "Thamheediyya", fee: "Yes", acad: "-", infra: "-", grade: "-" },
];

const wafiyyaFoundation = [
  { dist: "Kozhikode", no: 147, name: "Nafeesathul Misriya Institute of Innovative Studies", addr: "Mangalad, Ponmeri Parambil, Villiappally, Kozhikode 673542", seats: 40, group: "Kerala Syllabus (English Medium)", phase: "Foundation", fee: "Yes", acad: "-", infra: "-", grade: "-" },
  { dist: "Malappuram", no: 151, name: "Escola International", addr: "Chirayil Chungam, Kondotty, Malappuram 673638", seats: 80, group: "Kerala Syllabus (English Medium)", phase: "Foundation", fee: "Yes", acad: "-", infra: "-", grade: "-" },
  { dist: "Malappuram", no: 124, name: "VAM Islamic & Arts College for Girls", addr: "Chappanangadi, Kottakkal, Malappuram, Kerala 676503", seats: 40, group: "Kerala Syllabus (English Medium)", phase: "Foundation", fee: "Yes", acad: "-", infra: "-", grade: "-" },
];

const collegeDataMap = {
  'wafy-res': wafyResidential,
  'wafy-day': wafyDay,
  'wafy-prof': wafyProfessional,
  'wafy-found': wafyFoundation,
  'wafiyya-res': wafiyyaResidential,
  'wafiyya-day': wafiyyaDay,
  'wafiyya-prof': wafiyyaProfessional,
  'wafiyya-found': wafiyyaFoundation,
};

function gradeBadge(g) {
  if (!g || g === '-') return `<span class="grade-badge grade-none">–</span>`;
  if (g.includes('A')) return `<span class="grade-badge grade-a">${g}</span>`;
  if (g.includes('B')) return `<span class="grade-badge grade-b">${g}</span>`;
  return `<span class="grade-badge grade-none">${g}</span>`;
}

function renderColleges(key) {
  const data = collegeDataMap[key] || [];
  const content = document.getElementById('collegeContent');
  if (!data.length) {
    content.innerHTML = '<p style="text-align:center;color:var(--text-mid);padding:40px">No colleges listed in this category.</p>';
    return;
  }
  let html = `<div class="college-table-wrap"><table class="college-table">
    <thead><tr>
      <th>Dist.</th><th>No.</th><th>College</th><th>Seats</th><th>+2 Group</th><th>Phase</th><th>Fee</th><th>Acad.%</th><th>Infra.%</th><th>Grade</th>
    </tr></thead><tbody>`;
  data.forEach(c => {
    html += `<tr>
      <td>${c.dist}</td>
      <td><strong>${c.no}</strong></td>
      <td><strong>${c.name}</strong><br><span style="font-size:0.75rem;color:var(--text-light)">${c.addr}</span></td>
      <td><strong>${c.seats}</strong></td>
      <td>${c.group}</td>
      <td>${c.phase}</td>
      <td>${c.fee === 'Yes' ? '<span class="yes-badge">Yes</span>' : '<span class="no-badge">No</span>'}</td>
      <td>${c.acad || '–'}</td>
      <td>${c.infra || '–'}</td>
      <td>${gradeBadge(c.grade)}</td>
    </tr>`;
  });
  html += '</tbody></table></div>';
  content.innerHTML = html;
}

// College Tabs
document.querySelectorAll('.ctab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.ctab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    renderColleges(tab.dataset.ctab);
  });
});

// Initial render
renderColleges('wafy-res');

// Smooth scroll for nav
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
