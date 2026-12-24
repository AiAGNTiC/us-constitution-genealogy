// ── English Tier 6 Legacy Events (50 Landmark Events, 1791–2024) — v6 ──
window.GENEALOGY_LOCALES = window.GENEALOGY_LOCALES || {};
window.GENEALOGY_LOCALES.en = window.GENEALOGY_LOCALES.en || {};
window.GENEALOGY_LOCALES.en.eventEras = [
  {
    "id": "featured",
    "label": "10 Key Landmarks"
  },
  {
    "id": "era1",
    "label": "Early Republic (1791–1860)"
  },
  {
    "id": "era2",
    "label": "Reconstruction & Industry (1861–1930)"
  },
  {
    "id": "era3",
    "label": "Crises & Civil Rights (1931–1975)"
  },
  {
    "id": "era4",
    "label": "Modern Era (1976–2024)"
  },
  {
    "id": "all",
    "label": "All 50 Events"
  }
];
window.GENEALOGY_LOCALES.en.events = [
  {
    "id": "evt-whiskey",
    "level": 6,
    "era": "era1",
    "featured": false,
    "year": "1794",
    "title": "The Whiskey Rebellion",
    "subtitle": "First Test of Federal Executive Enforcement (1794)",
    "summary": "George Washington federalized state militias to end a Pennsylvania tax revolt, proving the new federal government could enforce its laws.",
    "body": "Western Pennsylvania farmers violently resisted Alexander Hamilton's federal whiskey excise tax. Invoking Article II executive authority and the Militia Acts, President Washington deployed federalized militias to restore order—demonstrating that unlike the paralyzed Confederation during Shays' Rebellion, the 1787 government could enforce congressional tax statutes.",
    "principles": [
      "p-federalism",
      "p-checks"
    ],
    "roots": [
      "node-articles",
      "node-hobbes",
      "node-hamilton",
      "node-madison"
    ],
    "edgeReason": "Tested Congress's Article I taxing power and Article II executive enforcement against armed domestic resistance."
  },
  {
    "id": "evt-alien-sedition",
    "level": 6,
    "era": "era1",
    "featured": false,
    "year": "1798",
    "title": "Alien & Sedition Acts",
    "subtitle": "First Major Free-Speech & Federalism Crisis (1798)",
    "summary": "Criminalizing criticism of the federal government sparked the first major First Amendment crisis and prompted the Virginia and Kentucky Resolutions.",
    "body": "Amid tensions with France, a Federalist Congress criminalized “false, scandalous, and malicious” criticism of federal officials, jailing opposition editors. Madison and Jefferson responded with the Virginia and Kentucky Resolutions, condemning the acts as unconstitutional violations of the First Amendment and reserved state powers.",
    "principles": [
      "p-amend1",
      "p-federalism",
      "p-amend9-10"
    ],
    "roots": [
      "node-whig",
      "node-locke",
      "node-jefferson",
      "node-madison",
      "node-antifed"
    ],
    "edgeReason": "Triggered the earliest major clash over First Amendment press freedom and the scope of federal authority."
  },
  {
    "id": "evt-election-1800",
    "level": 6,
    "era": "era1",
    "featured": false,
    "year": "1800 – 1804",
    "title": "Peaceful Transfer of Power & 12th Amendment",
    "subtitle": "Election of 1800 | Electoral College Reform (1804)",
    "summary": "The first peaceful partisan handover of executive power; an Electoral College tie led to the 12th Amendment separating presidential and vice-presidential ballots.",
    "body": "When Thomas Jefferson and Aaron Burr tied in the 1800 Electoral College, the House broke the deadlock after 36 ballots. John Adams's peaceful surrender of office set a vital democratic precedent, and the 12th Amendment (1804) redesigned Electoral College balloting to accommodate partisan tickets.",
    "principles": [
      "p-popular-sovereignty",
      "p-checks",
      "p-federalism"
    ],
    "roots": [
      "node-wilson",
      "node-madison",
      "node-hamilton",
      "node-adams"
    ],
    "edgeReason": "Stress-tested the 1787 Electoral College design and prompted constitutional refinement via Article V."
  },
  {
    "id": "evt-marbury",
    "level": 6,
    "era": "era1",
    "featured": true,
    "year": "1803",
    "title": "Marbury v. Madison",
    "subtitle": "Establishing Judicial Review (1803)",
    "summary": "Chief Justice John Marshall struck down a section of an act of Congress for the first time, institutionalizing Judicial Review.",
    "body": "In this landmark 1803 ruling, Chief Justice John Marshall declared that “it is emphatically the province and duty of the judicial department to say what the law is,” invalidating part of the Judiciary Act of 1789. The decision turned Edward Coke's 1610 dictum and Hamilton's <em>Federalist No. 78</em>—unwritten in 1787—into a permanent pillar of constitutional checks.",
    "principles": [
      "p-judicial-review",
      "p-checks",
      "p-separation"
    ],
    "roots": [
      "node-rome",
      "node-petition",
      "node-commonlaw",
      "node-montesquieu",
      "node-hamilton"
    ],
    "edgeReason": "Institutionalized Hamilton's Federalist No. 78 and Coke's jurisprudence as binding Supreme Court authority over congressional statutes.",
    "noteTitle": "Key Historiographical Note",
    "note": "Judicial review was never explicitly spelled out in the 1787 text; <em>Marbury</em> fused Article III with Coke's common-law precedent and Hamilton's theory."
  },
  {
    "id": "evt-louisiana",
    "level": 6,
    "era": "era1",
    "featured": false,
    "year": "1803",
    "title": "The Louisiana Purchase",
    "subtitle": "Strict vs. Broad Constitutional Construction (1803)",
    "summary": "Despite favoring strict construction, Jefferson used the Article II treaty power to double U.S. territory without a constitutional amendment.",
    "body": "The 1787 text contained no explicit clause authorizing the acquisition of foreign territory. Setting aside his own doubts about needing an amendment, President Jefferson relied on the Article II Treaty Clause and Senate ratification to purchase Louisiana from France—creating a lasting precedent for broad executive and national powers.",
    "principles": [
      "p-separation",
      "p-federalism",
      "p-checks"
    ],
    "roots": [
      "node-vattel",
      "node-jefferson",
      "node-madison",
      "node-hamilton"
    ],
    "edgeReason": "Tested the boundary between strict textualism and implied executive powers under Article II's Treaty Clause."
  },
  {
    "id": "evt-slave-trade-1808",
    "level": 6,
    "era": "era1",
    "featured": false,
    "year": "1808",
    "title": "Abolition of the International Slave Trade",
    "subtitle": "Expiration of the 20-Year Clause — Art. I, Sec. 9 (1808)",
    "summary": "On the very first day permitted by the Constitution, Congress banned slave importation, though domestic slavery persisted for decades.",
    "body": "A Philadelphia Convention bargain (Article I, Section 9) barred Congress from prohibiting the “importation” of enslaved persons before 1808. Taking effect on January 1, 1808, federal legislation signed by Jefferson outlawed the international slave trade—yet left domestic slavery untouched until the Civil War.",
    "principles": [
      "p-natural-rights",
      "p-federalism"
    ],
    "roots": [
      "node-mason",
      "node-jefferson",
      "node-franklin",
      "node-compromise"
    ],
    "edgeReason": "Directly enacted the sunset deadline embedded in the 1787 Convention's slave-trade compromise."
  },
  {
    "id": "evt-mcculloch",
    "level": 6,
    "era": "era1",
    "featured": false,
    "year": "1819",
    "title": "McCulloch v. Maryland",
    "subtitle": "Implied Powers & Federal Supremacy (1819)",
    "summary": "Upheld Congress's authority to charter a national bank under the Necessary and Proper Clause and barred states from taxing federal institutions.",
    "body": "Echoing Alexander Hamilton and James Wilson, Chief Justice Marshall ruled that the Constitution emanates from the people—not the states—granting Congress implied powers and barring Maryland from taxing the Bank of the United States (“the power to tax involves the power to destroy”).",
    "principles": [
      "p-federalism",
      "p-judicial-review",
      "p-popular-sovereignty"
    ],
    "roots": [
      "node-hamilton",
      "node-wilson",
      "node-morris",
      "node-articles"
    ],
    "edgeReason": "Anchored broad implied congressional powers (Necessary and Proper Clause) and federal supremacy (Article VI)."
  },
  {
    "id": "evt-gibbons",
    "level": 6,
    "era": "era1",
    "featured": false,
    "year": "1824",
    "title": "Gibbons v. Ogden",
    "subtitle": "Broad Scope of the Commerce Clause (1824)",
    "summary": "Struck down a New York steamboat monopoly, establishing broad federal authority over interstate commerce and a unified national market.",
    "body": "Drafted to cure the trade wars of the Confederation era, Article I's Commerce Clause received its foundational definition here: Chief Justice Marshall held that federal commerce authority encompasses interstate navigation and overrides conflicting state monopolies—laying groundwork later used for New Deal and Civil Rights statutes.",
    "principles": [
      "p-federalism"
    ],
    "roots": [
      "node-articles",
      "node-madison",
      "node-hamilton"
    ],
    "edgeReason": "Defined the Commerce Clause broadly to prevent state economic protectionism and forge a national market."
  },
  {
    "id": "evt-nullification",
    "level": 6,
    "era": "era1",
    "featured": false,
    "year": "1832 – 1833",
    "title": "The Nullification Crisis",
    "subtitle": "South Carolina vs. Federal Supremacy (1832–33)",
    "summary": "South Carolina claimed the right to nullify federal tariffs; President Jackson rejected the doctrine as disunion, foreshadowing secession.",
    "body": "Advancing a “compact of states” theory, John C. Calhoun argued individual states could nullify federal laws they deemed unconstitutional. President Andrew Jackson—and an aging James Madison—repudiated nullification as fatal to the Union. A tariff compromise defused the standoff, but the theory resurfaced in 1861.",
    "principles": [
      "p-federalism",
      "p-popular-sovereignty"
    ],
    "roots": [
      "node-articles",
      "node-wilson",
      "node-madison",
      "node-antifed"
    ],
    "edgeReason": "Staged a direct collision between competing interpretations of 1787: state compact theory vs. indivisible national union."
  },
  {
    "id": "evt-worcester",
    "level": 6,
    "era": "era1",
    "featured": false,
    "year": "1832",
    "title": "Worcester v. Georgia & Indian Removal",
    "subtitle": "Limits of Judicial Enforcement (1832)",
    "summary": "The Supreme Court recognized Cherokee sovereignty against Georgia law, yet executive unwillingness to protect tribes led to the Trail of Tears.",
    "body": "Chief Justice Marshall ruled that the Cherokee Nation was a distinct political community beyond Georgia's legal reach. Georgia's defiance and President Jackson's push for removal painfully illustrated Hamilton's <em>Federalist No. 78</em> warning that the judiciary holds neither “the sword nor the purse.”",
    "principles": [
      "p-checks",
      "p-separation",
      "p-judicial-review"
    ],
    "roots": [
      "node-vattel",
      "node-hamilton",
      "node-montesquieu"
    ],
    "edgeReason": "Exposed the practical limits of judicial authority when the executive and states resist enforcement."
  },
  {
    "id": "evt-dred-scott",
    "level": 6,
    "era": "era1",
    "featured": false,
    "year": "1857",
    "title": "Dred Scott v. Sandford",
    "subtitle": "Citizenship Crisis & Collapse of Compromise (1857)",
    "summary": "Denied U.S. citizenship to Black Americans and invalidated federal bans on slavery in territories—accelerating the road to civil war.",
    "body": "In one of the most infamous rulings in U.S. history, Chief Justice Roger Taney held that Black Americans could not be federal citizens and struck down the Missouri Compromise as a Fifth Amendment property violation. The decision proved the 1787 slavery compromises could no longer hold the Union together.",
    "principles": [
      "p-due-process",
      "p-natural-rights",
      "p-judicial-review"
    ],
    "roots": [
      "node-locke",
      "node-jefferson",
      "node-compromise",
      "node-madison"
    ],
    "edgeReason": "Weaponized Fifth Amendment due process to entrench slavery—later explicitly overturned by the 14th Amendment."
  },
  {
    "id": "evt-civil-war",
    "level": 6,
    "era": "era2",
    "featured": true,
    "year": "1861 – 1865",
    "title": "The American Civil War",
    "subtitle": "Ultimate Test of Federalism & “We the People” (1861–65)",
    "summary": "The 1787 slavery compromises ruptured into war over secession; Union victory permanently settled that the federal Union is indivisible.",
    "body": "Southern secession forced an answer to 1787's unresolved question: was the United States a permanent union of one people or a dissolvable league of sovereign states? Abraham Lincoln tethered the Constitution back to the Declaration's equality ideal in the Gettysburg Address, while wartime suspension of habeas corpus tested Article I's emergency limits.",
    "principles": [
      "p-federalism",
      "p-popular-sovereignty",
      "p-natural-rights"
    ],
    "roots": [
      "node-articles",
      "node-wilson",
      "node-morris",
      "node-jefferson",
      "node-compromise"
    ],
    "edgeReason": "Resolved the existential crisis born of 1787's slavery compromises and competing visions of federal union."
  },
  {
    "id": "evt-reconstruction",
    "level": 6,
    "era": "era2",
    "featured": true,
    "year": "1865 – 1870",
    "title": "Abolition & the “Second Founding”",
    "subtitle": "13th, 14th & 15th Amendments (1865–1870)",
    "summary": "Abolished slavery nationwide (13th), guaranteed birthright citizenship, due process, and equal protection against states (14th), and barred racial voting bans (15th).",
    "body": "Historians such as Eric Foner call the Reconstruction Amendments America's “Second Founding”: the 13th abolished slavery and nullified 1787's Three-Fifths Clause; the 14th overturned <em>Dred Scott</em> and bound state governments to Due Process and Equal Protection; and the 15th prohibited racial disenfranchisement.",
    "principles": [
      "p-due-process",
      "p-natural-rights",
      "p-popular-sovereignty",
      "p-federalism"
    ],
    "roots": [
      "node-stoics",
      "node-magna",
      "node-locke",
      "node-jefferson",
      "node-mason"
    ],
    "edgeReason": "Dismantled 1787's slavery compromises and universalized Magna Carta's due process and natural-rights equality across all states.",
    "noteTitle": "Structural Transformation",
    "note": "Before the 14th Amendment, the 1791 Bill of Rights restricted only the federal government; Section 1 opened the door to protecting fundamental liberties against state governments too."
  },
  {
    "id": "evt-johnson-impeachment",
    "level": 6,
    "era": "era2",
    "featured": false,
    "year": "1868",
    "title": "First Presidential Impeachment (Andrew Johnson)",
    "subtitle": "First Practical Test of Impeachment (1868)",
    "summary": "Clashing with Congress over Reconstruction, Johnson was impeached by the House and acquitted in the Senate by a single vote.",
    "body": "After President Andrew Johnson dismissed Secretary of War Edwin Stanton in defiance of the Tenure of Office Act, the House voted to impeach him. Falling one vote short of the Senate's two-thirds threshold for removal established a durable norm against using impeachment purely for partisan policy disputes.",
    "principles": [
      "p-checks",
      "p-separation",
      "p-bicameralism"
    ],
    "roots": [
      "node-montesquieu",
      "node-madison",
      "node-hamilton",
      "node-morris"
    ],
    "edgeReason": "First real-world test of the House impeachment and Senate trial checks designed in Articles I and II."
  },
  {
    "id": "evt-plessy",
    "level": 6,
    "era": "era2",
    "featured": false,
    "year": "1896",
    "title": "Plessy v. Ferguson",
    "subtitle": "The “Separate but Equal” Doctrine (1896)",
    "summary": "Upheld state-mandated racial segregation (Jim Crow), hollowing out the 14th Amendment's Equal Protection promise for 58 years.",
    "body": "In a 7–1 decision, the Court ruled that segregated railcars did not violate the 14th Amendment's Equal Protection Clause. Justice John Marshall Harlan's lone dissent—“Our Constitution is color-blind”—became the intellectual anchor for the legal campaign culminating in <em>Brown v. Board</em> (1954).",
    "principles": [
      "p-due-process",
      "p-natural-rights",
      "p-judicial-review"
    ],
    "roots": [
      "node-stoics",
      "node-locke",
      "node-jefferson",
      "node-hamilton"
    ],
    "edgeReason": "Narrowed the 14th Amendment's Equal Protection Clause until overturned nearly six decades later."
  },
  {
    "id": "evt-lochner",
    "level": 6,
    "era": "era2",
    "featured": false,
    "year": "1905",
    "title": "Lochner v. New York",
    "subtitle": "Freedom of Contract & Economic Regulation (1905)",
    "summary": "Struck down a New York maximum-hours law for bakers by reading “liberty of contract” into the 14th Amendment's Due Process Clause.",
    "body": "This decision inaugurated the “Lochner Era” (1905–1937), during which the Court invalidated dozens of labor and wage regulations. Justice Oliver Wendell Holmes Jr.'s famed dissent—that “a constitution is not intended to embody a particular economic theory”—ultimately prevailed in 1937.",
    "principles": [
      "p-due-process",
      "p-judicial-review",
      "p-federalism"
    ],
    "roots": [
      "node-locke",
      "node-magna",
      "node-commonlaw",
      "node-hamilton"
    ],
    "edgeReason": "Applied substantive due process to shield laissez-faire contracts until abandoned during the New Deal era."
  },
  {
    "id": "evt-amend16-17",
    "level": 6,
    "era": "era2",
    "featured": false,
    "year": "1913",
    "title": "16th & 17th Amendments",
    "subtitle": "Federal Income Tax & Direct Election of Senators (1913)",
    "summary": "The 16th empowered Congress to levy a national income tax; the 17th shifted Senate selection from state legislatures to direct popular vote.",
    "body": "The 16th Amendment unlocked the fiscal capacity of the modern federal state by authorizing a national income tax without state-population apportionment. The 17th transformed Madison's indirect Senate design (<em>Federalist No. 63</em>), making senators directly accountable to statewide voters.",
    "principles": [
      "p-bicameralism",
      "p-federalism",
      "p-popular-sovereignty"
    ],
    "roots": [
      "node-rome",
      "node-madison",
      "node-compromise",
      "node-wilson"
    ],
    "edgeReason": "Reshaped federal fiscal power and replaced the 1787 indirect Senate model with direct popular election."
  },
  {
    "id": "evt-prohibition",
    "level": 6,
    "era": "era2",
    "featured": false,
    "year": "1919 – 1933",
    "title": "Prohibition & Repeal (18th & 21st Amendments)",
    "subtitle": "The Only Repealed Constitutional Amendment (1919–1933)",
    "summary": "The 18th Amendment banned alcohol nationwide; fourteen years later, the 21st repealed it via state ratifying conventions—the only amendment ever repealed.",
    "body": "National Prohibition demonstrated the hazards of writing contested social policy into the Constitution and enforcing it federally. Ratification of the 21st Amendment in 1933—the sole use of Article V's state-convention method—proved the charter's built-in capacity for self-correction.",
    "principles": [
      "p-federalism",
      "p-popular-sovereignty"
    ],
    "roots": [
      "node-madison",
      "node-colonial-charters",
      "node-antifed"
    ],
    "edgeReason": "Showcased Article V's self-correcting amendment mechanism as the sole instance of repealing an amendment."
  },
  {
    "id": "evt-schenck",
    "level": 6,
    "era": "era2",
    "featured": false,
    "year": "1919",
    "title": "Schenck v. United States",
    "subtitle": "The “Clear and Present Danger” Test (1919)",
    "summary": "Upheld wartime convictions for anti-draft leaflets during WWI, launching modern Supreme Court First Amendment doctrine.",
    "body": "Writing for a unanimous Court, Justice Holmes introduced the “clear and present danger” standard and the famous “shouting fire in a crowded theater” analogy. Months later in <em>Abrams</em>, Holmes pivoted into a fierce defender of the First Amendment's “free trade in ideas.”",
    "principles": [
      "p-amend1",
      "p-judicial-review"
    ],
    "roots": [
      "node-whig",
      "node-locke",
      "node-jefferson",
      "node-madison"
    ],
    "edgeReason": "Launched modern First Amendment jurisprudence defining the boundaries of political speech during wartime."
  },
  {
    "id": "evt-amend19",
    "level": 6,
    "era": "era2",
    "featured": true,
    "year": "1920",
    "title": "Women's Suffrage — 19th Amendment",
    "subtitle": "Expanding “We the People” to Half the Nation (1920)",
    "summary": "After seven decades of civic organizing since Seneca Falls (1848), prohibited denying the right to vote on the basis of sex nationwide.",
    "body": "Directly echoing Jefferson's Declaration of Independence, the 1848 Seneca Falls Declaration proclaimed that “all men and women are created equal.” Ratification of the 19th Amendment in August 1920 achieved the largest single expansion of voting rights in U.S. history, fulfilling Popular Sovereignty more completely.",
    "principles": [
      "p-popular-sovereignty",
      "p-natural-rights"
    ],
    "roots": [
      "node-locke",
      "node-paine",
      "node-wilson",
      "node-morris",
      "node-jefferson"
    ],
    "edgeReason": "Extended the 1787 premise of Popular Sovereignty and “We the People” to women nationwide."
  },
  {
    "id": "evt-gitlow",
    "level": 6,
    "era": "era2",
    "featured": false,
    "year": "1925",
    "title": "Gitlow v. New York & Incorporation",
    "subtitle": "Applying the Bill of Rights to the States (1925)",
    "summary": "Recognized for the first time that First Amendment speech and press liberties bind state governments via the 14th Amendment's Due Process Clause.",
    "body": "Under <em>Barron v. Baltimore</em> (1833), the 1791 Bill of Rights originally restricted only federal power. <em>Gitlow</em> initiated “Selective Incorporation,” through which the Supreme Court gradually made almost all Bill of Rights protections enforceable against state and local governments.",
    "principles": [
      "p-amend1",
      "p-due-process",
      "p-federalism"
    ],
    "roots": [
      "node-magna",
      "node-mason",
      "node-jefferson",
      "node-madison"
    ],
    "edgeReason": "Bridged the 1791 Bill of Rights and the 14th Amendment to make individual liberties enforceable against states."
  },
  {
    "id": "evt-new-deal",
    "level": 6,
    "era": "era3",
    "featured": true,
    "year": "1930s",
    "title": "The New Deal & the Modern Federal State",
    "subtitle": "Redefining Federalism & the Commerce Clause (1933–42)",
    "summary": "In response to the Great Depression, constitutional doctrine expanded federal commerce and taxing powers, reshaping the balance between nation and states.",
    "body": "After striking down early Roosevelt recovery programs in 1935–36, the Supreme Court pivoted in 1937 (<em>West Coast Hotel</em>, <em>NLRB v. Jones & Laughlin</em>, and later <em>Wickard v. Filburn</em>), endorsing broad federal regulatory authority that underpins Social Security, labor protections, and the modern administrative state.",
    "principles": [
      "p-federalism",
      "p-separation",
      "p-checks"
    ],
    "roots": [
      "node-articles",
      "node-hamilton",
      "node-madison",
      "node-compromise"
    ],
    "edgeReason": "Transformed interpretation of Article I's Commerce Clause and the federal-state balance of economic authority."
  },
  {
    "id": "evt-court-packing",
    "level": 6,
    "era": "era3",
    "featured": false,
    "year": "1937",
    "title": "Defeat of the Court-Packing Plan",
    "subtitle": "Defending Judicial Independence (1937)",
    "summary": "Congress rejected President Roosevelt's bid to add up to six justices to the Supreme Court, cementing norms protecting judicial independence.",
    "body": "Because Article III leaves the Supreme Court's size to statute, Roosevelt proposed expanding the bench to overcome opposition to New Deal laws. Bipartisan Senate resistance—even from his own party—defeated the bill and forged a powerful constitutional norm against politicizing the Court's composition.",
    "principles": [
      "p-checks",
      "p-separation",
      "p-judicial-review"
    ],
    "roots": [
      "node-montesquieu",
      "node-hamilton",
      "node-adams",
      "node-madison"
    ],
    "edgeReason": "Preserved separation of powers and judicial independence against executive pressure."
  },
  {
    "id": "evt-korematsu",
    "level": 6,
    "era": "era3",
    "featured": false,
    "year": "1944",
    "title": "Korematsu v. United States",
    "subtitle": "Wartime Internment & Due Process Failure (1944)",
    "summary": "Upheld the wartime internment of Japanese Americans without trial; a notorious failure of civil liberties formally repudiated in 2018.",
    "body": "During World War II, over 120,000 Japanese Americans—mostly U.S. citizens—were forcibly interned without individual hearings. The Court deferred to military claims, prompting Justice Jackson's warning that the precedent lay about “like a loaded weapon.” Congress apologized in 1988 and the Court repudiated <em>Korematsu</em> in 2018.",
    "principles": [
      "p-due-process",
      "p-amend4-7",
      "p-natural-rights"
    ],
    "roots": [
      "node-magna",
      "node-commonlaw",
      "node-locke",
      "node-mason"
    ],
    "edgeReason": "A stark wartime breakdown of Fifth Amendment due process and equal liberty."
  },
  {
    "id": "evt-amend22",
    "level": 6,
    "era": "era3",
    "featured": true,
    "year": "1951",
    "title": "Presidential Term Limits — 22nd Amendment",
    "subtitle": "Codifying Washington's Two-Term Precedent (1951)",
    "summary": "Following Franklin Roosevelt's four presidential terms, the 22nd Amendment capped presidents at two elected terms to check executive entrenchment.",
    "body": "The 1787 Constitution placed no term limit on the presidency, relying instead on George Washington's voluntary two-term retirement—echoing Roman republican norms and Whig distrust of permanent officeholders. After FDR won four terms amid Depression and war, the 22nd Amendment wrote the two-term limit into constitutional law.",
    "principles": [
      "p-checks",
      "p-separation",
      "p-mixed-republic"
    ],
    "roots": [
      "node-rome",
      "node-whig",
      "node-montesquieu",
      "node-madison",
      "node-jefferson"
    ],
    "edgeReason": "Formalized term limits as an institutional check against concentrated executive power."
  },
  {
    "id": "evt-youngstown",
    "level": 6,
    "era": "era3",
    "featured": false,
    "year": "1952",
    "title": "Youngstown Sheet & Tube Co. v. Sawyer",
    "subtitle": "Limits of Executive Power in Wartime (1952)",
    "summary": "Invalidated President Truman's seizure of steel mills during the Korean War, establishing Justice Jackson's classic three-zone framework for executive power.",
    "body": "To avert a wartime steel strike, President Truman ordered federal seizure of the nation's steel mills without congressional authorization. The Supreme Court struck down the order, holding that the president executes law rather than makes it—and Justice Jackson's three-tier concurrence remains the gold standard for separation-of-powers analysis.",
    "principles": [
      "p-separation",
      "p-checks"
    ],
    "roots": [
      "node-montesquieu",
      "node-petition",
      "node-madison",
      "node-hamilton"
    ],
    "edgeReason": "Reaffirmed that presidential Commander-in-Chief authority cannot override Congress's lawmaking domain."
  },
  {
    "id": "evt-brown-civil-rights",
    "level": 6,
    "era": "era3",
    "featured": true,
    "year": "1954 – 1965",
    "title": "Brown v. Board & the Civil Rights Era",
    "subtitle": "Desegregation (1954) | Civil & Voting Rights Acts (1964–65)",
    "summary": "Unanimously declared school segregation unconstitutional under the 14th Amendment, catalyzing the landmark Civil Rights Act (1964) and Voting Rights Act (1965).",
    "body": "Argued by Thurgood Marshall, <em>Brown v. Board of Education</em> (1954) overturned <em>Plessy</em>'s “separate but equal” rule, holding that segregated public education is inherently unequal. Sustained grassroots mobilization then secured the Civil Rights Act of 1964 (backed by the Commerce Clause and 14th Amendment) and the Voting Rights Act of 1965 (enforcing the 15th Amendment).",
    "principles": [
      "p-due-process",
      "p-natural-rights",
      "p-federalism",
      "p-popular-sovereignty"
    ],
    "roots": [
      "node-stoics",
      "node-locke",
      "node-jefferson",
      "node-mason",
      "node-hamilton"
    ],
    "edgeReason": "Fulfilled the 14th Amendment's Equal Protection Clause and enforced the 15th Amendment's voting guarantee."
  },
  {
    "id": "evt-mapp",
    "level": 6,
    "era": "era3",
    "featured": false,
    "year": "1961",
    "title": "Mapp v. Ohio",
    "subtitle": "Fourth Amendment Exclusionary Rule in All States (1961)",
    "summary": "Held that evidence seized in violation of the Fourth Amendment cannot be used in state criminal prosecutions.",
    "body": "Extending the legacy of James Otis's 1761 challenge to general search warrants and the Fourth Amendment's warrant requirement, the Court incorporated the Exclusionary Rule against the states via the 14th Amendment—giving real courtroom teeth to privacy against unlawful police searches.",
    "principles": [
      "p-amend4-7",
      "p-due-process",
      "p-common-law"
    ],
    "roots": [
      "node-petition",
      "node-commonlaw",
      "node-magna",
      "node-mason"
    ],
    "edgeReason": "Made Fourth Amendment search-and-seizure protections (rooted in Otis and Common Law) enforceable in every state court."
  },
  {
    "id": "evt-engel",
    "level": 6,
    "era": "era3",
    "featured": false,
    "year": "1962",
    "title": "Engel v. Vitale",
    "subtitle": "Church-State Separation in Public Schools (1962)",
    "summary": "Struck down state-composed daily prayer in New York public schools as a violation of the First Amendment's Establishment Clause.",
    "body": "Even though students could opt out, the Court—invoking Madison's and Jefferson's arguments for religious liberty—held that composing official prayers is no business of government, cementing a landmark modern interpretation of the Establishment Clause.",
    "principles": [
      "p-amend1"
    ],
    "roots": [
      "node-williams",
      "node-locke",
      "node-jefferson",
      "node-madison"
    ],
    "edgeReason": "Applied the First Amendment's Establishment Clause (rooted in Madison, Jefferson, and Locke) to public education."
  },
  {
    "id": "evt-baker-reynolds",
    "level": 6,
    "era": "era3",
    "featured": false,
    "year": "1962 – 1964",
    "title": "Baker v. Carr & Reynolds v. Sims",
    "subtitle": "Establishing “One Person, One Vote” (1962–1964)",
    "summary": "Held that severely malapportioned legislative districts violate the 14th Amendment's Equal Protection Clause, requiring roughly equal populations per district.",
    "body": "Before these rulings, sparsely populated rural districts often wielded the same legislative power as major cities. Declaring that “legislators represent people, not trees or acres,” the Court mandated equal-population districting—reshaping American representative democracy.",
    "principles": [
      "p-popular-sovereignty",
      "p-due-process",
      "p-judicial-review"
    ],
    "roots": [
      "node-wilson",
      "node-locke",
      "node-madison",
      "node-hamilton"
    ],
    "edgeReason": "Enforced Equal Protection (14th Amendment) to guarantee equal weight for every citizen's ballot."
  },
  {
    "id": "evt-gideon-miranda",
    "level": 6,
    "era": "era3",
    "featured": true,
    "year": "1963 – 1966",
    "title": "Rights of the Accused — Gideon & Miranda",
    "subtitle": "Right to Counsel (1963) & Right to Silence (1966)",
    "summary": "Turned Fifth and Sixth Amendment guarantees into everyday safeguards: free defense counsel for indigent defendants and mandatory pre-interrogation warnings.",
    "body": "In <em>Gideon v. Wainwright</em> (1963), the Court held that Sixth Amendment fair trials require states to appoint defense counsel for defendants who cannot afford one. In <em>Miranda v. Arizona</em> (1966), it required police to inform suspects in custody of their Fifth Amendment right against self-incrimination and Sixth Amendment right to an attorney.",
    "principles": [
      "p-amend4-7",
      "p-due-process",
      "p-common-law"
    ],
    "roots": [
      "node-magna",
      "node-commonlaw",
      "node-petition",
      "node-mason"
    ],
    "edgeReason": "Operationalized Fifth and Sixth Amendment criminal-justice protections (rooted in Magna Carta and Common Law) across all states."
  },
  {
    "id": "evt-sullivan-pentagon",
    "level": 6,
    "era": "era3",
    "featured": true,
    "year": "1964 – 1971",
    "title": "Press Freedom vs. the State — Sullivan & Pentagon Papers",
    "subtitle": "NY Times v. Sullivan (1964) | Pentagon Papers (1971)",
    "summary": "Established sweeping First Amendment protection for criticizing public officials and barred prior restraint of the press even in national-security disputes.",
    "body": "In <em>NY Times v. Sullivan</em> (1964), protecting civil-rights reporting, the Court required public officials suing for libel to prove “actual malice.” In 1971 (<em>NY Times v. United States</em>), the Court rejected the Nixon administration's bid to block publication of the classified Pentagon Papers, cementing the strong presumption against prior restraint.",
    "principles": [
      "p-amend1",
      "p-checks"
    ],
    "roots": [
      "node-whig",
      "node-locke",
      "node-jefferson",
      "node-madison"
    ],
    "edgeReason": "Realized the First Amendment's press shield (echoing Cato's Letters and Madisonian accountability) against government censorship."
  },
  {
    "id": "evt-amend24-26",
    "level": 6,
    "era": "era3",
    "featured": false,
    "year": "1964 – 1971",
    "title": "24th & 26th Amendments",
    "subtitle": "Ending Poll Taxes (1964) & 18-Year-Old Vote (1971)",
    "summary": "The 24th banned poll taxes in federal elections; the 26th lowered the voting age to 18 nationwide during the Vietnam War.",
    "body": "The 24th Amendment eliminated poll taxes long used across the South to disenfranchise Black and low-income voters. Ratified in under four months during the Vietnam draft under the slogan “old enough to fight, old enough to vote,” the 26th Amendment broadened Popular Sovereignty to millions of young citizens.",
    "principles": [
      "p-popular-sovereignty",
      "p-natural-rights"
    ],
    "roots": [
      "node-locke",
      "node-paine",
      "node-wilson",
      "node-morris"
    ],
    "edgeReason": "Further democratized Popular Sovereignty by removing financial and age barriers to the ballot."
  },
  {
    "id": "evt-griswold",
    "level": 6,
    "era": "era3",
    "featured": false,
    "year": "1965",
    "title": "Griswold v. Connecticut",
    "subtitle": "Recognizing a Constitutional Right to Privacy (1965)",
    "summary": "Struck down a Connecticut ban on marital contraception, locating a constitutional “right to privacy” across the Bill of Rights and Ninth Amendment.",
    "body": "The Supreme Court reasoned that specific guarantees in the First, Third, Fourth, Fifth, and Ninth Amendments create “zones of privacy” into which states may not intrude—reviving the Ninth Amendment's protection of unenumerated rights and grounding later personal-autonomy jurisprudence.",
    "principles": [
      "p-amend9-10",
      "p-due-process",
      "p-amend4-7"
    ],
    "roots": [
      "node-locke",
      "node-mason",
      "node-antifed",
      "node-madison"
    ],
    "edgeReason": "Activated the Ninth Amendment (unenumerated retained rights) alongside Bill of Rights privacy protections."
  },
  {
    "id": "evt-loving",
    "level": 6,
    "era": "era3",
    "featured": false,
    "year": "1967",
    "title": "Loving v. Virginia",
    "subtitle": "Striking Down Interracial Marriage Bans (1967)",
    "summary": "Unanimously invalidated bans on interracial marriage across 16 states under both the Equal Protection and Due Process Clauses of the 14th Amendment.",
    "body": "After Mildred and Richard Loving were sentenced to prison in Virginia for marrying across racial lines, a unanimous Court held that the freedom to marry is a vital personal right essential to the orderly pursuit of happiness and cannot be restricted by racial classifications.",
    "principles": [
      "p-due-process",
      "p-natural-rights"
    ],
    "roots": [
      "node-stoics",
      "node-locke",
      "node-jefferson",
      "node-mason"
    ],
    "edgeReason": "Combined Equal Protection and Due Process (14th Amendment) to abolish racial barriers to marriage."
  },
  {
    "id": "evt-amend25",
    "level": 6,
    "era": "era3",
    "featured": false,
    "year": "1967",
    "title": "25th Amendment (Presidential Succession)",
    "subtitle": "Clarifying Executive Continuity After JFK's Assassination (1967)",
    "summary": "Established formal procedures for filling a vice-presidential vacancy and transferring power during presidential disability.",
    "body": "The 1787 text left presidential disability and vice-presidential vacancies ambiguous—a perilous gap in the nuclear age after President Kennedy's assassination. The 25th Amendment resolved both issues and was soon invoked during the 1973–74 resignations of Spiro Agnew and Richard Nixon.",
    "principles": [
      "p-checks",
      "p-separation"
    ],
    "roots": [
      "node-hamilton",
      "node-madison",
      "node-adams"
    ],
    "edgeReason": "Closed Article II ambiguities regarding executive continuity and presidential incapacity."
  },
  {
    "id": "evt-brandenburg",
    "level": 6,
    "era": "era3",
    "featured": false,
    "year": "1969",
    "title": "Brandenburg v. Ohio",
    "subtitle": "Modern High-Water Mark of Free Speech (1969)",
    "summary": "Ruled that even inflammatory political speech is protected unless directed to inciting “imminent lawless action” and likely to produce it.",
    "body": "Replacing earlier, looser wartime speech restrictions, <em>Brandenburg</em> established the demanding “imminent lawless action” standard—making the U.S. First Amendment one of the most speech-protective doctrines in the world.",
    "principles": [
      "p-amend1"
    ],
    "roots": [
      "node-whig",
      "node-locke",
      "node-jefferson",
      "node-madison"
    ],
    "edgeReason": "Set the enduring First Amendment boundary separating abstract political advocacy from immediate incitement."
  },
  {
    "id": "evt-tinker",
    "level": 6,
    "era": "era3",
    "featured": false,
    "year": "1969",
    "title": "Tinker v. Des Moines",
    "subtitle": "Student Symbolic Speech Rights (1969)",
    "summary": "Protected students wearing black armbands to protest the Vietnam War, declaring they do not “shed their constitutional rights… at the schoolhouse gate.”",
    "body": "When an Iowa school suspended students for wearing black anti-war armbands, the Supreme Court held that peaceful symbolic protest that does not substantially disrupt education is protected by the First Amendment.",
    "principles": [
      "p-amend1"
    ],
    "roots": [
      "node-whig",
      "node-jefferson",
      "node-madison"
    ],
    "edgeReason": "Extended First Amendment symbolic-speech protections to students inside public schools."
  },
  {
    "id": "evt-roe-dobbs",
    "level": 6,
    "era": "era3",
    "featured": false,
    "year": "1973 / 2022",
    "title": "Roe v. Wade (1973) & Dobbs (2022)",
    "subtitle": "Half-Century Clash Over Unenumerated Rights & Federalism",
    "summary": "Recognized a federal privacy right to abortion in 1973 under the 14th Amendment, then overturned it in 2022 to return authority to the states.",
    "body": "Spanning nearly fifty years, <em>Roe</em> and <em>Dobbs</em> epitomize America's deepest interpretive divide: whether 14th Amendment “liberty” and the Ninth Amendment protect evolving unenumerated rights or only liberties “deeply rooted in history and tradition,” leaving other questions to state legislatures.",
    "principles": [
      "p-due-process",
      "p-amend9-10",
      "p-federalism",
      "p-judicial-review"
    ],
    "roots": [
      "node-locke",
      "node-mason",
      "node-antifed",
      "node-hamilton"
    ],
    "edgeReason": "Embodied the core interpretive clash between substantive due process / unenumerated rights and originalism / state federalism."
  },
  {
    "id": "evt-war-powers",
    "level": 6,
    "era": "era3",
    "featured": false,
    "year": "1973",
    "title": "The War Powers Resolution",
    "subtitle": "Reasserting Congressional Checks on War-Making (1973)",
    "summary": "Passed over President Nixon's veto after Vietnam, requiring congressional authorization for troop deployments lasting beyond 60 days.",
    "body": "The 1787 Framers deliberately split war authority—granting Congress power to “declare war” (Article I) and the president Commander-in-Chief command (Article II). Following prolonged undeclared wars in Korea and Vietnam, Congress enacted this statute to restore Madisonian checks, though presidents continue to contest its scope.",
    "principles": [
      "p-separation",
      "p-checks"
    ],
    "roots": [
      "node-montesquieu",
      "node-madison",
      "node-hamilton",
      "node-whig"
    ],
    "edgeReason": "Sought to restore the 1787 balance between Congress's power to declare war and executive military command."
  },
  {
    "id": "evt-watergate",
    "level": 6,
    "era": "era3",
    "featured": true,
    "year": "1974",
    "title": "Watergate & United States v. Nixon",
    "subtitle": "Defining Test of Rule of Law & Checks and Balances (1974)",
    "summary": "The Supreme Court unanimously rejected Nixon's claim of absolute executive privilege; release of the tapes and impending impeachment forced the first presidential resignation.",
    "body": "When President Richard Nixon invoked executive privilege to withhold White House tapes in the Watergate investigation, an 8–0 Court held that separation of powers grants no absolute immunity from criminal subpoenas. Together, the judiciary, Congress, and a free press vindicated the core principle that no president stands above the law.",
    "principles": [
      "p-checks",
      "p-separation",
      "p-judicial-review"
    ],
    "roots": [
      "node-rome",
      "node-petition",
      "node-montesquieu",
      "node-hume",
      "node-madison",
      "node-hamilton"
    ],
    "edgeReason": "Demonstrated Checks and Balances, judicial review, and press scrutiny holding executive power under the rule of law."
  },
  {
    "id": "evt-texas-johnson",
    "level": 6,
    "era": "era4",
    "featured": false,
    "year": "1989",
    "title": "Texas v. Johnson",
    "subtitle": "Protecting Offensive Symbolic Speech (1989)",
    "summary": "Held that burning the American flag as political protest is symbolic speech protected by the First Amendment.",
    "body": "In a 5–4 decision uniting liberal Justice William Brennan and originalist Justice Antonin Scalia, the Court affirmed a bedrock First Amendment principle: government may not prohibit expression simply because society finds the idea offensive or disagreeable.",
    "principles": [
      "p-amend1"
    ],
    "roots": [
      "node-whig",
      "node-locke",
      "node-jefferson",
      "node-madison"
    ],
    "edgeReason": "Affirmed First Amendment protection even for deeply unpopular symbolic political dissent."
  },
  {
    "id": "evt-bush-gore",
    "level": 6,
    "era": "era4",
    "featured": false,
    "year": "2000",
    "title": "Bush v. Gore",
    "subtitle": "Electoral College Meets Equal Protection (2000)",
    "summary": "In a 5–4 ruling, halted Florida's uneven ballot recount under the 14th Amendment's Equal Protection Clause, effectively deciding the presidential election.",
    "body": "Amid a razor-thin Florida vote margin, the Supreme Court held that county-by-county differences in manual recount standards violated Equal Protection and ended further recounting—igniting enduring debates over judicial intervention in elections and the 1787 Electoral College.",
    "principles": [
      "p-judicial-review",
      "p-due-process",
      "p-federalism"
    ],
    "roots": [
      "node-wilson",
      "node-hamilton",
      "node-compromise",
      "node-madison"
    ],
    "edgeReason": "Marked an unprecedented intersection of Article II's Electoral College, 14th Amendment Equal Protection, and Judicial Review."
  },
  {
    "id": "evt-patriot-boumediene",
    "level": 6,
    "era": "era4",
    "featured": false,
    "year": "2001 – 2008",
    "title": "PATRIOT Act & Boumediene v. Bush",
    "subtitle": "Post-9/11 Surveillance & Habeas Corpus (2001–2008)",
    "summary": "Expanded post-9/11 surveillance tested Fourth Amendment limits, while Boumediene (2008) affirmed habeas corpus review for Guantánamo detainees.",
    "body": "The USA PATRIOT Act (2001) broadened federal surveillance powers, raising enduring Fourth Amendment debates. In <em>Boumediene v. Bush</em> (2008), invoking Magna Carta's legacy and Article I's Suspension Clause, the Court struck down a statute stripping Guantánamo detainees of federal habeas corpus review.",
    "principles": [
      "p-due-process",
      "p-common-law",
      "p-checks"
    ],
    "roots": [
      "node-magna",
      "node-petition",
      "node-commonlaw",
      "node-hamilton"
    ],
    "edgeReason": "Tested Article I's Habeas Corpus Suspension Clause and separation of powers during modern counterterrorism."
  },
  {
    "id": "evt-heller",
    "level": 6,
    "era": "era4",
    "featured": false,
    "year": "2008",
    "title": "District of Columbia v. Heller",
    "subtitle": "Individual Right Under the Second Amendment (2008)",
    "summary": "Ruled for the first time that the Second Amendment protects an individual right to keep firearms for self-defense, unconnected to militia service.",
    "body": "Writing for a 5–4 majority, Justice Scalia surveyed Blackstone, the 1689 English Bill of Rights, and Founding-era usage to strike down D.C.'s handgun ban (later incorporated against states in <em>McDonald</em>, 2010), while Justice Stevens's dissent emphasized the amendment's militia preamble.",
    "principles": [
      "p-amend2-8",
      "p-common-law",
      "p-judicial-review"
    ],
    "roots": [
      "node-english-bill",
      "node-commonlaw",
      "node-mason",
      "node-antifed"
    ],
    "edgeReason": "Landmark originalist interpretation tracing the Second Amendment back to the 1689 English Bill and Common Law."
  },
  {
    "id": "evt-citizens-united",
    "level": 6,
    "era": "era4",
    "featured": false,
    "year": "2010",
    "title": "Citizens United v. FEC",
    "subtitle": "Corporate Political Spending & the First Amendment (2010)",
    "summary": "Struck down federal bans on independent corporate and union election spending under the First Amendment, reshaping modern campaign finance.",
    "body": "A 5–4 majority held that the First Amendment bars government from suppressing political speech based on the speaker's corporate identity, while dissenters warned of corrosive financial influence over democracy. The ruling ushered in Super PACs and transformed American elections.",
    "principles": [
      "p-amend1",
      "p-popular-sovereignty"
    ],
    "roots": [
      "node-whig",
      "node-jefferson",
      "node-madison"
    ],
    "edgeReason": "Expanded First Amendment political-speech protection to independent corporate campaign expenditures."
  },
  {
    "id": "evt-sebelius",
    "level": 6,
    "era": "era4",
    "featured": false,
    "year": "2012",
    "title": "NFIB v. Sebelius",
    "subtitle": "Modern Limits on the Commerce & Taxing Powers (2012)",
    "summary": "Held the Affordable Care Act's individual mandate exceeded the Commerce Clause, but upheld it under Congress's taxing power while limiting Medicaid coercion of states.",
    "body": "Chief Justice John Roberts wrote that the Commerce Clause lets Congress regulate existing commerce—not compel individuals into commerce—yet upheld the mandate as a lawful Article I tax while protecting states from losing all existing Medicaid funds. It marked a major modern boundary on federal power.",
    "principles": [
      "p-federalism",
      "p-checks",
      "p-judicial-review"
    ],
    "roots": [
      "node-articles",
      "node-madison",
      "node-hamilton",
      "node-antifed"
    ],
    "edgeReason": "Redrew contemporary limits between Article I's Commerce Clause, taxing power, and state sovereignty."
  },
  {
    "id": "evt-obergefell",
    "level": 6,
    "era": "era4",
    "featured": false,
    "year": "2015",
    "title": "Obergefell v. Hodges",
    "subtitle": "Marriage Equality Nationwide (2015)",
    "summary": "Held that the 14th Amendment's Due Process and Equal Protection Clauses guarantee same-sex couples the fundamental right to marry in all 50 states.",
    "body": "Building on <em>Loving v. Virginia</em> (1967), Justice Anthony Kennedy wrote that the drafters of the 14th Amendment entrusted future generations with a charter protecting liberty as new insights emerge, while dissenters argued the Constitution left the definition of marriage to state democratic processes.",
    "principles": [
      "p-due-process",
      "p-natural-rights"
    ],
    "roots": [
      "node-stoics",
      "node-locke",
      "node-jefferson",
      "node-mason"
    ],
    "edgeReason": "Synthesized 14th Amendment Due Process and Equal Protection to establish nationwide marriage equality."
  },
  {
    "id": "evt-carpenter",
    "level": 6,
    "era": "era4",
    "featured": false,
    "year": "2018",
    "title": "Carpenter v. United States",
    "subtitle": "Adapting the Fourth Amendment to the Digital Age (2018)",
    "summary": "Ruled that police generally need a warrant to obtain historical cell-phone location records, updating Fourth Amendment privacy for modern technology.",
    "body": "Invoking the Framers' hostility to British general warrants, Chief Justice Roberts held that cell-site location data provides an intimate chronicle of a person's private life—requiring courts to preserve the Founders' degree of privacy against seismic digital surveillance shifts.",
    "principles": [
      "p-amend4-7",
      "p-common-law"
    ],
    "roots": [
      "node-petition",
      "node-commonlaw",
      "node-mason",
      "node-madison"
    ],
    "edgeReason": "Translated 1791 Fourth Amendment protections against warrantless searches into the smartphone era."
  },
  {
    "id": "evt-trump-loper",
    "level": 6,
    "era": "era4",
    "featured": false,
    "year": "2024",
    "title": "Trump v. United States & Loper Bright",
    "subtitle": "Presidential Immunity & End of Chevron Deference (2024)",
    "summary": "Two watershed 2024 rulings reshaping modern separation of powers: defining criminal immunity for official presidential acts and curbing federal agency deference.",
    "body": "In <em>Trump v. United States</em> (6–3), the Court ruled for the first time that former presidents enjoy immunity from criminal prosecution for official Article II acts—sparking intense debate over accountability and the rule of law. Days earlier in <em>Loper Bright</em>, the Court overturned 40-year-old <em>Chevron</em> deference, reclaiming statutory interpretation from executive agencies for the courts.",
    "principles": [
      "p-separation",
      "p-checks",
      "p-judicial-review"
    ],
    "roots": [
      "node-montesquieu",
      "node-petition",
      "node-hamilton",
      "node-madison"
    ],
    "edgeReason": "Redefined 21st-century separation of powers across Article II executive immunity and Article III judicial authority over agencies."
  }
];
