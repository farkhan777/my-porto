// All the text on the site lives here, so updating it does not require touching the components.
import portalHome from '../../public/images/work/portal-home.webp'
import portalLogin from '../../public/images/work/portal-login.webp'
import portalCatalog from '../../public/images/work/portal-catalog.webp'
import portalTicket from '../../public/images/work/portal-ticket.webp'
import portalDesk from '../../public/images/work/portal-desk.webp'
import portalChange from '../../public/images/work/portal-change.webp'
import portalCost from '../../public/images/work/portal-cost.webp'
import portalSchedule from '../../public/images/work/portal-schedule.webp'
import portalReports from '../../public/images/work/portal-reports.webp'
import laporinHome from '../../public/images/work/laporin-home.webp'
import laporinLogin from '../../public/images/work/laporin-login.webp'
import laporinList from '../../public/images/work/laporin-list.webp'
import laporinDocument from '../../public/images/work/laporin-document.webp'
import laporinSignature from '../../public/images/work/laporin-signature.webp'
import laporinLog from '../../public/images/work/laporin-log.webp'
import monitoringArt from '../../public/images/work/monitoring.svg'
import netboxArt from '../../public/images/work/netbox.svg'
import wifiArt from '../../public/images/work/wifi.svg'
import migrationArt from '../../public/images/work/migration.svg'
import voiceArt from '../../public/images/work/contact-center.svg'
import segmentationArt from '../../public/images/work/segmentation.svg'
import vpnArt from '../../public/images/work/vpn.svg'
import branchesArt from '../../public/images/work/branches.svg'
import skdAcademy from '../../public/images/projects/skd-academy.png'
import covid from '../../public/images/projects/lp-monitor-covid-19.jpg'
import bootcamp from '../../public/images/projects/online_learning.png'
import shopping from '../../public/images/projects/shopping.png'
import sdn from '../../public/images/projects/sdn1watukebo.png'

export const email = 'farhanhamzah71@gmail.com'
export const cv = '/CV_Farkhan_Hamzah_Firdaus.pdf'

export const services = [
  {
    title: 'Network & Security',
    text: 'Firewalls, switches, routers, Wi-Fi and VPN for offices, branches and data centers.',
    tools: ['Fortinet', 'Cisco', 'MikroTik', 'Ruijie'],
  },
  {
    title: 'Servers & Automation',
    text: 'Virtualization, monitoring and scripts that take repetitive work off the team.',
    tools: ['VMware', 'Sangfor HCI', 'Zabbix', 'Ansible'],
  },
  {
    title: 'Web Development',
    text: 'Internal tools and web apps, from the database to the interface.',
    tools: ['TypeScript', 'Next.js', 'Go', 'PostgreSQL'],
  },
]

export const stats = [
  { value: 3, suffix: '+', label: 'years in corporate IT' },
  { value: 50, suffix: '+', label: 'servers migrated' },
  { value: 3.98, decimals: 2, label: 'GPA out of 4.00' },
]

export const skillGroups = [
  {
    name: 'Network & Security',
    skills: ['Cisco', 'Fortinet', 'MikroTik', 'Ruijie', 'VLAN', 'SD-WAN', 'IPsec VPN'],
  },
  {
    name: 'Servers & Automation',
    skills: ['VMware', 'Sangfor HCI', 'Linux', 'Windows Server', 'Active Directory', 'RADIUS', 'Ansible', 'Zabbix', 'NetBox', 'OpManager'],
  },
  {
    name: 'Development',
    skills: ['TypeScript', 'JavaScript', 'Go', 'Java', 'PHP', 'Python', 'React', 'Next.js', 'Angular', 'Laravel', 'Express', 'PostgreSQL', 'MySQL', 'MongoDB'],
  },
]

export const experience = [
  {
    position: 'IT Network Senior Officer',
    company: 'Equity Life Indonesia',
    time: 'August 2026 - Present',
    place: 'Jakarta',
    points: [
      'Led the migration of more than 50 servers from VMware to a new HCI cluster, in phases, without changing firewall rules or routing.',
      'Took the office Wi-Fi from switch audit and proposal to a Wi-Fi 7 rollout, with 802.1X login for staff and a separate guest network.',
      'Manage firewall policies, VLANs, routing and VPN links between sites.',
      'Moved the contact center voice systems to head office and connected a new SIP trunk provider.',
      'Built two internal apps, Infra Portal and LaporIn, and set up Zabbix for monitoring and NetBox for inventory.',
    ],
  },
  {
    position: 'IT Network & Infrastructure System Specialist',
    company: 'BCA Finance',
    link: 'https://www.bcafinance.co.id/',
    time: 'July 2025 - August 2026',
    place: 'South Jakarta',
    points: [
      'Automated device configuration backups with Ansible, and monthly bandwidth and availability reports with OpManager.',
      'Configured routers, switches, firewalls and access points across head office, branches and data centers.',
      'Resolved incidents from first alert to fix, and recommended upgrades based on monthly and annual reports.',
    ],
  },
  {
    position: 'IT Network & Infrastructure System Staff',
    company: 'BCA Finance',
    link: 'https://www.bcafinance.co.id/',
    time: 'July 2024 - July 2025',
    place: 'South Jakarta',
    points: [
      'Played a key role in joining the BCA Finance and BCA Multifinance networks, covering firewall rules, NAT, routing and application testing.',
      'Designed and deployed VMware vSphere server environments.',
      'Built network and server monitoring with ManageEngine OpManager.',
    ],
  },
  {
    position: 'Professional Development Program, Technology',
    company: 'BCA Finance',
    link: 'https://www.bcafinance.co.id/',
    time: 'September 2023 - July 2024',
    place: 'South Jakarta',
    points: [
      'Completed a full-stack bootcamp with Java Spring Boot, Angular, Android Kotlin and Microsoft SQL Server.',
      'Used Excel, Power BI and robotic process automation for reporting and process automation.',
    ],
  },
  {
    position: 'Back End Developer',
    company: 'Telkom Indonesia',
    link: 'https://www.telkom.co.id/sites',
    time: 'September 2022 - March 2023',
    place: 'Bandung',
    points: ['Built and maintained back-end services and APIs for the National Address Database project in a cross-functional agile team.'],
  },
  {
    position: 'Back End Developer',
    company: 'Investree',
    link: 'https://investree.id/',
    time: 'August 2022 - September 2022',
    place: 'Remote',
    points: ['Developed REST APIs with Spring Boot and PostgreSQL.'],
  },
  {
    position: 'Back End Engineer',
    company: 'Generasi Gigih 2.0 by YABB & GoTo',
    link: 'https://www.anakbangsabisa.org/generasi-gigih/',
    time: 'February 2022 - July 2022',
    place: 'Remote',
    points: ['Built REST APIs with Ruby on Rails, Node.js, Sequelize and PostgreSQL, with a focus on clean code and SOLID principles.'],
  },
  {
    position: 'Machine Learning & Front-End Web Developer',
    company: 'Kampus Merdeka, PT Presentologics',
    link: 'https://www.dicoding.com/',
    time: 'August 2021 - January 2022',
    place: 'Remote',
    points: ['Trained machine learning models, deployed them with Flask and built the web app around them in React.'],
  },
  {
    position: 'Laboratory Assistant',
    company: 'Informatics Laboratory UMM',
    link: 'https://infotech.umm.ac.id/',
    time: 'August 2020 - March 2023',
    place: 'Malang',
    points: ['Taught and assessed practical classes, wrote learning modules, and maintained the laboratory systems.'],
  },
]

export const education = {
  title: 'Bachelor of Computer in Informatics',
  time: '2019 - 2023',
  place: 'University of Muhammadiyah Malang',
  text: 'Minor in Software Engineering. Graduated with a GPA of 3.98 out of 4.00.',
}

// Apps built at Equity Life Indonesia. The code is private, so the page shows screenshots with sample data.
export const workApps = [
  {
    title: 'Infra Portal',
    img: portalHome,
    summary: 'One place to request servers, network ports, Wi-Fi and VPN accounts, with online approval and automatic server cost calculation.',
    tools: ['TypeScript', 'Next.js', 'Bun', 'Elysia.js', 'PostgreSQL', 'Active Directory'],
    note: 'Internal app, shown with sample data',
    shots: [
      { img: portalHome, caption: 'Home page with every service in one place' },
      { img: portalLogin, caption: 'Sign in with an office account' },
      { img: portalCatalog, caption: 'Service catalog' },
      { img: portalCost, caption: 'New server request with a live cost estimate' },
      { img: portalChange, caption: 'Change request waiting for approval' },
      { img: portalSchedule, caption: 'Change schedule' },
      { img: portalDesk, caption: 'Service desk queue' },
      { img: portalTicket, caption: 'Helpdesk ticket' },
      { img: portalReports, caption: 'Service reports' },
    ],
  },
  {
    title: 'LaporIn',
    img: laporinHome,
    summary: 'Incident reports that people fill in on the page, sign in turn, and export to Word or PDF.',
    tools: ['TypeScript', 'Next.js', 'Bun', 'Elysia.js', 'PostgreSQL', 'Active Directory'],
    note: 'Internal app, shown with sample data',
    shots: [
      { img: laporinHome, caption: 'Home page with reports waiting for a signature' },
      { img: laporinLogin, caption: 'Sign in with an office account' },
      { img: laporinList, caption: 'Report list with risk level and signing progress' },
      { img: laporinDocument, caption: 'Signed report, ready to export to PDF or Word' },
      { img: laporinSignature, caption: 'Saved signature' },
      { img: laporinLog, caption: 'Activity log' },
    ],
  },
]

// Infrastructure work at Equity Life Indonesia. The pictures are drawings, not the real network.
export const workInfrastructure = [
  { title: 'Server Migration', img: migrationArt, summary: 'Led the move of more than 50 servers from VMware to a new HCI cluster, in phases, without changing firewall rules or routing.', tools: ['VMware', 'Sangfor HCI'] },
  { title: 'Office Wi-Fi Renewal', img: wifiArt, summary: 'Replaced mixed access points with one Wi-Fi 7 network. Staff sign in with their own account and guests get a separate network.', tools: ['Ruijie', '802.1X', 'RADIUS'] },
  { title: 'Central Monitoring', img: monitoringArt, summary: 'Deployed Zabbix to watch servers, network devices and internet links from one place, replacing PRTG.', tools: ['Zabbix', 'SNMP', 'Linux'] },
  { title: 'Network Inventory', img: netboxArt, summary: 'Set up NetBox as the single record of devices, racks and IP addresses.', tools: ['NetBox', 'Linux'] },
  { title: 'Contact Center Move', img: voiceArt, summary: 'Moved the voice gateway and servers to head office and connected a new SIP trunk provider.', tools: ['Cisco', 'SIP Trunk', 'NAT'] },
  { title: 'Test Network Segmentation', img: segmentationArt, summary: 'Limited which systems in the test environment can reach each other, based on an agreed access matrix.', tools: ['Fortinet', 'VLAN'] },
  { title: 'Remote Access VPN', img: vpnArt, summary: 'Building a new VPN for people who work outside the office, with an alert to the IT team when someone signs in.', tools: ['Fortinet', 'IPsec', 'Telegram'], status: 'In progress' },
  { title: 'Branch Connectivity', img: branchesArt, summary: 'Maintain the routing and VPN tunnels between head office, the branches and the recovery site.', tools: ['MikroTik', 'Fortinet', 'IPsec'] },
]

export const personalProjects = [
  {
    title: 'SKD Academy 2026',
    img: skdAcademy,
    summary: "Study app for Indonesia's civil service exam, with lessons, drills and mock tests. Progress stays in the browser.",
    tools: ['Next.js', 'IndexedDB'],
    link: 'https://farkhan777.github.io/skd-academy-2026/',
    linkText: 'Open App',
    github: 'https://github.com/farkhan777/skd-academy-2026',
  },
  {
    title: 'E-commerce API',
    img: shopping,
    summary: 'REST API for an online shop: products, categories, orders and users, with token login and image upload.',
    tools: ['Express', 'MongoDB', 'Docker'],
    link: 'https://documenter.getpostman.com/view/21759373/2s93z6d48a',
    linkText: 'Read Docs',
    github: 'https://github.com/farkhan777/E-commerce-Backend',
  },
  {
    title: 'Bootcamp App API',
    img: bootcamp,
    summary: 'REST API for a bootcamp directory that manages bootcamps, courses, users and authentication.',
    tools: ['Express', 'MongoDB'],
    link: 'https://documenter.getpostman.com/view/21759373/2s93z58jDa',
    linkText: 'Read Docs',
    github: 'https://github.com/farkhan777/Bootcamp-Web-API',
  },
  {
    title: 'Covid Vaccination Rate',
    img: covid,
    crop: 'object-left-top',
    summary: 'Front end that shows machine learning predictions of the Covid-19 vaccination rate in Indonesia as charts.',
    tools: ['React', 'Ant Design', 'Recharts'],
    link: 'https://pantau-covid-19.netlify.app/',
    linkText: 'Visit Project',
    github: 'https://github.com/ilhamAdhim/covid-vaccination-rate',
  },
  {
    title: 'SD Negeri 1 Watukebo',
    img: sdn,
    crop: 'object-left-top',
    summary: 'School website for a public elementary school in Watukebo.',
    tools: [],
    github: 'https://github.com/BC07/SDN-1-Watukebo',
  },
]
