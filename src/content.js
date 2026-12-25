// All the words on the site are in this file.
// Change the text between the quotes, save the file, and push it to GitHub. The site updates by itself.

export const me = {
  name: 'Bharath Sankaran J',
  bigName: 'BHARATH', // the large printed letters at the top
  role: 'mainframe developer',
  intro:
    'I write COBOL, JCL and OmniPlus code for US retirement plans. I have moved a client from old payroll files to a new system, and I build GitHub Copilot agents for repeated work. I work at Voya India in Bengaluru.',
  email: 'bharathsankar28@gmail.com',
  linkedin: 'https://www.linkedin.com/in/bharath-sankaran-j-716781145',
  resumeFile: 'Bharath_Sankaran_J_Resume.pdf', // the PDF is in the public folder
  place: 'Bengaluru, India',
}

// The green screen and the modern page both show these rows
export const screens = [
  {
    name: 'Profile',
    rows: [
      ['Name', 'Bharath Sankaran\u00a0J'],
      ['Role', 'Mainframe developer'],
      ['Company', 'Voya India'],
      ['Since', 'October 2024'],
      ['City', 'Bengaluru, can relocate'],
      ['Works with', 'COBOL, JCL, VSAM, OmniPlus'],
      ['Award', 'NOVA Award, 2025'],
    ],
  },
  {
    name: 'Work',
    rows: [
      ['Requests', '15 delivered'],
      ['In 2025', '6'],
      ['In 2026', '9'],
      ['Task time', '8 hours, now about 6'],
      ['Taken over', '4 requests, no delays'],
      ['New clients', 'Set up end to end'],
      ['Support', 'Batch jobs, root cause'],
    ],
  },
  {
    name: 'Projects',
    rows: [
      ['Payroll', 'Old files to a new interface'],
      ['XML', 'First XML report in the team'],
      ['Roth', 'Automatic in-plan conversion'],
      ['Catch-up', 'Pre-tax and Roth reporting'],
      ['Agent 1', 'Updates cards in many plans'],
      ['Agent 2', 'Documents COBOL extracts'],
      ['Clients', '4 US companies'],
    ],
  },
  {
    name: 'Skills',
    rows: [
      ['Code', 'COBOL, JCL, OmniScript, SQL'],
      ['Files', 'VSAM, XML, SORT'],
      ['Retirement', 'FIS OmniPlus, TRA Builder'],
      ['Tools', 'GitHub, ClearCase, IBM TWS'],
      ['AI', 'Copilot and custom agents'],
      ['Domain', '401(k), loans, rollovers'],
      ['Basic', 'DB2 and CICS'],
    ],
  },
  {
    name: 'Study',
    rows: [
      ['Degree', 'B.E., Electronics and Communication'],
      ['College', 'Hindusthan Institute of Technology'],
      ['City', 'Coimbatore'],
      ['Year', '2023'],
      ['CGPA', '8.1'],
      ['Courses', 'COBOL, Linux shell scripting'],
      ['AI courses', 'Copilot, prompt engineering'],
    ],
  },
]

export const requests = [
  { year: '2025', count: 6 },
  { year: '2026', count: 9 },
]
export const taskHours = { before: 8, now: 6 }

export const facts = [
  { title: 'NOVA Award, first quarter of 2025', text: 'Given by Voya India for talent, enthusiasm and impact as a new hire.' },
  { title: '4 requests taken over, no delays', text: 'They were reassigned to me from others. I also helped teammates on more than 5 of theirs.' },
]

// The payroll job uses made-up people and amounts. Never put real client data here.
export const people = [
  { id: '10001', name: 'Anitha R', balance: 4200 },
  { id: '10002', name: 'Bala K', balance: 1850 },
  { id: '10003', name: 'Chitra M', balance: 9040 },
  { id: '10004', name: 'David S', balance: 620 },
]
export const payrollFile = [
  { id: '10003', amount: '250.00' },
  { id: '10001', amount: '100.00' },
  { id: '10002', amount: '75.50' },
  { id: '10004', amount: '5O.00' }, // the letter O instead of a zero, on purpose
  { id: '10009', amount: '40.00' }, // nobody has this number, on purpose
]

// The four parts of the system. Projects use these names in "touches".
export const parts = [
  { id: 'files', name: 'Payroll files', text: 'The client sends people and pay data.' },
  { id: 'jobs', name: 'COBOL and JCL jobs', text: 'Batch jobs check and convert it.' },
  { id: 'omni', name: 'OmniPlus', text: 'The retirement accounts are updated.' },
  { id: 'results', name: 'Results', text: 'Feedback, extracts and reports go back.' },
]

export const projects = [
  {
    title: 'Payroll interface migration',
    who: 'US manufacturing client',
    tools: 'COBOL, JCL, PROCs, OmniPlus',
    touches: ['files', 'jobs', 'omni', 'results'],
    summary: 'I moved this client off its legacy payroll process and onto an interface that works with Workday.',
    points: [
      'Built new demographic, financial and feedback modules, with their job streams.',
      'Added the rules for rehire vesting, refunds and clearing old deferrals.',
      'Updated the extract for status and salary changes.',
    ],
  },
  {
    title: 'Deferred compensation XML report',
    who: 'US asset management client',
    tools: 'OmniScript, XML',
    touches: ['omni', 'results'],
    summary: 'I built the first XML plan report in the team. Its pattern is now reused.',
    points: [
      'Fixed tag errors in the plan-creation jobs, so other systems can read the output.',
      'Wrote a check that looks for each person in two plans.',
    ],
  },
  {
    title: 'Automatic in-plan Roth conversion',
    who: 'US communications technology client',
    tools: 'COBOL',
    touches: ['jobs', 'results'],
    summary: 'I added automatic Roth conversion to the extract and interface programs.',
    points: [
      'Fixed the withdrawal adjustment logic and tested the rules for each fund.',
      'Standardized the documentation and tested the full flow before production.',
    ],
  },
  {
    title: 'Catch-up contribution changes',
    who: 'US agricultural lending client',
    tools: 'COBOL',
    touches: ['jobs', 'results'],
    summary: 'I changed the COBOL logic so that pre-tax and Roth catch-up contributions are reported accurately.',
    points: ['Look after the weekly feedback interface, with several updates delivered on schedule.'],
  },
  {
    title: 'Card update agent',
    who: 'GitHub Copilot agent',
    tools: 'GitHub Copilot, prompt engineering, SORT',
    touches: ['jobs', 'omni'],
    summary: 'I built an agent that finds matching SORT and Tranrules cards in many plans and makes the same change in each.',
    points: ['Replaces editing the cards by hand, one plan at a time.'],
  },
  {
    title: 'Extract analysis agent',
    who: 'GitHub Copilot agent',
    tools: 'GitHub Copilot, prompt engineering, COBOL',
    touches: ['results'],
    summary: 'I built an agent that reads a COBOL extract and writes standard documentation of how it works.',
    points: [],
  },
]

export const skills = [
  ['Mainframe', 'COBOL, Micro Focus COBOL, JCL, PROCs, copybooks, SORT, VSAM files, XML, IBM z/OS, batch processing'],
  ['Recordkeeping', 'FIS OmniPlus, OmniScript, TRA Builder, Tranrules cards'],
  ['Tools', 'Git, GitHub, ClearCase, VS Code, Linux, shell scripting, IBM TWS job scheduling'],
  ['AI-assisted development', 'GitHub Copilot, custom Copilot agents, prompt engineering'],
  ['Retirement domain', '401(k), deferred compensation, payroll, loans, withdrawals, rollovers, forfeitures, ERISA'],
  ['Web and database', 'HTML, CSS, SQL, PostgreSQL, pgAdmin'],
  ['Basic knowledge', 'DB2 and CICS'],
]

export const work = {
  title: 'Software Engineer, Voya India',
  when: 'October 2024 to present, Bengaluru. Voya India is the global capability center of Voya Financial.',
  points: [
    'I set up new clients end to end, with their demographic, financial, feedback and extract jobs.',
    'I watch the batch jobs in production, find the root cause when one fails, and fix it.',
    'I led a team session on moving code to production with GitHub, and helped teammates start using it.',
    'I mentor new joiners and teach sessions on ClearCase, interfaces and GitHub Copilot.',
  ],
}
export const study = {
  title: 'B.E., Electronics and Communication',
  text: 'Hindusthan Institute of Technology, Coimbatore. Finished in 2023 with a CGPA of 8.1.',
}
export const courses = [
  'COBOL Essential Training',
  'Linux Shell Scripting',
  'AI Pair Programming with GitHub Copilot',
  'Prompt Engineering: How to Talk to the AIs',
  'Microsoft Copilot for Productivity',
]

// The resume window. Keep it the same as the PDF in the public folder.
export const resume = {
  headline: 'Mainframe Developer | COBOL, JCL, VSAM, FIS OmniPlus | US Retirement Services',
  place: 'Bengaluru, India (open to relocation)',
  sections: [
    {
      title: 'Professional summary',
      text: 'Mainframe Developer with 2+ years of experience in US retirement services at Voya India, the global capability center of Voya Financial. Delivered 15 client enhancement requests (CERs) end to end and moved a client off legacy payroll processing using COBOL, JCL and FIS OmniPlus. Built custom GitHub Copilot agents and cut typical task time by about 25%. NOVA Award winner (Q1 2025).',
    },
    {
      title: 'Technical skills',
      points: [
        'Mainframe: COBOL, Micro Focus COBOL, Job Control Language (JCL), PROCs, copybooks, SORT, VSAM files, XML, IBM z/OS, batch processing, DB2 and CICS (basic)',
        'Recordkeeping: FIS OmniPlus, OmniScript, TRA Builder, Tranrules cards',
        'Tools: Git, GitHub, ClearCase, VS Code, Linux, shell scripting, IBM TWS (job scheduling)',
        'AI-assisted development: GitHub Copilot, custom Copilot agents, prompt engineering',
        'Web and database: HTML, CSS, SQL, PostgreSQL, pgAdmin',
        'Domain: US retirement and financial services, 401(k), deferred compensation, payroll, loans, withdrawals, rollovers, forfeitures, ERISA',
      ],
    },
    {
      title: 'Work experience',
      entries: [
        {
          title: 'Software Engineer, Voya India, Bengaluru, October 2024 to present',
          points: [
            'Delivered 15 CERs (6 in 2025, 9 in 2026) across the SDLC: requirement analysis, development, unit testing, code review, deployment and post-deployment validation.',
            'Onboard new clients end to end with demographic, financial, feedback and extract jobs.',
            'Cut typical task time by about 25%, from 8 hours to 6, using GitHub Copilot.',
            'Production support: monitor and troubleshoot batch jobs with root cause analysis.',
            'Took on 4 reassigned CERs and supported teammates on 5+ more with no delays.',
            'Led a team session on GitHub production promotion and helped teammates adopt it.',
            'Mentored new joiners on CER processes, testing and production moves; ran knowledge transfer (KT) sessions on ClearCase, interfaces and GitHub Copilot.',
          ],
        },
      ],
    },
    {
      title: 'Projects',
      entries: [
        {
          title: 'Payroll Interface Migration, US manufacturing client (COBOL, JCL, PROCs, OmniPlus)',
          points: [
            'Built new demographic, financial and feedback COBOL modules and JCL job streams, moving the client from legacy payroll processing to a Workday-aligned interface.',
            'Implemented participant rules for rehire vesting, refund indicators and deferral clearing.',
            'Updated extract logic for participant status and salary changes.',
          ],
        },
        {
          title: 'Deferred Compensation XML Reporting, US asset management client (OmniScript, XML)',
          points: [
            "Developed the team's first XML-based plan report, now a reusable XML pattern.",
            'Fixed XML tag errors in batch plan-creation jobs so that the output parses correctly.',
            "Wrote OmniScript logic that cross-checks a participant's presence across two plans.",
          ],
        },
        {
          title: 'Auto In-Plan Roth Conversion (IPRC), US communications technology client (COBOL)',
          points: [
            'Implemented Auto IPRC requirements across COBOL extract and interface modules.',
            'Fixed withdrawal adjustment logic and validated its fund-specific rules.',
            'Standardized technical documentation and validated end-to-end tests for production.',
          ],
        },
        {
          title: 'Catch-Up Contribution Enhancements, US agricultural lending client (COBOL)',
          points: [
            'Updated COBOL logic to report pre-tax and Roth catch-up contributions accurately.',
            'Maintain the weekly feedback interface, with multiple updates delivered on schedule.',
          ],
        },
      ],
    },
    {
      title: 'AI and automation',
      points: [
        'Card update agent (GitHub Copilot): finds matching SORT and Tranrules cards across multiple plans and applies the required changes, replacing manual plan-by-plan edits.',
        'Extract analysis agent: writes standard documentation of COBOL extract flows.',
        'Training (LinkedIn Learning): AI Pair Programming with GitHub Copilot; Prompt Engineering: How to Talk to the AIs; Microsoft Copilot for Productivity',
      ],
    },
    {
      title: 'Awards and certifications',
      points: [
        'NOVA Award, Voya India (Q1 2025), for talent, enthusiasm and impact as a new hire',
        'COBOL Essential Training, Linux Shell Scripting (LinkedIn Learning)',
      ],
    },
    {
      title: 'Education',
      text: 'Bachelor of Engineering (B.E.), Electronics and Communication Engineering. Hindusthan Institute of Technology, Coimbatore, 2023, CGPA 8.1',
    },
  ],
}
