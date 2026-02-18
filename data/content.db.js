// USCG Intranet Content DB
window.USCG_DB = window.USCG_DB || {};
window.USCG_DB.content = {
  items: [
    // --- NEWS ITEMS (10) ---
    {
      id: "n1v1", canonicalId: "n1", type: "news", status: "current", version: 1,
      title: "Helicopter Rescue Training in Storm Conditions",
      summary: "USCG crews conduct advanced rescue drills in severe weather.",
      bodyHtml: "<p>USCG aircrews completed a series of advanced rescue drills in simulated storm conditions off the New England coast. The training focused on hoist operations, swimmer deployment, and rapid response protocols.</p>",
      tags: ["Operations", "Training"],
      updatedAt: "2024-04-20T08:00:00Z",
      thumbnail: "assets/img/news1.jpg",
      heroImage: "assets/img/news1.jpg",
      cta: [{label: "View Gallery", href: "#", style: "blue"}],
      audience: {personasInclude: ["enlisted", "officer"], areasInclude: ["LANTAREA"], stationsInclude: ["Sector Boston"]}
    },
    {
      id: "n2v1", canonicalId: "n2", type: "news", status: "current", version: 1,
      title: "USCG Participates in PACAREA Joint Exercise",
      summary: "Joint operations with partner agencies enhance readiness.",
      bodyHtml: "<p>USCG units joined PACAREA partners for a large-scale exercise, testing interoperability and communication in multi-agency scenarios.</p>",
      tags: ["Operations", "PACAREA"],
      updatedAt: "2024-04-01T08:00:00Z",
      thumbnail: "assets/img/news2.jpg",
      heroImage: "assets/img/news2.jpg",
      cta: [{label: "Read More", href: "#", style: "gold"}],
      audience: {personasInclude: ["officer"], areasInclude: ["PACAREA"], stationsInclude: []}
    },
    {
      id: "n3v1", canonicalId: "n3", type: "news", status: "current", version: 1,
      title: "Take the new USCG Beard Poll",
      summary: "USCG launches new beard poll after recent policy changes.",
      bodyHtml: "<p>USCG personnel are invited to participate in the new beard poll to provide feedback on recent policy changes regarding facial hair.</p>",
      tags: ["Personnel", "Training"],
      updatedAt: "2024-04-20T08:00:00Z",
      thumbnail: "assets/img/beardpoll.jpg",
      audience: {personasInclude: ["civilian"], areasInclude: ["HQ"], stationsInclude: []}
    },
    {
      id: "n4v1", canonicalId: "n4", type: "news", status: "current", version: 1,
      title: "Major Drug Bust in the Caribbean",
      summary: "USCG intercepts vessel carrying illegal narcotics.",
      bodyHtml: "<p>USCG cutters and air support intercepted a vessel carrying over 2 tons of illegal narcotics in a coordinated operation.</p>",
      tags: ["Operations", "Caribbean"],
      updatedAt: "2024-04-20T08:00:00Z",
      thumbnail: "assets/img/news4.jpg",
      audience: {personasInclude: ["officer", "enlisted"], areasInclude: ["LANTAREA"], stationsInclude: []}
    },
    {
      id: "n5v1", canonicalId: "n5", type: "news", status: "current", version: 1,
      title: "Updated Guidance on Uniform Wear",
      summary: "New standards for uniform compliance released.",
      bodyHtml: "<p>Uniform regulations have been updated to reflect recent policy changes. All personnel are required to review the new standards.</p>",
      tags: ["Policy", "Uniform"],
      updatedAt: "2024-04-20T08:00:00Z",
      thumbnail: "assets/img/news5.jpg",
      audience: {personasInclude: ["enlisted", "officer", "civilian"], areasInclude: ["LANTAREA", "PACAREA"], stationsInclude: []}
    },
    {
      id: "n6v1", canonicalId: "n6", type: "news", status: "current", version: 1,
      title: "Sector Miami Conducts Mass Rescue Drill",
      summary: "Large-scale exercise tests mass rescue protocols.",
      bodyHtml: "<p>Sector Miami led a mass rescue operation drill involving multiple agencies and over 100 simulated survivors.</p>",
      tags: ["Operations", "Training"],
      updatedAt: "2024-04-15T08:00:00Z",
      thumbnail: "assets/img/news6.jpg",
      audience: {personasInclude: ["enlisted", "officer"], areasInclude: ["LANTAREA"], stationsInclude: ["Sector Miami"]}
    },
    {
      id: "n7v1", canonicalId: "n7", type: "news", status: "current", version: 1,
      title: "Finance Office Releases FY25 Budget Guidance",
      summary: "Key updates for unit budget planning.",
      bodyHtml: "<p>Finance office has released the FY25 budget guidance. Units should review and submit questions by May 1.</p>",
      tags: ["Finance", "Policy"],
      updatedAt: "2024-04-10T08:00:00Z",
      thumbnail: "assets/img/news7.jpg",
      audience: {personasInclude: ["officer"], areasInclude: ["HQ"], stationsInclude: []}
    },
    {
      id: "n8v1", canonicalId: "n8", type: "news", status: "current", version: 1,
      title: "New Fitness Standards for Enlisted Personnel",
      summary: "Revised standards take effect June 1.",
      bodyHtml: "<p>Fitness standards for enlisted personnel have been updated. See the full policy for details and implementation timeline.</p>",
      tags: ["Personnel", "Policy"],
      updatedAt: "2024-04-18T08:00:00Z",
      thumbnail: "assets/img/news8.jpg",
      audience: {personasInclude: ["enlisted"], areasInclude: ["PACAREA"], stationsInclude: []}
    },
    {
      id: "n9v1", canonicalId: "n9", type: "news", status: "current", version: 1,
      title: "Sector Boston Upgrades IT Infrastructure",
      summary: "Major IT upgrades improve reliability and speed.",
      bodyHtml: "<p>Sector Boston completed a major IT infrastructure upgrade, improving network reliability and speed for all users.</p>",
      tags: ["IT", "Sector Boston"],
      updatedAt: "2024-04-12T08:00:00Z",
      thumbnail: "assets/img/news9.jpg",
      audience: {personasInclude: ["enlisted", "officer", "civilian"], areasInclude: ["LANTAREA"], stationsInclude: ["Sector Boston"]}
    },
    {
      id: "n10v1", canonicalId: "n10", type: "news", status: "current", version: 1,
      title: "USCG Launches New Employee Handbook",
      summary: "Comprehensive guide for all personnel now available.",
      bodyHtml: "<p>The new Employee Handbook covers policies, benefits, and resources for all USCG personnel.</p>",
      tags: ["Policy", "Resource"],
      updatedAt: "2024-04-05T08:00:00Z",
      thumbnail: "assets/img/news10.jpg",
      audience: {personasInclude: ["enlisted", "officer", "civilian"], areasInclude: ["HQ", "LANTAREA", "PACAREA"], stationsInclude: []}
    },
    // --- ANNOUNCEMENTS (8) ---
    {
      id: "a1v1", canonicalId: "a1", type: "announcement", status: "current", version: 1,
      title: "Pacific Area Drill Scheduled for May 5th",
      summary: "All PACAREA units to participate in annual drill.",
      bodyHtml: "<p>Annual PACAREA drill will take place on May 5th. All units are required to review participation instructions.</p>",
      tags: ["PACAREA", "Drill"],
      updatedAt: "2024-04-20T08:00:00Z",
      thumbnail: "assets/img/ann1.jpg",
      audience: {personasInclude: ["enlisted", "officer"], areasInclude: ["PACAREA"], stationsInclude: []}
    },
    {
      id: "a2v1", canonicalId: "a2", type: "announcement", status: "current", version: 1,
      title: "Leave Request Process for Civilian Personnel",
      summary: "New leave request process effective immediately.",
      bodyHtml: "<p>Civilian personnel must use the new online leave request form for all future requests.</p>",
      tags: ["Personnel", "Leave"],
      updatedAt: "2024-04-20T08:00:00Z",
      thumbnail: "assets/img/ann2.jpg",
      audience: {personasInclude: ["civilian"], areasInclude: ["HQ"], stationsInclude: []}
    },
    {
      id: "a3v1", canonicalId: "a3", type: "announcement", status: "current", version: 1,
      title: "New Fitness Standards for Enlisted Personnel",
      summary: "Revised standards take effect June 1.",
      bodyHtml: "<p>Fitness standards for enlisted personnel have been updated. See the full policy for details and implementation timeline.</p>",
      tags: ["Personnel", "Policy"],
      updatedAt: "2024-04-18T08:00:00Z",
      thumbnail: "assets/img/ann3.jpg",
      audience: {personasInclude: ["enlisted"], areasInclude: ["PACAREA"], stationsInclude: []}
    },
    {
      id: "a4v1", canonicalId: "a4", type: "announcement", status: "current", version: 1,
      title: "Uniform Regulations Updated",
      summary: "All personnel must review new uniform standards.",
      bodyHtml: "<p>Uniform regulations have been updated. Please review the new standards and ensure compliance.</p>",
      tags: ["Policy", "Uniform"],
      updatedAt: "2024-04-17T08:00:00Z",
      thumbnail: "assets/img/ann4.jpg",
      audience: {personasInclude: ["enlisted", "officer", "civilian"], areasInclude: ["LANTAREA", "PACAREA"], stationsInclude: []}
    },
    {
      id: "a5v1", canonicalId: "a5", type: "announcement", status: "current", version: 1,
      title: "Sector Boston IT Maintenance",
      summary: "Scheduled IT maintenance for Sector Boston.",
      bodyHtml: "<p>Sector Boston will undergo scheduled IT maintenance on April 25th. Expect brief outages.</p>",
      tags: ["IT", "Sector Boston"],
      updatedAt: "2024-04-15T08:00:00Z",
      thumbnail: "assets/img/ann5.jpg",
      audience: {personasInclude: ["enlisted", "officer", "civilian"], areasInclude: ["LANTAREA"], stationsInclude: ["Sector Boston"]}
    },
    {
      id: "a6v1", canonicalId: "a6", type: "announcement", status: "current", version: 1,
      title: "Finance Policy Update",
      summary: "New finance policy effective May 1.",
      bodyHtml: "<p>Finance policy updates will take effect May 1. Review the new policy document for details.</p>",
      tags: ["Finance", "Policy"],
      updatedAt: "2024-04-10T08:00:00Z",
      thumbnail: "assets/img/ann6.jpg",
      audience: {personasInclude: ["officer"], areasInclude: ["HQ"], stationsInclude: []}
    },
    {
      id: "a7v1", canonicalId: "a7", type: "announcement", status: "current", version: 1,
      title: "Employee Handbook Released",
      summary: "Comprehensive guide for all personnel now available.",
      bodyHtml: "<p>The new Employee Handbook covers policies, benefits, and resources for all USCG personnel.</p>",
      tags: ["Policy", "Resource"],
      updatedAt: "2024-04-05T08:00:00Z",
      thumbnail: "assets/img/ann7.jpg",
      audience: {personasInclude: ["enlisted", "officer", "civilian"], areasInclude: ["HQ", "LANTAREA", "PACAREA"], stationsInclude: []}
    },
    {
      id: "a8v1", canonicalId: "a8", type: "announcement", status: "current", version: 1,
      title: "Training Center Yorktown Open House",
      summary: "Open house event for all personnel and families.",
      bodyHtml: "<p>Training Center Yorktown will host an open house event on May 10th. All are welcome.</p>",
      tags: ["Training", "Event"],
      updatedAt: "2024-04-08T08:00:00Z",
      thumbnail: "assets/img/ann8.jpg",
      audience: {personasInclude: ["enlisted", "officer", "civilian"], areasInclude: ["LANTAREA", "PACAREA"], stationsInclude: ["Training Center Yorktown"]}
    },
    // --- RESOURCES (8) ---
    {
      id: "r1v1", canonicalId: "r1", type: "resource", status: "current", version: 1,
      title: "Budget Change",
      summary: "Submit a budget change request.",
      bodyHtml: "<p>Use this form to request a change to your unit's budget allocation.</p>",
      tags: ["Finance", "Form"],
      updatedAt: "2024-04-01T08:00:00Z",
      thumbnail: "assets/img/res1.jpg",
      cta: [{label: "Open Form", href: "#", style: "blue"}],
      audience: {personasInclude: ["officer"], areasInclude: ["HQ"], stationsInclude: []}
    },
    {
      id: "r2v1", canonicalId: "r2", type: "resource", status: "current", version: 1,
      title: "Uniform Regulations",
      summary: "Access the latest uniform regulations.",
      bodyHtml: "<p>Download the latest uniform regulations and compliance checklist.</p>",
      tags: ["Policy", "Uniform"],
      updatedAt: "2024-04-01T08:00:00Z",
      thumbnail: "assets/img/res2.jpg",
      cta: [{label: "Download PDF", href: "#", style: "gold"}],
      audience: {personasInclude: ["enlisted", "officer", "civilian"], areasInclude: ["LANTAREA", "PACAREA"], stationsInclude: []}
    },
    {
      id: "r3v1", canonicalId: "r3", type: "resource", status: "current", version: 1,
      title: "Leave & Liberty Policy",
      summary: "Review leave and liberty policies.",
      bodyHtml: "<p>All personnel should review the current leave and liberty policy for their area.</p>",
      tags: ["Policy", "Leave"],
      updatedAt: "2024-04-01T08:00:00Z",
      thumbnail: "assets/img/res3.jpg",
      cta: [{label: "View Policy", href: "#", style: "green"}],
      audience: {personasInclude: ["enlisted", "officer", "civilian"], areasInclude: ["HQ", "LANTAREA", "PACAREA"], stationsInclude: []}
    },
    {
      id: "r4v1", canonicalId: "r4", type: "resource", status: "current", version: 1,
      title: "IT Request Form",
      summary: "Submit an IT support request.",
      bodyHtml: "<p>Use this form to request IT support for your unit or station.</p>",
      tags: ["IT", "Form"],
      updatedAt: "2024-04-01T08:00:00Z",
      thumbnail: "assets/img/res4.jpg",
      cta: [{label: "Open IT Form", href: "#", style: "blue"}],
      audience: {personasInclude: ["enlisted", "officer", "civilian"], areasInclude: ["HQ", "LANTAREA", "PACAREA"], stationsInclude: []}
    },
    {
      id: "r5v1", canonicalId: "r5", type: "resource", status: "current", version: 1,
      title: "Parental Leave",
      summary: "Information on parental leave benefits.",
      bodyHtml: "<p>Learn about parental leave options and eligibility requirements.</p>",
      tags: ["Personnel", "Leave"],
      updatedAt: "2024-04-01T08:00:00Z",
      thumbnail: "assets/img/res5.jpg",
      cta: [{label: "Learn More", href: "#", style: "green"}],
      audience: {personasInclude: ["enlisted", "officer", "civilian"], areasInclude: ["HQ", "LANTAREA", "PACAREA"], stationsInclude: []}
    },
    {
      id: "r6v1", canonicalId: "r6", type: "resource", status: "current", version: 1,
      title: "Employee Handbook",
      summary: "Comprehensive guide for all personnel.",
      bodyHtml: "<p>The Employee Handbook covers policies, benefits, and resources for all USCG personnel.</p>",
      tags: ["Policy", "Handbook"],
      updatedAt: "2024-04-01T08:00:00Z",
      thumbnail: "assets/img/res6.jpg",
      cta: [{label: "Download Handbook", href: "#", style: "orange"}],
      audience: {personasInclude: ["enlisted", "officer", "civilian"], areasInclude: ["HQ", "LANTAREA", "PACAREA"], stationsInclude: []}
    },
    {
      id: "r7v1", canonicalId: "r7", type: "resource", status: "current", version: 1,
      title: "Travel Policy",
      summary: "Guidance for official travel.",
      bodyHtml: "<p>Review the latest travel policy and procedures for official USCG travel.</p>",
      tags: ["Policy", "Travel"],
      updatedAt: "2024-04-01T08:00:00Z",
      thumbnail: "assets/img/res7.jpg",
      cta: [{label: "View Travel Policy", href: "#", style: "gold"}],
      audience: {personasInclude: ["officer", "civilian"], areasInclude: ["HQ", "PACAREA"], stationsInclude: []}
    },
    {
      id: "r8v1", canonicalId: "r8", type: "resource", status: "current", version: 1,
      title: "Training Calendar",
      summary: "Upcoming training events and deadlines.",
      bodyHtml: "<p>See the full calendar of upcoming training events and registration deadlines.</p>",
      tags: ["Training", "Calendar"],
      updatedAt: "2024-04-01T08:00:00Z",
      thumbnail: "assets/img/res8.jpg",
      cta: [{label: "View Calendar", href: "#", style: "blue"}],
      audience: {personasInclude: ["enlisted", "officer", "civilian"], areasInclude: ["HQ", "LANTAREA", "PACAREA"], stationsInclude: []}
    },
    // --- ALARMS (3) ---
    {
      id: "alarm1v1", canonicalId: "alarm1", type: "alarm", status: "current", version: 1,
      title: "DHS Shutdown Policy Update.",
      summary: "All personnel should consult their supervisors for specific guidance related to their roles and responsibilities during a potential shutdown.",
      severity: "critical", activeUntil: "2026-02-14T06:00:00Z", ackRequired: true,
      tags: ["Sector Boston", "Weather"],
      updatedAt: "2026-02-13T08:00:00Z",
      audience: {personasInclude: ["enlisted", "officer"], areasInclude: ["LANTAREA"], stationsInclude: ["Sector Boston"]}
    },
    {
      id: "alarm2v1", canonicalId: "alarm2", type: "alarm", status: "current", version: 1,
      title: "Scheduled network maintenance HQ 2200-0200.",
      summary: "Expect brief outages during maintenance window.",
      severity: "warning", activeUntil: "2026-02-15T02:00:00Z", ackRequired: false,
      tags: ["HQ", "IT"],
      updatedAt: "2026-02-13T08:00:00Z",
      audience: {personasInclude: ["enlisted", "officer", "civilian"], areasInclude: ["HQ"], stationsInclude: []}
    },
    {
      id: "alarm3v1", canonicalId: "alarm3", type: "alarm", status: "current", version: 1,
      title: "Finance policy update effective May 1.",
      summary: "Review the new policy document for details.",
      severity: "info", activeUntil: "2026-05-01T00:00:00Z", ackRequired: false,
      tags: ["Finance", "Policy"],
      updatedAt: "2026-02-13T08:00:00Z",
      audience: {personasInclude: ["officer"], areasInclude: ["HQ"], stationsInclude: []}
    }
  ]
};