// ── English Locale (EN) — Intellectual Genealogy Map of the U.S. Constitution (v7) ──
window.GENEALOGY_LOCALES = window.GENEALOGY_LOCALES || {};

window.GENEALOGY_LOCALES.en = {
  meta: {
    lang: "en",
    dir: "ltr",
    pageTitle: "Intellectual Genealogy Map of the U.S. Constitution (509 BCE – 2024)",
    metaDescription: "Interactive bilingual intellectual genealogy map tracing 25 centuries of ideas behind the U.S. Constitution (87 nodes (37 roots & Founders + 50 landmark events), 136 documented links) with Bundled Spine routing and Focus Mode."
  },
  ui: {
    h1: "Intellectual Genealogy of the U.S. Constitution",
    h2: "From Ancient Roots to 21st-Century Constitutional Tests — 26 Centuries of Ideas & Landmarks (509 BCE – 2024)",
    methodologyHtml: `Reviewed against Bailyn, Wood, Lutz, Rakove, Laslett, Hamburger, Farrand, and Founders&nbsp;Online.
      Click any card to <strong>select (lock) it</strong> and scroll freely along its routed pathways (click again to deselect).
      <span class="badge-sample debated">Debated</span> cards and dashed paths mark contested claims; toggle
      <strong>Connected Only (Focus)</strong> to collapse the map into a single-screen lineage view.`,
    filterAll: "All Tiers",
    filterDebated: "Contested / Debated",
    searchPlaceholder: "Search the entire map… (e.g., “Polybius”, “Common Law”, “Slavery”, “Federalist”)",
    searchAria: "Search figures, documents, and historical notes",
    clearSearchAria: "Clear search",
    traceDirect: "Direct Links",
    traceLineage: "Full Lineage",
    focusFullMap: "Full Map",
    focusConnectedOnly: "Connected Only",
    focusToggleTitle: "Hide unrelated cards to see the entire lineage in one frame",
    resetView: "Reset View (Esc)",
    badgeNew: "Added",
    badgeDebated: "Debated",
    defaultNoteTitle: "Historical Note",
    cardDetailsBtn: "Details",
    cardDetailsAria: "Open full detail drawer for",
    connTitle: "Incoming / Outgoing",
    cardAriaSuffix: "Click to select or deselect and trace connections",
    rootHint: "💡 Click any constitutional principle below to trace its intellectual lineage across the map:",
    constitutionBody: "The final U.S. Constitution (1787) and Bill of Rights (1791), forged through 25 centuries of political thought, colonial self-governance, and hard-fought compromises at the Philadelphia Convention.",
    constitutionYear: "Philadelphia 1787 – 1791",
    tooltipDebatedTag: " (Debated)",
    drawerCloseAria: "Close detail drawer",
    drawerLevelPrefix: "Tier",
    drawerTraceLabel: "Map highlight mode:",
    drawerSwitchToLineage: "Switch to Full Lineage",
    drawerSwitchToDirect: "Switch to Direct Links",
    drawerIncomingTitle: "Influenced By",
    drawerOutgoingTitle: "Influenced",
    drawerIncomingEmpty: "Origin node in this map (no upstream inputs recorded).",
    drawerOutgoingEmpty: "Final destination of the map.",
    dockBackTitle: "Scroll smoothly back to this selected card",
    dockDetailsBtn: "Full Details",
    dockDeselectAria: "Deselect (Esc)",
    dockPrincipleLabel: "Active Principle",
    offscreenAbove: (n) => `↑ ${n} above:`,
    offscreenBelow: (n) => `↓ ${n} below:`,
    offscreenJumpTitle: "Smoothly scroll to this card without clearing selection",
    statusSearch: (q, n) => `Search results for “${q}”: ${n} match${Number(n) === 1 ? "" : "es"}`,
    statusPrinciple: (lbl) => `Tracing constitutional principle: “${lbl}”`,
    statusPinned: (title, mode) => `Selected: “${title}” (${mode}) — click again to deselect`,
    statusDebated: "Active filter: Contested & debated historiographical links",
    statusLevel: (num, title) => `Filtered to Tier ${num}: ${title}`,
    sourcesToggleHintOpen: "Hide sources",
    sourcesToggleHintClosed: "Expand sources & archive links",
    sourcesCountLabel: (n) => `${n} Sources & Archives`,
    eraSectionSubtitle: "Post-1791 amendments, crises, and Supreme Court landmarks — click any era below to expand:",
    eraAutoFilterNote: (n) => `Auto-showing ${n} matching event${Number(n) === 1 ? "" : "s"} across all 50 landmarks`,
    eraClearAutoBtn: "Return to selected tab",
    drawerRelatedPrinciplesTitle: "Related Constitutional Principles",
    drawerIntellectualRootsTitle: "Intellectual Roots (Tiers 1–4)",
    eventFeaturedBadge: "Key Landmark",
    statusPrincipleWithEvents: (lbl, n) => `Tracing principle “${lbl}” (+ ${n} linked historical landmark${Number(n) === 1 ? "" : "s"} in Tier 6)`,
    eraCollapseBtn: "Collapse ▴",
    eraCollapsedHint: "Select an era above to expand landmarks and trace their intellectual roots",
    eraPrincipleCollapsedHint: (n) => `📌 ${n} linked historical landmark${Number(n) === 1 ? "" : "s"} for this principle — click to expand`,
    eraSearchCollapsedHint: (n) => `🔍 ${n} match${Number(n) === 1 ? "" : "es"} in Constitutional Legacy — click to expand`,
    statusEventSelected: (title) => `Selected landmark: “${title}” — intellectual lineage illuminated above`,
    sourcesHeading: "Primary Sources & Historiographical References",
    sourcesCaveat: "This map is an educational and analytical synthesis. Historians debate the relative weight of each intellectual tradition; pathways represent well-documented scholarly lineages rather than rigid causal laws."
  },
  levels: [
    { id: 1, key: "l1", numFa: "1", title: "Classical Roots", shortTitle: "Classical\nRoots", colorVar: "--l1" },
    { id: 2, key: "l2", numFa: "2", title: "Religious, English & Colonial Tradition", shortTitle: "Religious,\nEnglish &\nColonial", colorVar: "--l2" },
    { id: 3, key: "l3", numFa: "3", title: "European Enlightenment", shortTitle: "European\nEnlightenment", colorVar: "--l3" },
    { id: 4, key: "l4", numFa: "4", title: "Founders & Convention", shortTitle: "Founders &\nConvention", colorVar: "--l4" },
    { id: 5, key: "l5", numFa: "5", title: "Final Document", shortTitle: "Final\nDocument", colorVar: "--l5" },
    { id: 6, key: "l6", numFa: "6", title: "Constitutional Legacy & Landmarks", shortTitle: "Constitutional\nLegacy &\nLandmarks", colorVar: "--l6" }
  ],

  nodes: [
    // ════════ LEVEL 1: Classical Roots ════════
    {
      id: "node-athens",
      level: 1,
      title: "Athens & Classical Democracy",
      subtitle: "508 – 322 BCE",
      year: "Ancient Athens",
      summary: "Cleisthenes founded Athenian democracy, while Aristotle's Politics ranked mixed constitutional government (Polity) above pure democracy.",
      body: "Cleisthenes laid the foundations of Athenian democratic reforms (508 BCE). Aristotle in his <em>Politics</em> classified regimes and judged mixed constitutional government (<em>Polity</em>) superior to unchecked democracy. Theories of constitutionalism and warnings against the “tyranny of the majority” trace back to these analyses.",
      noteTitle: "Correcting a Common Myth",
      note: "Ancient Athens practiced direct democracy and sortition (selection by lot) for most offices, not elected representation. American representative government owes far more structurally to the Roman Senate and English Parliament than to Athenian practice; Athens's contribution was primarily theoretical—analyzing regime types and the instability of pure democracy."
    },
    {
      id: "node-rome",
      level: 1,
      title: "The Roman Republic",
      subtitle: "509 – 27 BCE",
      year: "Roman Republic",
      summary: "Polybius formulated Rome's “mixed constitution” (Senate, Consuls, Assemblies), and Cicero elaborated the ideal of res publica.",
      body: "Polybius articulated Rome's “mixed constitution”—balancing aristocratic (Senate), executive (Consuls), and popular (Assemblies) elements. Cicero developed the ideal of <em>res publica</em> (the public affair) under natural law. Madison explicitly cited Polybius's testimony on the Carthaginian senate in <em>Federalist No. 63</em> to defend an indirect Senate, and John Adams built his <em>Defence of the Constitutions</em> around Polybius's mixed-government theory.",
      noteTitle: "Historiographical Note",
      note: "Roman influence did not reach Philadelphia only through England; the Founders read Latin directly and repeatedly cited Polybius and Cicero to justify bicameralism and institutional balance."
    },
    {
      id: "node-romanlaw",
      level: 1,
      title: "Roman Civil Law",
      subtitle: "Code of Justinian, 529 CE",
      year: "Rome / Byzantium",
      summary: "The Corpus Juris Civilis formalized the public/private law distinction and reached America indirectly via natural-law jurists.",
      body: "The <em>Corpus Juris Civilis</em> (Justinian's Code) established the distinction between public and private law across European jurisprudence. Its influence on the United States was primarily <em>indirect</em>—transmitted through natural-law and international-law jurists (Grotius, Pufendorf, Vattel) and courts of Equity rather than direct statutory reception.",
      noteTitle: "Correcting a Common Myth",
      note: "Unlike continental civil-law jurisdictions (France, Germany), English Common Law never formally adopted Roman law and evolved along an independent path. Roman law's real bridge to American constitutionalism ran through natural-law philosophy and the law of nations."
    },
    {
      id: "node-stoics",
      level: 1,
      title: "Stoicism & Natural Law",
      subtitle: "300 BCE – 200 CE",
      year: "Greece / Rome",
      summary: "Zeno, Cicero, and Marcus Aurelius articulated a universal “natural law” standing above kings and states.",
      body: "Stoic thinkers—Zeno, Cicero, and Marcus Aurelius—proposed a universal “natural law” (<em>Lex Naturalis</em>) rooted in reason and binding above all rulers and states. Transmitted via Cicero, Grotius, and Locke, this concept became the philosophical bedrock of inherent rights in the Declaration of Independence and Bill of Rights."
    },
    {
      id: "node-iroquois",
      level: 1,
      debated: true,
      badges: ["debated"],
      title: "Iroquois Confederacy (Haudenosaunee)",
      subtitle: "Great Law of Peace — Founding date debated",
      year: "Northeastern America",
      summary: "Benjamin Franklin cited the Six Nations' federal union in 1751 and the Albany Plan (1754); structural impact on 1787 remains contested.",
      body: "Benjamin Franklin referenced the federal league of the Six Nations in a 1751 letter and during the Albany Plan of Union (1754). Historians such as Donald Grinde and Bruce Johansen argue for structural influence on the Founders' federalism, while scholars such as Elisabeth Tooker and Jack Rakove reject that claim, noting no direct references to the Iroquois in the Philadelphia Convention records.",
      noteTitle: "Historiographical Debate",
      note: "Franklin's awareness and admiration of the Iroquois league are well documented, but “structural influence on the 1787 text” remains a contested hypothesis rather than scholarly consensus. A 1988 U.S. Congressional concurrent resolution recognized the Confederacy's influence, but that is a political resolution rather than a consensus historical finding."
    },

    // ════════ LEVEL 2: Religious, English & Colonial Tradition ════════
    {
      id: "node-magna",
      level: 2,
      title: "Magna Carta",
      subtitle: "1215 CE",
      year: "England 1215",
      summary: "Landmark charter subjecting the monarch to written law; Clause 39 laid the foundation for Due Process.",
      body: "The first landmark written charter in the English tradition to place legal limits on royal authority. Clause 39—prohibiting imprisonment or seizure of property “except by the lawful judgment of his peers or by the law of the land”—became the ancestor of <em>Due Process</em> in the Fifth and Fourteenth Amendments.",
      noteTitle: "Correcting a Common Myth",
      note: "Crediting 1215 directly with <em>habeas corpus</em> or the modern jury is an inaccurate shorthand: habeas corpus as a codified writ stems from the Habeas Corpus Act of 1679, and modern criminal/civil juries evolved within Common Law. Magna Carta's authentic legacy is the rule of law and due process."
    },
    {
      id: "node-petition",
      level: 2,
      title: "Edward Coke & Petition of Right",
      subtitle: "Dr. Bonham's Case 1610 | Petition 1628",
      year: "England 1610 / 1628",
      summary: "Coke planted the seed of judicial review in Bonham's Case and authored the 1628 Petition of Right curbing taxation without Parliament.",
      body: "Sir Edward Coke wrote in <em>Dr. Bonham's Case</em> (1610) that the common law could adjudge an act of Parliament void if repugnant to “common right and reason”—an early seed of <em>Judicial Review</em>. He then drafted the <em>Petition of Right</em> (1628) barring non-parliamentary taxation and arbitrary detention. In 1761, James Otis invoked Coke's dictum in Boston to challenge general search warrants (Writs of Assistance)—a moment John Adams called the spark of independence.",
      noteTitle: "Historiographical Note",
      note: "The lineage from Coke through Otis to Hamilton's <em>Federalist No. 78</em> demonstrates that the supremacy of fundamental law over ordinary legislative acts had deep pre-1787 legal roots."
    },
    {
      id: "node-calvin",
      level: 2,
      title: "Calvinist & Covenant Tradition",
      subtitle: "16th-Century Reformation",
      year: "Geneva / New England",
      summary: "Participatory church governance and Covenant Theology shaped the Mayflower Compact (1620) and New England's compact culture.",
      body: "John Calvin pioneered representative church governance through elected elders and synods. The <em>Mayflower Compact</em> (1620)—the earliest written self-governance pact by English settlers in North America—grew directly out of Puritan <em>Covenant Theology</em>.",
      noteTitle: "Historical Nuance",
      note: "Calvin himself held a narrow theory of political resistance, permitting it only through “lesser magistrates” rather than private citizens. Broader popular resistance theory was elaborated by later Calvinists (Theodore Beza and French Huguenot Monarchomachs)."
    },
    {
      id: "node-bible",
      level: 2,
      title: "The Bible & Sermon Tradition",
      subtitle: "Protestant Political Theology",
      year: "1760 – 1805",
      summary: "According to Donald Lutz's empirical study, Scripture accounted for roughly one-third of all citations in Founding-era political literature.",
      body: "Based on Donald Lutz's survey of nearly 15,000 political writings from 1760 to 1805, the Bible—especially Deuteronomy—was the single most cited source in American political discourse (~34% of all citations, outnumbering Locke and Montesquieu combined). New England election sermons infused colonial political language with covenantal accountability and resistance to tyranny.",
      noteTitle: "Historiographical Note",
      note: "Omitting Protestant political theology produces an overly secular, “Enlightenment-only” picture of 18th-century American political thought that contradicts the period's actual print record."
    },
    {
      id: "node-williams",
      level: 2,
      title: "Roger Williams & Rhode Island",
      subtitle: "Founded 1636 | “Wall of Separation” 1644",
      year: "Rhode Island 1636 / 1644",
      summary: "Founded Rhode Island on full liberty of conscience and coined the “wall of separation” metaphor in 1644.",
      body: "Banished from Massachusetts for advocating religious liberty, Roger Williams founded Providence (Rhode Island) in 1636 on full freedom of conscience. In a 1644 treatise against John Cotton, he coined the metaphor of a “hedge or wall of separation” to protect the garden of the church from the wilderness of the state.",
      noteTitle: "Correcting a Common Myth",
      note: "Although Williams coined the “wall of separation” metaphor in 1644, historians Philip Hamburger and Edwin Gaustad show that Jefferson likely never read Williams's writings. Practical pressure for First Amendment religious freedom came more directly from dissenting Baptists (Isaac Backus and John Leland lobbying Madison) alongside Locke's <em>Letter Concerning Toleration</em>."
    },
    {
      id: "node-english-bill",
      level: 2,
      title: "English Bill of Rights",
      subtitle: "1689 CE (Glorious Revolution)",
      year: "England 1689",
      summary: "Guaranteed parliamentary free speech, bans on cruel and unusual punishment, and Protestant arms-bearing.",
      body: "Enacted after the Glorious Revolution (1688), this statute protected parliamentary speech, the right of Protestants to have arms suitable to their condition, bans on cruel and unusual punishments, and free elections. The U.S. Second and Eighth Amendments have clear textual precedents here.",
      noteTitle: "Correcting a Common Myth",
      note: "Not all ten U.S. amendments have English counterparts: the Third Amendment (quartering soldiers) reflects specific colonial grievances, and the Ninth and Tenth Amendments (retained rights and federalist powers) are American innovations. Moreover, Locke drafted the <em>Two Treatises</em> largely before 1689 (1679–1683); Locke and the 1689 Bill share Whig roots rather than simple cause-and-effect."
    },
    {
      id: "node-commonlaw",
      level: 2,
      title: "English Common Law",
      subtitle: "12th c. to Blackstone's Commentaries (1765–69)",
      year: "England (12th c. – 1765)",
      summary: "Accumulated judicial precedent on juries, trial rights, and judicial independence, systematized by William Blackstone.",
      body: "Developing through centuries of judicial precedent from the 12th century onward, Common Law was codified by William Blackstone in <em>Commentaries on the Laws of England</em> (1765–69), detailing personal liberties, criminal and civil juries, and judicial independence. Blackstone sold more copies per capita in the American colonies than in England and served as the practical handbook for most legally trained Founders.",
      noteTitle: "Historiographical Note",
      note: "The Fourth, Fifth, Sixth, and especially Seventh Amendments (civil jury trials) draw directly on Common Law practice and Blackstone rather than solely on Magna Carta's brief 1215 text."
    },
    {
      id: "node-colonial-charters",
      level: 2,
      badges: ["new"],
      title: "Colonial Charters & State Constitutions",
      subtitle: "1639 – 1780 CE",
      year: "Colonies / Early States",
      summary: "150 years of written self-government (from Connecticut's 1639 Fundamental Orders to New York's 1777 Constitution)—the closest institutional template for 1787.",
      body: "From the <em>Fundamental Orders of Connecticut</em> (1639) and royal charters to the revolutionary state constitutions of 1776–1780 (Virginia, Pennsylvania, New York, Massachusetts), Americans ran a real-world laboratory of written constitutionalism. New York's 1777 Constitution in particular provided a working model for an independent, elected chief executive.",
      noteTitle: "Historiographical Note",
      note: "As Donald Lutz demonstrates in <em>The Origins of American Constitutionalism</em>, the most direct textual and institutional blueprint for the 1787 Constitution was not abstract European philosophy, but 150 years of indigenous colonial charters and state constitutions."
    },

    // ════════ LEVEL 3: European Enlightenment ════════
    {
      id: "node-grotius",
      level: 3,
      title: "Hugo Grotius",
      subtitle: "On the Law of War and Peace, 1625",
      year: "Netherlands 1625",
      summary: "Grounded natural law in human reason independent of sectarian theology, founding secular international law and pre-political rights.",
      body: "In <em>De Jure Belli ac Pacis</em>, Grotius argued that natural law rests on rational human nature and holds valid independent of religious disputes. His framing of pre-political rights and rules governing sovereign states fed into Locke's philosophy and the Founders' political vocabulary."
    },
    {
      id: "node-hobbes",
      level: 3,
      title: "Thomas Hobbes",
      subtitle: "Leviathan, 1651",
      year: "England 1651",
      summary: "Reacted to the English Civil War by defending absolute central authority; the Founders accepted the need for central order but rejected absolutism.",
      body: "Writing amid the chaos of the English Civil War, Hobbes argued in <em>Leviathan</em> (1651) that without a sovereign power, life is “solitary, poor, nasty, brutish, and short.” The Founders accepted the necessity of an effective national government while rejecting undivided absolutism—a classic <em>counter-influence</em>.",
      noteTitle: "Historical Nuance",
      note: "Hobbes explicitly attacked Edward Coke's common-law constitutionalism and insisted sovereignty was indivisible; American federalism and separation of powers were engineered directly against that premise."
    },
    {
      id: "node-sidney",
      level: 3,
      title: "Algernon Sidney",
      subtitle: "Discourses Concerning Government (1680s / pub. 1698)",
      year: "England 1683 (executed)",
      summary: "Refuted divine-right monarchy and, after his execution for treason, became the revolutionary generation's textbook of republicanism.",
      body: "Sidney's <em>Discourses Concerning Government</em> dismantled Robert Filmer's theory of the divine right of kings. Executed for treason in 1683, Sidney became a martyr of republican liberty. In an 1825 letter to Henry Lee, Jefferson named Locke and Sidney—alongside Aristotle and Cicero—as primary sources of the “American mind” behind the Declaration of Independence.",
      noteTitle: "Historiographical Note",
      note: "In 18th-century colonial pamphlets, Sidney was cited alongside—and sometimes more prominently than—Locke; attributing revolutionary ideology solely to Locke is a narrower 20th-century simplification."
    },
    {
      id: "node-locke",
      level: 3,
      title: "John Locke",
      subtitle: "Two Treatises of Government (drafted 1679–83 / pub. 1689)",
      year: "England 1689",
      summary: "Defined natural rights (Life, Liberty, Property), government by consent, the right of revolution, and religious toleration.",
      body: "Locke named natural rights as “Life, Liberty, Property,” arguing that government derives legitimacy solely from consent to protect these rights—and that people retain a right of revolution when that trust is broken. His <em>Letter Concerning Toleration</em> (1689) likewise became a cornerstone for religious freedom.",
      noteTitle: "Two Historiographical Notes",
      note: "(1) Peter Laslett proved Locke drafted the <em>Two Treatises</em> during the Exclusion Crisis (1679–1683), before—not after—the 1689 English Bill of Rights. (2) For institutional design in 1787 (checks and balances, extended republic), Madison leaned far more heavily on Montesquieu, Hume, and state constitutions than on Locke; Locke's clearest direct imprint is on Jefferson's Declaration and Mason's Virginia Declaration."
    },
    {
      id: "node-whig",
      level: 3,
      title: "Radical Whig Republicans",
      subtitle: "Cato's Letters, 1720–23",
      year: "England 1720",
      summary: "John Trenchard and Thomas Gordon warned relentlessly against corrupt power and standing armies; the most reprinted political essays in the colonies.",
      body: "In <em>Cato's Letters</em> (1720–23)—which Bernard Bailyn identified as the most widely read and reprinted political essays in pre-revolutionary American newspapers—John Trenchard and Thomas Gordon warned of the inherently aggressive nature of state power, executive corruption, and standing armies."
    },
    {
      id: "node-hume",
      level: 3,
      title: "David Hume",
      subtitle: "Moral & Political Essays (1740s–50s)",
      year: "Scotland 1740s",
      summary: "Urged realistic constitutional design assuming self-interest and argued a large republic could stabilize faction—directly inspiring Federalist 10 & 51.",
      body: "Hume argued that institutions must work with actual human self-interest rather than idealized virtue, writing in “Of the Independency of Parliament” that every man ought to be supposed a “knave” in constitutional design. Madison drew directly on Hume's <em>Idea of a Perfect Commonwealth</em> for his extended-republic argument in <em>Federalist No. 10</em> and his realism in <em>Federalist No. 51</em>."
    },
    {
      id: "node-scottish",
      level: 3,
      badges: ["new"],
      title: "Scottish Enlightenment (Hutcheson & Reid)",
      subtitle: "Moral Sense & Common Sense Philosophy (1725–64)",
      year: "18th-Century Scotland",
      summary: "Francis Hutcheson and Thomas Reid shaped American college curricula; “pursuit of happiness” appeared in Hutcheson before Jefferson.",
      body: "Scottish moral-sense and common-sense philosophers—chiefly Francis Hutcheson and Thomas Reid—reshaped American higher education at Princeton and William & Mary. Hutcheson articulated the “pursuit of happiness” as a natural right, while Reid framed the epistemology of “self-evident truths.”",
      noteTitle: "Correcting a Common Myth",
      note: "Substituting “pursuit of happiness” for Locke's “property” in the Declaration of Independence was not a spontaneous coinage by Jefferson; the phrasing already appeared in Hutcheson's moral philosophy and George Mason's June 1776 Virginia Declaration of Rights."
    },
    {
      id: "node-montesquieu",
      level: 3,
      title: "Montesquieu",
      subtitle: "The Spirit of the Laws, 1748",
      year: "France 1748",
      summary: "Codified the three-way separation of legislative, executive, and judicial powers; the most cited secular European philosopher in America.",
      body: "In <em>L'Esprit des Lois</em> (1748), Montesquieu framed the tripartite separation of legislative, executive, and independent judicial powers as the essential safeguard of political liberty. Both Federalists (Madison in <em>Federalist No. 47</em>) and Anti-Federalists (citing his argument that republics thrive only in small territories) relied heavily on his authority.",
      noteTitle: "Statistical Precision",
      note: "Donald Lutz's 1984 citation study shows Montesquieu was the most cited <em>secular European thinker</em> in Founding-era American political writing (~8.3% of all citations), though across all sources the Bible alone accounted for roughly 34%."
    },
    {
      id: "node-vattel",
      level: 3,
      badges: ["new"],
      title: "Pufendorf & Emer de Vattel",
      subtitle: "Natural Law & The Law of Nations (1672 / 1758)",
      year: "Germany / Switzerland 1758",
      summary: "Vattel's Law of Nations was the Founders' working manual on sovereignty, treaties, citizenship, and federal unions.",
      body: "Samuel von Pufendorf and especially Emer de Vattel in <em>Le Droit des Gens</em> (<em>The Law of Nations</em>, 1758) translated natural law into practical rules of state sovereignty, written constitutions, treaty-making, and federations. Benjamin Franklin sent copies of Vattel to the Continental Congress in 1775, noting it was “continually in the hands of the members.”",
      noteTitle: "Historiographical Note",
      note: "In day-to-day legal debates of the Continental Congress and Philadelphia Convention—from treaty powers to citizenship and state equality—Vattel and Pufendorf were invoked far more practically than Rousseau."
    },
    {
      id: "node-rousseau",
      level: 3,
      title: "Jean-Jacques Rousseau",
      subtitle: "The Social Contract, 1762",
      year: "France 1762",
      summary: "Advanced the “general will” and popular sovereignty, but his direct influence on the 1787 Constitution was minor and contested.",
      body: "Rousseau articulated the “general will” (<em>Volonté Générale</em>) and direct popular sovereignty. Some Americans—especially Jefferson while serving in Paris—engaged with French intellectual circles, yet Rousseau's unitary direct democracy was widely rejected in Philadelphia out of fear of majoritarian tyranny.",
      noteTitle: "Correcting a Common Myth",
      note: "Unlike his central role in the French Revolution, Rousseau's direct impact on the U.S. Constitution was limited. In Lutz's citation rankings, Rousseau falls behind Montesquieu, Blackstone, Locke, Hume, Pufendorf, and Grotius. Anti-Federalist thought stemmed from English Whig traditions and Montesquieu, not Rousseau's centralized “general will.”"
    },

    // ════════ LEVEL 4: American Founders & Convention ════════
    {
      id: "node-paine",
      level: 4,
      badges: ["new"],
      title: "Thomas Paine",
      subtitle: "Common Sense, 1776",
      year: "Philadelphia 1776",
      summary: "The bestselling pamphlet of the Revolution; catalyzed public conversion from royal loyalty to republican independence.",
      body: "Published in January 1776 in plain, electrifying prose, Thomas Paine's <em>Common Sense</em> dismantled hereditary monarchy and Britain's unwritten constitution, declaring that “in America, the law is king.” Selling over 120,000 copies within months, it galvanized colonial public opinion for independence and republican self-rule.",
      noteTitle: "Historical Nuance",
      note: "Paine favored a radical unicameral legislature (modeled in Pennsylvania's 1776 Constitution); John Adams wrote <em>Thoughts on Government</em> specifically to counter Paine's unicameralism and defend a balanced bicameral system."
    },
    {
      id: "node-witherspoon",
      level: 4,
      title: "John Witherspoon",
      subtitle: "President of Princeton & Madison's Mentor",
      year: "New Jersey",
      summary: "Blended Presbyterian covenant theology with Scottish Common Sense philosophy, teaching Madison to check fallible human power.",
      body: "President of the College of New Jersey (Princeton) and the only clergyman to sign the Declaration of Independence. He fused Scottish Common Sense realism with Presbyterian-Calvinist theology, teaching James Madison and several other Convention delegates that because human beings are fallible, political power must be checked by balanced institutions."
    },
    {
      id: "node-mason",
      level: 4,
      title: "George Mason",
      subtitle: "Virginia Declaration of Rights, 1776",
      year: "Virginia",
      summary: "Primary author of the Virginia Declaration of Rights—the direct template for the Bill of Rights; refused to sign the 1787 Constitution.",
      body: "Mason drafted the <em>Virginia Declaration of Rights</em> (June 1776), the first formal state bill of natural rights and the direct textual blueprint for the federal Bill of Rights. Attending the Philadelphia Convention, he refused to sign the final Constitution over its lack of a bill of rights and its slave-trade compromise, joining the Anti-Federalists."
    },
    {
      id: "node-jefferson",
      level: 4,
      title: "Thomas Jefferson",
      subtitle: "Declaration of Independence 1776 | Religious Freedom",
      year: "Virginia (Minister to France, 1787)",
      summary: "Distilled natural-rights philosophy into the Declaration and drafted Virginia's Statute for Religious Freedom, though absent from Philadelphia in 1787.",
      body: "Jefferson translated Lockean, Sidneian, and Scottish Enlightenment natural-rights ideas into the Declaration of Independence (1776). He also authored the <em>Virginia Statute for Religious Freedom</em> (drafted 1777, enacted 1786 with Madison's leadership), which became a key template for the First Amendment.",
      noteTitle: "Key Historiographical Note",
      note: "Jefferson served as U.S. Minister in Paris during the summer of 1787 and <em>did not attend</em> the Philadelphia Convention. His influence on the Constitution was indirect via correspondence with Madison—including shipping two trunks of books on confederacies and pressing in writing for a Bill of Rights."
    },
    {
      id: "node-articles",
      level: 4,
      title: "Articles of Confederation",
      subtitle: "1781 – 1789",
      year: "Confederation Congress",
      summary: "America's first federal charter; its inability to tax, regulate commerce, or quell crises directly triggered the 1787 Convention.",
      body: "The first national governing charter denied Congress power to levy taxes, regulate interstate commerce, or enforce laws directly, and required unanimous consent of all 13 states to amend. Post-war debt crises and the central government's weakness during <em>Shays' Rebellion</em> (1786–87) directly catalyzed the call for the Philadelphia Convention."
    },
    {
      id: "node-madison",
      level: 4,
      title: "James Madison",
      subtitle: "Virginia Plan | Federalist Papers | Bill of Rights",
      year: "Virginia",
      summary: "Architect of the Virginia Plan, co-author of 29 Federalist essays, and floor leader of the Bill of Rights—yet the final text was a collective compromise.",
      body: "Before the Convention, Madison studied two crates of books on ancient and modern confederacies sent by Jefferson from Paris and wrote <em>Vices of the Political System of the United States</em> (1787). He framed the Virginia Plan, wrote 29 <em>Federalist</em> essays (including Nos. 10 and 51), and steered the Bill of Rights through the First Congress (1789).",
      noteTitle: "Historical Nuance",
      note: "The title “Father of the Constitution” can be overstated: legal scholars David Schwartz and John Mikhail (2021) highlight that Madison's most cherished proposals—a federal veto over state laws and proportional representation in the Senate—were defeated. The final text emerged from collective negotiation, not one blueprint."
    },
    {
      id: "node-hamilton",
      level: 4,
      title: "Alexander Hamilton",
      subtitle: "51 Federalist Essays | Executive & Judicial Review",
      year: "New York",
      summary: "Authored 51 of 85 Federalist essays; championed an energetic single executive, national finance, and judicial review (Federalist 78).",
      body: "Hamilton orchestrated and wrote 51 of the 85 <em>Federalist</em> essays. He advocated an energetic unitary executive, a modern national credit system, and an independent Supreme Court, formulating the classic defense of <em>Judicial Review</em> in <em>Federalist No. 78</em>.",
      noteTitle: "Historical Nuance",
      note: "Hamilton's own June 18 Convention proposal (a president and senate serving for life) drew no support, and after New York's other two delegates walked out, he lacked a quorum to cast his state's vote for much of the summer. His towering impact came during ratification (<em>The Federalist</em>) and early federal governance."
    },
    {
      id: "node-adams",
      level: 4,
      title: "John Adams",
      subtitle: "Massachusetts Constitution 1780 | Separation of Powers",
      year: "Massachusetts (Minister to Britain, 1787)",
      summary: "Drafted the Massachusetts Constitution (1780) and Defence of the Constitutions, theorizing three-branch balance and bicameralism.",
      body: "Adams drafted the Massachusetts Constitution (1780)—the oldest written constitution still in continuous operation worldwide and the first American constitution ratified directly by voters via a special convention. In his <em>Defence of the Constitutions</em> (1787), he expanded Polybius's and Montesquieu's theories of balanced three-branch government.",
      noteTitle: "Two Historiographical Notes",
      note: "(1) Like Jefferson in Paris, Adams served as Minister in London during the summer of 1787 and <em>did not attend</em> the Convention, though volume one of his <em>Defence</em> reached delegates just as they convened. (2) Massachusetts was not the first state constitution (Virginia and Pennsylvania wrote theirs in 1776); its distinction lies in popular ratification and continuous operation."
    },
    {
      id: "node-wilson",
      level: 4,
      title: "James Wilson",
      subtitle: "Popular Sovereignty | Committee of Detail",
      year: "Pennsylvania",
      summary: "Fierce advocate of direct sovereignty of “the People” (not states), key Committee of Detail member, and early proposer of independent presidential election.",
      body: "A central force on the <em>Committee of Detail</em>, Scottish-educated James Wilson argued—drawing on Thomas Reid's philosophy—that constitutional authority flows directly from “the people of the United States” rather than a compact of state governments. On June 2, 1787, he proposed electing the president directly via districts, seeding the debates that yielded the Electoral College, and helped negotiate the Three-Fifths Compromise."
    },
    {
      id: "node-morris",
      level: 4,
      title: "Gouverneur Morris",
      subtitle: "Final Penman of the Text & “We the People”",
      year: "Pennsylvania",
      summary: "Principal stylist on the Committee of Style; organized the seven articles and crafted the iconic “We the People of the United States.”",
      body: "The Convention's most frequent speaker and chief penman of the <em>Committee of Style</em>, Morris spent the final five days rewriting the Committee of Detail's draft (“We the People of the States of New-Hampshire, Massachusetts…”) into the enduring “We the People of the United States” and structuring the document into its seven articles. Madison later credited “the finish given to the style and arrangement” squarely to Morris.",
      noteTitle: "Historical Nuance",
      note: "Changing the list of individual states to “We the People of the United States” was both literary brilliance and practical necessity—delegates did not yet know which states would ratify. Philosophically, popular sovereignty owes much to Wilson; its final phrasing belongs to Morris."
    },
    {
      id: "node-franklin",
      level: 4,
      title: "Benjamin Franklin",
      subtitle: "Albany Plan 1754 | Convention Mediator",
      year: "Pennsylvania",
      summary: "Authored the first systematic colonial union plan (Albany, 1754) and mediated key deadlocks before urging unanimous signing.",
      body: "Franklin drafted the Albany Plan of Union (1754)—the first systematic blueprint for a federated colonial union—and is one of the few Founders to sign both the Declaration of Independence and the Constitution. As the Convention's elder statesman, he mediated the Great Compromise deadlock and delivered the famous “Rising Sun” closing speech urging delegates to sign."
    },
    {
      id: "node-compromise",
      level: 4,
      title: "The Great Compromise (Connecticut)",
      subtitle: "Roger Sherman & Oliver Ellsworth | July 1787",
      year: "Philadelphia Convention, 1787",
      summary: "Broke the large- vs. small-state deadlock by pairing a population-based House with an equally apportioned Senate.",
      body: "Madison's Virginia Plan (proportional representation in both chambers) deadlocked against William Paterson's New Jersey Plan (equal state representation). Roger Sherman and Oliver Ellsworth brokered the breakthrough: a House of Representatives apportioned by population and a Senate granting every state equal representation.",
      noteTitle: "Historiographical Note",
      note: "America's distinctive federal bicameralism was not merely copied from Polybius or Rome; its concrete structure emerged directly from this July 1787 political bargain between large and small states."
    },
    {
      id: "node-antifed",
      level: 4,
      title: "The Anti-Federalists",
      subtitle: "Patrick Henry, Richard Henry Lee, “Brutus” & Mason",
      year: "Multiple States (1787–1789)",
      summary: "Invoking Whig skepticism and Montesquieu against consolidated power, they made adding a Bill of Rights the political price of ratification.",
      body: "Patrick Henry, Richard Henry Lee, Melancton Smith, Elbridge Gerry, and the essayist “Brutus” warned that an expansive federal government lacking explicit guarantees would swallow individual liberty and state autonomy. Their sustained opposition in state ratifying conventions forced Federalists to pledge and enact the first ten amendments (1791)."
    }
  ],

  edges: [
    // Level 1 → Level 2 / 3 / 4
    { from: "node-athens", to: "node-magna", reason: "Aristotle's analysis of mixed government and unchecked power helped feed European traditions of legally limited rule." },
    { from: "node-athens", to: "node-commonlaw", reason: "Aristotelian concepts of the “rule of law” influenced English constitutional jurisprudence." },
    { from: "node-rome", to: "node-magna", reason: "The Roman ideal of res publica and legal supremacy over rulers echoed in medieval charters limiting royal authority." },
    { from: "node-rome", to: "node-petition", reason: "Cicero's distinction between natural right and arbitrary statute resonated in Edward Coke's legal arguments." },
    { from: "node-rome", to: "node-madison", reason: "Madison explicitly cited Polybius on the Carthaginian senate in Federalist No. 63 to defend senatorial stability." },
    { from: "node-rome", to: "node-adams", reason: "John Adams anchored his Defence of the Constitutions on Polybius's theory of balanced mixed government." },
    { from: "node-romanlaw", to: "node-commonlaw", reason: "Justinian's division of public and private law indirectly informed Blackstone's taxonomy of English law." },
    { from: "node-romanlaw", to: "node-grotius", reason: "Grotius drew heavily on Roman civil-law concepts to systematize secular natural and international law." },
    { from: "node-romanlaw", to: "node-vattel", reason: "Roman civil-law doctrines flowed through Pufendorf and Vattel into modern theories of sovereignty and treaties." },
    { from: "node-stoics", to: "node-grotius", reason: "The Stoic concept of universal natural law formed the direct philosophical foundation of Grotius's system." },
    { from: "node-stoics", to: "node-locke", reason: "Stoic natural law, mediated through Cicero, shaped Locke's theory of inherent human rights." },
    { from: "node-iroquois", to: "node-franklin", type: "debated", reason: "Franklin cited the Six Nations' federal union in 1751 and the 1754 Albany Plan; its structural impact on 1787 remains debated by historians." },

    // Level 2 → Level 2 / 3 / 4
    { from: "node-bible", to: "node-calvin", reason: "Protestant Covenant Theology grew directly out of Reformed readings of Deuteronomy and biblical covenants." },
    { from: "node-bible", to: "node-colonial-charters", reason: "New England sermons and biblical covenant language shaped early colonial compacts and self-governing charters." },
    { from: "node-bible", to: "node-witherspoon", reason: "Witherspoon synthesized biblical-Presbyterian theology with Scottish Common Sense philosophy in educating the Founders." },
    { from: "node-bible", to: "node-adams", reason: "New England's political sermon culture infused John Adams's moral vocabulary of accountable government." },
    { from: "node-bible", to: "node-antifed", reason: "Many Anti-Federalists drew on covenantal and moral sermon rhetoric to warn against distant, corrupting central power." },

    { from: "node-magna", to: "node-commonlaw", reason: "Magna Carta became the foundational charter of Common Law, repeatedly cited throughout Blackstone's Commentaries." },
    { from: "node-magna", to: "node-locke", reason: "Clause 39's bar on arbitrary royal seizure underpinned Locke's doctrine of legally limited government." },
    { from: "node-magna", to: "node-colonial-charters", reason: "American colonial charters routinely incorporated the “rights of Englishmen” and Clause 39's due-process guarantees." },

    { from: "node-petition", to: "node-hobbes", reason: "Counter-influence: writing amid the English Civil War, Hobbes directly attacked Edward Coke's common-law limits on sovereignty." },
    { from: "node-petition", to: "node-locke", reason: "Coke's insistence that no monarch stands above the law carried into Locke's constitutional theory." },
    { from: "node-petition", to: "node-whig", reason: "Coke's jurisprudence and the 1628 Petition supplied the legal arsenal for Radical Whig critiques of tyranny." },
    { from: "node-petition", to: "node-hamilton", reason: "Coke's Dr. Bonham's Case dictum (via James Otis) is the direct legal ancestor of Hamilton's judicial-review argument in Federalist No. 78." },

    { from: "node-calvin", to: "node-colonial-charters", reason: "Calvinist Covenant Theology directly shaped the Mayflower Compact (1620) and the Fundamental Orders of Connecticut (1639)." },
    { from: "node-calvin", to: "node-locke", reason: "Later Calvinist and Huguenot theories of lawful resistance to tyranny helped pave the way for Locke's right of revolution." },
    { from: "node-calvin", to: "node-rousseau", reason: "Geneva's Calvinist civic-compact tradition shaped Rousseau's political imagination." },
    { from: "node-calvin", to: "node-witherspoon", reason: "As a Presbyterian minister, Witherspoon brought Calvinist realism about human fallibility to Princeton." },

    { from: "node-williams", to: "node-colonial-charters", reason: "The 1663 Rhode Island Royal Charter institutionalized an unprecedented colonial experiment in full liberty of conscience." },
    { from: "node-williams", to: "node-jefferson", type: "debated", reason: "Williams coined the “wall of separation” in 1644, but Jefferson likely never read him; practical links ran indirectly through dissenting Baptists." },
    { from: "node-williams", to: "node-madison", type: "debated", reason: "Dissenting Virginia Baptists inheriting Rhode Island's liberty-of-conscience ethos (e.g., John Leland) pressed Madison for explicit religious freedom." },

    { from: "node-english-bill", to: "node-montesquieu", reason: "Montesquieu studied post-1689 constitutional England as his prime real-world model of balanced liberty." },
    { from: "node-english-bill", to: "node-mason", reason: "The 1689 bans on cruel punishment and excessive bail were directly echoed in Mason's Virginia Declaration of Rights." },
    { from: "node-english-bill", to: "node-constitution", reason: "The Second and Eighth Amendments of the U.S. Bill of Rights have direct textual precedents in the 1689 English Bill." },

    { from: "node-commonlaw", to: "node-colonial-charters", reason: "Common Law procedures and jury trials were embedded in colonial legal systems from the earliest settlements." },
    { from: "node-commonlaw", to: "node-madison", reason: "Blackstone's Commentaries served as the shared legal baseline for Madison and most delegates on due process and legal rights." },
    { from: "node-commonlaw", to: "node-hamilton", reason: "As a practicing lawyer, Hamilton frequently cited Blackstone in legal briefs and the Federalist Papers." },
    { from: "node-commonlaw", to: "node-constitution", reason: "Amendments IV through VII (searches, due process, criminal and civil juries) derive directly from English Common Law." },

    { from: "node-colonial-charters", to: "node-articles", reason: "Colonial charters and inter-colonial compacts provided the initial template for drafting the Articles of Confederation." },
    { from: "node-colonial-charters", to: "node-adams", reason: "Adams drew on New England charter traditions—and critiqued Pennsylvania's 1776 charter—in drafting Massachusetts's 1780 Constitution." },
    { from: "node-colonial-charters", to: "node-hamilton", reason: "New York's 1777 Constitution offered a key working template for an independent, elected executive." },
    { from: "node-colonial-charters", to: "node-constitution", reason: "As Lutz shows, much of the 1787 Constitution's institutional mechanics grew directly out of 150 years of colonial and state charters." },

    // Level 3 → Level 4
    { from: "node-grotius", to: "node-vattel", reason: "Pufendorf and Vattel expanded Grotius's secular natural law into a practical handbook of international and constitutional law." },
    { from: "node-grotius", to: "node-jefferson", reason: "Grotius's concept of pre-political rights and lawful national independence resonated in the Declaration of Independence." },
    { from: "node-grotius", to: "node-madison", reason: "Grotius's natural-law framework for interstate relations informed Madison's notes on ancient and modern confederacies." },

    { from: "node-hobbes", to: "node-hamilton", reason: "A realistic acceptance of the need for energetic central authority appears in Hamilton's advocacy for a strong national government." },
    { from: "node-hobbes", to: "node-madison", reason: "Counter-influence: Madison accepted the Hobbesian need for central order while rejecting absolute power through checks and balances." },

    { from: "node-sidney", to: "node-jefferson", reason: "In 1825, Jefferson named Locke and Sidney as two primary pillars of the “American mind” behind the Declaration." },
    { from: "node-sidney", to: "node-adams", reason: "Adams frequently invoked Sidney's Discourses in defending the rule of law against hereditary absolutism." },

    { from: "node-locke", to: "node-jefferson", reason: "The Declaration's natural rights, consent, and right of revolution directly mirror Locke's Two Treatises, while his Letter Concerning Toleration shaped Jefferson's religious liberty." },
    { from: "node-locke", to: "node-mason", reason: "Mason's 1776 Virginia Declaration of Rights was the first official American state enactment of Locke's natural-rights triad." },
    { from: "node-locke", to: "node-paine", reason: "Thomas Paine translated Lockean social-contract arguments against hereditary monarchy into accessible mass prose." },

    { from: "node-whig", to: "node-paine", reason: "Cato's Letters' fierce warnings against court corruption prepared the colonial public for Paine's Common Sense." },
    { from: "node-whig", to: "node-mason", reason: "Whig distrust of concentrated power reinforced Mason's insistence on strict constitutional limits and a Bill of Rights." },
    { from: "node-whig", to: "node-antifed", reason: "Cato's Letters directly fueled Anti-Federalist fears of a distant national government and standing armies." },

    { from: "node-hume", to: "node-madison", reason: "Madison's extended-republic thesis in Federalist No. 10 and realist institutional design in No. 51 draw directly on Hume's essays." },
    { from: "node-hume", to: "node-hamilton", reason: "Hume's clear-eyed view of human self-interest and institutional incentives echoes across Hamilton's Federalist essays." },

    { from: "node-scottish", to: "node-witherspoon", reason: "Witherspoon introduced Thomas Reid's Scottish Common Sense philosophy into the Princeton curriculum." },
    { from: "node-scottish", to: "node-jefferson", reason: "Hutcheson's “pursuit of happiness” and Reid's “self-evident truths” are woven directly into the Declaration's language." },
    { from: "node-scottish", to: "node-wilson", reason: "Scottish-trained James Wilson grounded his theory of popular sovereignty and natural law in Thomas Reid's philosophy." },

    { from: "node-montesquieu", to: "node-madison", reason: "Tripartite separation of powers formed the structural backbone of Madison's Checks and Balances in Federalist No. 47." },
    { from: "node-montesquieu", to: "node-hamilton", reason: "Hamilton expanded Montesquieu's case for independent executive and judicial branches in the Federalist Papers." },
    { from: "node-montesquieu", to: "node-adams", reason: "Adams implemented Montesquieu's tripartite balance in the 1780 Massachusetts Constitution." },
    { from: "node-montesquieu", to: "node-antifed", reason: "Anti-Federalists repeatedly cited Montesquieu's “small-republic” thesis to argue a continental republic would collapse into despotism." },

    { from: "node-vattel", to: "node-franklin", reason: "Franklin sent Vattel's Law of Nations to Congress in 1775, reporting it was continually in the members' hands." },
    { from: "node-vattel", to: "node-madison", reason: "Madison and Philadelphia delegates relied on Vattel and Pufendorf in debates over sovereignty, treaties, and citizenship." },
    { from: "node-vattel", to: "node-hamilton", reason: "Hamilton regularly drew on Vattel's framework when interpreting federal foreign-affairs and treaty powers." },

    { from: "node-rousseau", to: "node-jefferson", type: "debated", reason: "Jefferson encountered Rousseau-influenced circles in Paris, though direct Rousseauian impact on American constitutionalism remains small and disputed." },

    // Level 4 → Level 4 / Level 5
    { from: "node-paine", to: "node-jefferson", reason: "Common Sense galvanized colonial public opinion for full separation from Britain and the Declaration of Independence." },
    { from: "node-paine", to: "node-adams", reason: "Counter-influence: Paine's push for unicameralism directly provoked Adams to write Thoughts on Government in defense of bicameralism." },
    { from: "node-witherspoon", to: "node-madison", reason: "Witherspoon mentored Madison directly at Princeton, instilling his realistic view of checking human fallibility." },
    { from: "node-articles", to: "node-madison", reason: "The practical breakdown of the Articles directly prompted Madison's April 1787 treatise Vices of the Political System." },
    { from: "node-madison", to: "node-compromise", reason: "Madison's Virginia Plan opened the negotiations whose deadlock with the New Jersey Plan led to the Great Compromise." },
    { from: "node-franklin", to: "node-compromise", reason: "Franklin helped mediate the special committee that broke the stalemate and produced the Great Compromise." },

    { from: "node-jefferson", to: "node-constitution", reason: "His Virginia Statute for Religious Freedom informed the First Amendment, and his letters from Paris pressed Madison to add a Bill of Rights." },
    { from: "node-mason", to: "node-constitution", reason: "Mason's Virginia Declaration of Rights served as the primary textual blueprint for the 1791 Bill of Rights." },
    { from: "node-madison", to: "node-constitution", reason: "His Virginia Plan framed Convention debates, and he steered the Bill of Rights through the First Congress in 1789." },
    { from: "node-hamilton", to: "node-constitution", reason: "His Federalist essays became the canonical exposition of executive energy and judicial review and helped secure ratification." },
    { from: "node-adams", to: "node-constitution", reason: "The bicameralism and three-branch separation of his 1780 Massachusetts Constitution served as a practical model for 1787." },
    { from: "node-witherspoon", to: "node-constitution", reason: "Through Madison and other Princeton alumni, his institutional realism about checking human ambition entered the final charter." },
    { from: "node-antifed", to: "node-constitution", reason: "Anti-Federalist resistance made enactment of the Bill of Rights (especially Amendments IX and X) the political condition of ratification." },
    { from: "node-franklin", to: "node-constitution", reason: "Franklin's closing “Rising Sun” appeal helped forge consensus for delegates to sign the finished document." },
    { from: "node-articles", to: "node-constitution", reason: "The 1787 Constitution formally replaced the Articles to resolve their fiscal, commercial, and executive paralysis." },
    { from: "node-compromise", to: "node-constitution", reason: "Congress's bicameral architecture and federal balance are direct products of the July 1787 Connecticut Compromise." },
    { from: "node-wilson", to: "node-constitution", reason: "Wilson's popular-sovereignty theory, Committee of Detail drafting, and independent-executive concepts directly shaped the text." },
    { from: "node-morris", to: "node-constitution", reason: "Gouverneur Morris served as final stylist on the Committee of Style and authored the preamble's “We the People of the United States.”" }
  ],

  constitution: {
    id: "node-constitution",
    title: "U.S. Constitution + Bill of Rights",
    subtitle: "Philadelphia 1787 | Ratified 1788 | Bill of Rights 1791",
    sections: [
      {
        title: "🏛️ Structure of Government",
        items: [
          {
            id: "p-separation",
            label: "Separation of Powers → Montesquieu / State Constitutions",
            nodes: ["node-english-bill", "node-montesquieu", "node-colonial-charters", "node-adams", "node-madison", "node-hamilton", "node-constitution"]
          },
          {
            id: "p-checks",
            label: "Checks & Balances → Madison / Hume / Witherspoon",
            nodes: ["node-hume", "node-scottish", "node-witherspoon", "node-montesquieu", "node-madison", "node-constitution"]
          },
          {
            id: "p-federalism",
            label: "Federalism → Great Compromise + Colonial Charters (vs. Articles)",
            nodes: ["node-colonial-charters", "node-vattel", "node-articles", "node-franklin", "node-madison", "node-compromise", "node-constitution"]
          },
          {
            id: "p-bicameralism",
            label: "Bicameralism → Polybius / Adams / Great Compromise",
            nodes: ["node-rome", "node-paine", "node-adams", "node-madison", "node-compromise", "node-constitution"]
          }
        ]
      },
      {
        title: "⚖️ Rule of Law",
        items: [
          {
            id: "p-due-process",
            label: "Due Process → Magna Carta (Clause 39) / Common Law",
            nodes: ["node-magna", "node-commonlaw", "node-colonial-charters", "node-madison", "node-constitution"]
          },
          {
            id: "p-judicial-review",
            label: "Judicial Review → Coke / Otis → Hamilton (established 1803)",
            nodes: ["node-rome", "node-petition", "node-commonlaw", "node-hamilton", "node-constitution"]
          },
          {
            id: "p-common-law",
            label: "Common Law Tradition → Blackstone / Coke",
            nodes: ["node-magna", "node-petition", "node-commonlaw", "node-madison", "node-hamilton", "node-constitution"]
          },
          {
            id: "p-natural-rights",
            label: "Natural Rights → Stoics / Grotius / Locke / Sidney",
            nodes: ["node-stoics", "node-grotius", "node-locke", "node-sidney", "node-jefferson", "node-mason", "node-constitution"]
          }
        ]
      },
      {
        title: "🗽 Bill of Rights (First 10 Amendments)",
        items: [
          {
            id: "p-amend1",
            label: "Amendment I (Speech/Religion) → Jefferson / Locke / Baptist dissenters",
            nodes: ["node-williams", "node-locke", "node-jefferson", "node-madison", "node-constitution"]
          },
          {
            id: "p-amend2-8",
            label: "Amendments II & VIII → English Bill of Rights (1689) / Mason",
            nodes: ["node-english-bill", "node-mason", "node-constitution"]
          },
          {
            id: "p-amend3",
            label: "Amendment III → Colonial grievance (no English equivalent)",
            nodes: ["node-colonial-charters", "node-whig", "node-mason", "node-antifed", "node-constitution"]
          },
          {
            id: "p-amend4-7",
            label: "Amendments IV–VII (Privacy, Trial & Juries) → Common Law / Blackstone",
            nodes: ["node-magna", "node-petition", "node-commonlaw", "node-mason", "node-constitution"]
          },
          {
            id: "p-amend9-10",
            label: "Amendments IX & X (Retained Rights) → Anti-Federalist innovation",
            nodes: ["node-whig", "node-montesquieu", "node-mason", "node-antifed", "node-madison", "node-constitution"]
          }
        ]
      },
      {
        title: "🌐 Philosophical Foundations",
        items: [
          {
            id: "p-popular-sovereignty",
            label: "Popular Sovereignty → Wilson / Morris / Locke / Paine",
            nodes: ["node-locke", "node-scottish", "node-paine", "node-wilson", "node-morris", "node-constitution"]
          },
          {
            id: "p-social-contract",
            label: "Social Contract → Colonial Compacts / Locke",
            nodes: ["node-calvin", "node-colonial-charters", "node-locke", "node-jefferson", "node-constitution"]
          },
          {
            id: "p-covenant",
            label: "Covenant Theology → Bible / Calvin / Witherspoon",
            nodes: ["node-bible", "node-calvin", "node-colonial-charters", "node-witherspoon", "node-constitution"]
          },
          {
            id: "p-mixed-republic",
            label: "Mixed Republic → Aristotle / Polybius / Adams",
            nodes: ["node-athens", "node-rome", "node-montesquieu", "node-adams", "node-madison", "node-constitution"]
          }
        ]
      }
    ],
    majorNoteTitle: "Essential Historical Context — Political Compromises & Slavery",
    majorNote: "The final charter was not purely a philosophical synthesis; critical provisions resulted from hard political bargaining between Northern and Southern states over slavery, wholly outside the liberty traditions above: the <strong>Three-Fifths Clause</strong> counting enslaved persons for House apportionment (Art. I, Sec. 2), protection of the international slave trade until 1808 (Art. I, Sec. 9), and the Fugitive Slave Clause (Art. IV, Sec. 2). Additionally, <em>Judicial Review</em> was not explicitly written into the 1787 text and was formally established in <em>Marbury v. Madison</em> (1803). Omitting these realities yields an incomplete, overly idealized account of the Constitution's drafting."
  },

  sources: [
    { text: "Bernard Bailyn, <em>The Ideological Origins of the American Revolution</em> (1967)" },
    { text: "Gordon S. Wood, <em>The Creation of the American Republic, 1776–1787</em> (1969)" },
    { text: "Donald S. Lutz, “The Relative Influence of European Writers on Late Eighteenth-Century American Political Thought,” <em>American Political Science Review</em> (1984); and <em>The Origins of American Constitutionalism</em> (1988)" },
    { text: "Jack N. Rakove, <em>Original Meanings: Politics and Ideas in the Making of the Constitution</em> (1996)" },
    { text: "Max Farrand (ed.), <em>The Records of the Federal Convention of 1787</em>", url: "https://memory.loc.gov/ammem/amlaw/lwfr.html", linkLabel: "Library of Congress" },
    { text: "Peter Laslett (ed.), <em>John Locke: Two Treatises of Government</em> (1960) — dating composition prior to 1689" },
    { text: "Philip Hamburger, <em>Separation of Church and State</em> (2002) and Edwin S. Gaustad, <em>Liberty of Conscience: Roger Williams in America</em> (1991)" },
    { text: "Pauline Maier, <em>American Scripture: Making the Declaration of Independence</em> (1997) and Garry Wills, <em>Inventing America</em> (1978)" },
    { text: "Eric Foner, <em>The Second Founding: How the Civil War and Reconstruction Remade the Constitution</em> (2019) and Akhil Reed Amar, <em>America's Constitution: A Biography</em> (2005)" },
    { text: "David S. Schwartz &amp; John Mikhail, “The Other Madison Problem,” 89 <em>Fordham Law Review</em> 2033 (2021)" },
    { text: "Elisabeth Tooker vs. Donald Grinde &amp; Bruce Johansen — on the Iroquois influence debate (1980s–2000s)" },
    { text: "Founders Online (National Archives) — searchable papers of Madison, Jefferson, Washington, Adams, Hamilton, and Franklin", url: "https://founders.archives.gov/", linkLabel: "Founders Online" },
    { text: "National Constitution Center — Interactive Constitution &amp; scholarly essays on the Founders and Amendments", url: "https://constitutioncenter.org/the-constitution", linkLabel: "Constitution Center" },
    { text: "Constitution Annotated (Library of Congress) — official clause-by-clause Supreme Court doctrine and analysis", url: "https://constitution.congress.gov/", linkLabel: "Constitution Annotated" },
    { text: "Oyez Project (Cornell LII &amp; Chicago-Kent) — Supreme Court case archive, opinions, and oral arguments", url: "https://www.oyez.org/", linkLabel: "Oyez Archive" },
    { text: "The Avalon Project (Yale Law School) — primary texts of Magna Carta, colonial charters, and The Federalist Papers", url: "https://avalon.law.yale.edu/", linkLabel: "Avalon Project" }
  ]
};
