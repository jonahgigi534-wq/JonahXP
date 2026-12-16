/* Portfolio content. Single source of truth for the shell's apps.
   Project details are drawn from each repository's own README. */
(function () {
  /* Real screenshots, cropped to fill the frame. `pos` picks which part
     of the image stays in view when the frame's shape differs from it. */
  const photo = (src, alt, pos) => () =>
    `<img class="thumb-photo" src="${src}" alt="${alt}" loading="lazy" draggable="false" style="object-position:${pos}">`;

  /* Screen recordings. `mode` is where the thumbnail is drawn: on a card it
     plays muted on a loop, on the project page it also gets controls, and in
     the small "More projects" list it is just the poster frame. */
  const video = (src, poster, label) => (mode) => {
    if (mode === 'small') {
      return `<img class="thumb-photo" src="${poster}" alt="${label}" loading="lazy" draggable="false">`;
    }
    const controls = mode === 'hero' ? ' controls' : '';
    return `<video class="thumb-photo thumb-video" src="${src}" poster="${poster}" aria-label="${label}"
      muted loop playsinline autoplay preload="metadata"${controls}></video>`;
  };

  const thumbSift = video(
    'assets/projects/sift-demo.mp4',
    'assets/projects/sift-poster.jpg',
    'Sift demo: searching a drive for helios, an exact phrase, a wildcard and a folder, then browsing into a project');

  const thumbFireBridge = video(
    'assets/projects/firebridge-intro.mp4',
    'assets/projects/firebridge-poster.jpg',
    "FireBridge intro: Here's the deal, satellites have watched fires since 2000, then the page burns away to a globe");

  const thumbContractorFlow = video(
    'assets/projects/contractorflow-tour.mp4',
    'assets/projects/contractorflow-poster.jpg',
    'A scroll through contractor-flow.org: We turn ad clicks into booked jobs for contractors, how it works, client results, the process and the FAQ');

  const thumbWifi = photo(
    'assets/projects/csi-presence.webp',
    'CSI Presence Detection dashboard: two sensor nodes online, motion intensity, heart rate and breathing readouts, and a 3D room grid with a detected person',
    'center 62%');

  const projects = [
    {
      id: 'contractorflow',
      title: 'ContractorFlow',
      tagline: "The advertising agency I run, and the hardest thing I've ever done",
      category: 'business',
      badge: 'My advertising agency',
      meta: 'Lead gen · AI appointment setting',
      views: '3.4K views', age: '2 weeks ago',
      repo: null,
      live: 'https://contractor-flow.org/',
      liveLabel: 'Visit contractor-flow.org',
      thumb: thumbContractorFlow,
      headings: { features: "What it's taught me", stack: "What I've had to learn", notes: 'Where it is now' },
      summary: [
        "ContractorFlow is the advertising agency I run. On paper it gets roofers and other contractors more booked jobs. For me it's a big piece of my life, and the hardest thing I've ever done.",
        "Nobody tells you how much of starting a business is hearing no. Contractors who'd been burned by agencies before had no reason to trust some kid on the phone, and plenty of them hung up on me. Some campaigns spent money and brought nothing back, and I had to tell people who'd trusted me with their budget that it didn't work. Most of it happened around school, late at night, on days I'd have rather been doing anything else.",
        "It's also been the single greatest teacher I've ever had. No class has taught me as much as having someone's livelihood depend on whether my work actually works. It taught me how to sell, how to read the numbers honestly, and how to keep going on the weeks when nothing seemed to move.",
        "The biggest thing it taught me is that the skill with the best return you can have is persuasive writing, the kind that actually reaches another person. Every ad, every text and every cold email comes down to whether the person reading it feels like you get them. One good sentence has done more for this business than any software I've used."
      ],
      features: [
        "How to take a no without taking it personally, and still ask for the next call",
        "To say out loud what went wrong, early, before anyone has to find it",
        "People buy from someone they trust. The pitch matters a lot less than I thought",
        "How to run my own time when nobody is checking on me",
        "Most of the job is the boring part: following up, showing up, doing what I said I'd do"
      ],
      stack: ['Sales', 'Copywriting', 'Paid ads', 'Video editing', 'Automation', 'Customer service', 'Bookkeeping'],
      notes: "I'm still building it. It's nowhere near finished, and neither am I. The video is a scroll through the site."
    },
    {
      id: 'sift',
      title: 'Sift',
      tagline: 'Find any file on a Windows PC as fast as you type',
      category: 'apps',
      badge: 'Desktop app',
      meta: 'Python · Win32 · WebView2',
      views: '4.1K views', age: '1 month ago',
      repo: null,
      thumb: thumbSift,
      summary: [
        "The File Explorer Windows has been using for decades has a fundamental problem that up until now has had no simple fix: search barely works. It only looks in the folders Windows decided to index, so a lot of your files just never show up. If you want it to check everything, you're stuck waiting on a full scan of the drive. On my PC that took 327 seconds.",
        "So I built Sift. It keeps a list of every file name on your drives, USB ones included, and shows results as you type. My PC has about 1.9 million files and a search takes around a tenth of a second. Next to File Explorer's search, it found 13 times more of the files I was looking for and was 2.3 times faster. It all runs offline, so nothing about your files leaves your computer.",
        "I didn't want to bounce between two apps either, so Sift can replace File Explorer. Double-click a folder or hit Win+E and it opens in Sift instead, with tabs, the normal Windows right-click menu, and drag and drop and copy and paste that still work with everything else."
      ],
      features: [
        'Results as you type: every name sits in one compact table, so a search is a single pass over bytes instead of a loop over millions of strings',
        'Search by exact phrase, wildcard, file type (ext:pdf,docx) or folder (docs\\day)',
        'Watches drives for new and renamed files, and rechecks USB drives daily so they can still be safely ejected',
        'Opens folders and drives in place of File Explorer, with tabs, history and the real Windows right-click menu',
        "Copying and moving use Windows' own progress and replace-this-file dialogs",
        'Waits by the clock so it opens instantly, and installs per user with no admin rights'
      ],
      stack: ['Python 3.12', 'Win32 APIs (ctypes)', 'WebView2 / pywebview', 'HTML, CSS, JavaScript', 'PyInstaller', 'Inno Setup'],
      notes: "Sift only searches file names, never what is inside files. The installer isn't signed yet, so Windows warns about it on first run. The demo video runs on a made-up drive, not a real one."
    },
    {
      id: 'firebridge',
      title: 'FireBridge: NASA Space Apps',
      tagline: 'One consistent fire record from 2001 to today, joining two generations of NASA satellites',
      category: 'ml',
      badge: 'NASA Space Apps',
      meta: 'Python · DuckDB · FastAPI · D3',
      views: '6.2K views', age: '1 month ago',
      repo: 'https://github.com/jonahgigi534-wq/NASA-SPACEAPPS-VIIRS',
      live: 'https://firebridge.graycliff-49f97f4e.northcentralus.azurecontainerapps.io',
      thumb: thumbFireBridge,
      summary: [
        'Built for NASA Space Apps 2026, on the challenge Harmonization of MODIS and VIIRS Hot Spots. Satellites have mapped active fires for over 20 years, but the record is split: MODIS from 2000, VIIRS from 2012. VIIRS sees smaller fires, so on our test years it reports about 7.6 times as many hotspots as MODIS Aqua for the same fires. Put end to end, fire looks like it exploded in 2012. It did not. The instrument changed.',
        'FireBridge translates VIIRS counts into MODIS-equivalent hotspots with quantile mapping, learned from 2012 to 2018 when both satellites flew the same orbit, separately for each region, land-cover type and day or night. On that one record, a web app shows a burning calendar for any area you draw, fire on a map, the fire season, the worst years and how this month compares with normal.'
      ],
      features: [
        'On test years 2019 to 2026 the harmonized record reaches R² 0.9855 with -0.88% bias, where raw VIIRS scores R² -60.32',
        'Checked on NOAA-20, a satellite never used in fitting: R² 0.988',
        'A burning calendar of hotspots per month or week since 2001, with missing data shown as missing, never as zero',
        'Fire clusters ranked against every cluster since 2001, plus an unusual-right-now list from a live FIRMS feed refreshed hourly',
        'Shareable links, a one-page printable briefing, and downloads as CSV, GeoJSON and KML',
        'NASA data: FIRMS MODIS C6.1, VIIRS 375 m C2 (S-NPP, NOAA-20, NOAA-21) and MODIS land cover MCD12Q1'
      ],
      stack: ['Python', 'pandas', 'DuckDB', 'Parquet', 'FastAPI', 'Leaflet', 'D3', 'Chart.js', 'Azure Container Apps'],
      notes: "Hotspots are detections of active fire at the moment a satellite passes over, not burned area, and clouds and smoke hide some fires. The Amazon is the weakest region: its monthly error is higher than a single global ratio's, even though the total comes out closer."
    },
    {
      id: 'csi-presence',
      title: 'CSI Presence Detection',
      tagline: 'Presence, motion and position sensing from WiFi CSI alone',
      category: 'hardware',
      badge: 'Embedded / RF',
      meta: 'ESP32-S3 · C · Python · React',
      views: '5.8K views', age: '3 weeks ago',
      repo: 'https://github.com/jonahgigi534-wq/CSI_prescence_detection',
      thumb: thumbWifi,
      summary: [
        'Your WiFi router is always sending out radio waves, and they bounce off everything in the room, you included, a bit like ripples in water. This system reads the Channel State Information (CSI) from those signals to work out where a person is. No camera, and nothing to wear.',
        'ESP32-S3 boards capture the CSI and stream it to a Python backend. The backend cleans up the signal and pushes results over WebSocket to a live 3D view of the room.'
      ],
      features: [
        'Tells an occupied room from an empty one, reliably',
        'Motion and activity levels',
        'Rough position by zone, using RSSI trilateration',
        'Works with several nodes at once, and each one adds accuracy',
        'A live 3D view of the room in the browser'
      ],
      stack: ['ESP-IDF (C)', 'ESP32-S3', 'Python', 'FastAPI', 'WebSocket', 'React', 'Vite', 'Three.js'],
      notes: 'Position is only good to about 1 to 2 metres. The heart rate and breathing readouts are experimental and not reliable on this hardware; measuring them properly takes RF equipment that costs far more than an ESP32. The firmware is a rewrite of the upstream RuView firmware, done to fix a bug that corrupted node IDs.'
    }
  ];

  const filters = [
    { id: 'all', label: 'All', icon: 'gAll' },
    { id: 'ml', label: 'Machine learning', icon: 'gBrain' },
    { id: 'apps', label: 'Applications', icon: 'gApp' },
    { id: 'hardware', label: 'Hardware', icon: 'gChip' },
    { id: 'business', label: 'Business', icon: 'gBriefcase' }
  ];

  const profile = {
    name: 'Jonah',
    fullName: 'Jonathan Gigi',
    role: 'Developer',
    github: 'https://github.com/jonahgigi534-wq',
    email: 'jonahgigi534@gmail.com',
    linkedin: '',
    about: [
      'I build desktop apps, data tools and embedded hardware, usually start to finish. I like projects where the hard part is actually hard: finding any file on a PC before you finish typing, stitching two generations of NASA fire satellites into one fair record, finding people in a room with nothing but WiFi.',
      'Most of what I make is open source. I like software that works without an account or a subscription.',
      'Each repo says plainly what works and what does not. A forecast or a sensor reading is only useful if you know how far to trust it.'
    ],
    /* About Me side cards. `glyph` keys into apps.js GLYPHS; `tile` is
       [background, text colour, label] for a small lettered icon. */
    focus: [
      { label: 'Machine Learning', glyph: 'ml' },
      { label: 'Desktop Apps', glyph: 'app' },
      { label: 'Embedded Hardware', glyph: 'chip' },
      { label: 'Signal Processing', glyph: 'wave' },
      { label: 'Data Dashboards', glyph: 'chart' },
      { label: 'Problem Solving', glyph: 'bulb' }
    ],
    software: [
      { label: 'Python', tile: ['#3572a5', '#ffd43b', 'Py'] },
      { label: 'JavaScript', tile: ['#f0db4f', '#222', 'JS'] },
      { label: 'C / ESP-IDF', tile: ['#c4302b', '#fff', 'C'] },
      { label: 'Electron', tile: ['#2b2e3a', '#9feaf9', 'El'] },
      { label: 'React', tile: ['#20232a', '#61dafb', 'Re'] },
      { label: 'FastAPI', tile: ['#059487', '#fff', 'API'] },
      { label: 'VS Code', tile: ['#0065a9', '#fff', 'VS'] },
      { label: 'Claude Code', tile: ['#d97757', '#fff', 'CC'] }
    ],
    skills: [
      'Python', 'JavaScript', 'C', 'Electron', 'FastAPI', 'React', 'Three.js',
      'scikit-learn', 'ONNX Runtime', 'ESP-IDF', 'Node.js', 'Vite',
      'Signal processing', 'ML calibration', 'Desktop packaging'
    ]
  };

  /* My Resume, in the style of Jake Gutierrez's LaTeX template; laid out
     by js/resume.js, which draws `sections` in order. Kinds: 'entries'
     (two-line headings with bullets), 'list' (columns), 'projects' and
     'skills'. The phone number is left off on purpose: this page is public. */
  const resume = {
    name: 'Jonathan Gigi',
    location: 'Cypress, Texas',
    contact: [
      { icon: 'mail', text: 'jonahgigi534@gmail.com', href: 'mailto:jonahgigi534@gmail.com' },
      { icon: 'globe', text: 'jonahgigi534-wq.github.io/JonahXP (contains project repos)', href: 'https://jonahgigi534-wq.github.io/JonahXP/' }
    ],
    sections: [
      { title: 'Education', kind: 'entries', items: [
        { name: 'Cypress Woods High School', right: '4.0 Unweighted GPA', sub: 'Expected Graduation 2029', subRight: 'Class Rank: 1/932' }
      ] },
      { title: 'Relevant Coursework', kind: 'list', items: ['AP Physics 1', 'AP Computer Science A', 'AP Precalculus'] },
      { title: 'Experience', kind: 'entries', items: [
        { name: 'ContractorFlow', right: 'May 2025 - December 2025', sub: 'Founder', subRight: 'Cypress, Texas', bullets: [
          'Added an average of $98,000 in top-line revenue per client over an initial 3-month period.',
          "Implemented an AI lead nurturing system using OpenAI/Twilio SMS APIs to automate contractors' sales.",
          'Ran Meta ad campaigns generating inbound leads for roofing contractors in Dallas-Fort Worth and Houston.'
        ] },
        { name: 'Lone Star College', right: 'August - September 2026', sub: 'Teaching Assistant & Java Curriculum Developer', subRight: 'Houston, Texas', bullets: [
          'Wrote original Codeforces-style competitive programming problems and created Java curriculum materials.'
        ] }
      ] },
      { title: 'Leadership', kind: 'entries', items: [
        { name: 'Future Business Leaders of America (FBLA)', right: 'April 2026 - Present', sub: 'Head of Membership', subRight: 'Cypress, Texas', bullets: [
          "Built and managed the chapter's membership hub, tracking member points and participation through Google Apps Script automations."
        ] },
        { name: 'Key Club', right: 'May 2026 - Present', sub: 'Webmaster', subRight: 'Cypress, Texas', bullets: [
          'Built a Python reminder system that tracks volunteer hours for 200+ students and sends weekly automated alerts.'
        ] }
      ] },
      { title: 'Awards & Competitions', kind: 'entries', items: [
        { name: 'NASA Space Apps Hackathon', right: 'November 2026', sub: 'Global Nominee', subRight: 'Houston, Texas', bullets: [
          'Developed an interactive web app that turns 25 years of NASA satellite fire data (MODIS and VIIRS, 2001-present) into one consistent record for any area on Earth.',
          'Built a Python data pipeline (pandas, DuckDB, SciPy) and FastAPI backend with an hourly live NASA FIRMS feed, deployed with Docker on Azure Container Apps.'
        ] },
        { name: 'NASA Radioisotope Power Systems Contest', right: '2024', sub: 'National Semifinalist (1 of 15 Nationwide)', subRight: '', bullets: [
          'Wrote an essay proposing an original NASA mission powered by radioisotope power systems (RPS); selected as a national semifinalist.'
        ] }
      ] },
      { title: 'Projects', kind: 'projects', items: [
        { name: 'Membership Management App for FBLA', tech: 'SQLite, Express.js, React.js, Node.js', when: 'May 2026', bullets: [
          'Developed a full-stack membership hub that tracks member points and supports admin CSV uploads.'
        ] },
        { name: 'Embedded Traffic Control System', tech: 'Raspberry Pi Pico W, MicroPython', when: '2024', bullets: [
          'Built an ultrasonic-sensor traffic controller using state machine logic, non-blocking control, LEDs, and an LCD.'
        ] },
        { name: 'Vital Signs Detector', tech: 'ESP32-S3, Sensors', when: '2024', bullets: [
          'Prototyped an ESP32-S3 device that measures and reports heart rate and breathing rate from on-board sensors.'
        ] },
        { name: 'Sift: Improved File Search for Windows', tech: 'Python, Win32 API, WebView2, Inno Setup', when: 'November 2026', bullets: [
          'Built a desktop file explorer that indexes 1.9 million files across every drive and returns name searches in about 0.1 seconds, fully offline.',
          "Found 13× more matching files than File Explorer's indexed search while running 2.3× faster, and over 3,000× faster than a full scan of the drive (327 s)."
        ] }
      ] },
      { title: 'Technical Skills', kind: 'skills', items: [
        { label: 'Languages', items: 'Java, Python, JavaScript, HTML/CSS, SQL' },
        { label: 'Frameworks & Tools', items: 'React.js, Node.js, Express.js, FastAPI, Docker, Git/GitHub, Raspberry Pi, ESP32' }
      ] }
    ]
  };

  window.XPData = Object.freeze({ projects, filters, profile, resume });
})();
