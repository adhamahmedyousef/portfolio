/* Personal portfolio. Public records observed 2026-11-04. */
window.PORTFOLIO = {
  "profile": {
    "name": "Eng.Adham Ahmed",
    "title": "SWE",

    "location": "Egypt",
    "github": "https://github.com/adhamahmedyousef",

    "resume": null,
    "photo": null,
    "education": {
      "institution": null,
      "degree": null,
      "graduation": null
    },
    "bio": "SWE and Student Robotics Engineer with work across web platforms, developer tools, and competitive programming. Project experience spans Python and Flask, PostgreSQL and Redis, real-time applications, and browser extensions.",
    "focus": "Full-stack software engineering roles, product development, and technical collaboration.",
    "secondaryTitle": "Student Robotics Engineer"
  },
  "projects": [
    {
      "id": "voidhub",
      "languageRepository": "https://github.com/adhamahmedyousef/VoidHub",
      "story": [
        "Where would one more solve have put us? That question tends to outlast the ECPC scoreboard. Adham Ahmed founded VoidHub as a side project so teams could take another run at a contest and find out.",
        "Practice can start with two friends picking a difficulty and racing for the first accepted submission. Both see the match unfold in real time. VoidHub now runs on a Go backend with PostgreSQL. A programmer training alone can start a timed Solo Sprint and pick up from the same problem after a refresh.",
        "The CPC archive makes a different kind of practice possible. A team can enter a past round under its original time limit and watch the historical field move around it. For the 2026 ECPC qualifiers, VoidHub matched the organizer’s list of 347 qualifying teams to eight days of standings. Choose a university and the replay shows its qualifying places. With a few minutes left, the next solve can put a team inside the cutoff.",
        "On 12 October 2026, ICPC MNU became VoidHub’s first community partner. Its coaches and the VoidHub team could shape practice contests around the topics students had covered that week. Between sessions, the same students could challenge each other or regroup for a historical round.",
        "VoidHub reported more than 100,000 website pageviews in its first few months. Its second community partnership took the platform into a university final. ICPC Mansoura chose it to host The Last Case, the Level 0 contest at Mansoura University. For that group of students, weeks of practice would come down to a live contest on VoidHub."
      ],
      "languages": [
        [
          "HTML",
          33.7,
          "#e34c26"
        ],
        [
          "CSS",
          33.5,
          "#663399"
        ],
        [
          "Go",
          19.9,
          "#00ADD8"
        ],
        [
          "JavaScript",
          12.1,
          "#f1e05a"
        ],
        [
          "Python",
          0.4,
          "#3572A5"
        ],
        [
          "PLpgSQL",
          0.3,
          "#336790"
        ],
        [
          "Dockerfile",
          0.1,
          "#384d54"
        ]
      ],
      "gallery": [
        [
          "assets/work/voidhub-landing-live.jpg",
          "The public landing page"
        ],
        [
          "assets/work/voidhub-partnerships-live.jpg",
          "Community partnerships at MNU and Mansoura"
        ],
        [
          "assets/work/voidhub-duels.jpg",
          "Choosing a problem source for a duel"
        ],
        [
          "assets/work/voidhub-replay.jpg",
          "Replaying historical standings"
        ],
        [
          "assets/work/voidhub-partner.webp",
          "VoidHub and the ICPC MNU Community"
        ],
        [
          "assets/work/voidhub-mansoura-partnership.png",
          "ICPC Mansoura · Level 0 final"
        ]
      ],
      "partnerships": [
        [
          "ICPC MNU training announcement",
          "https://www.linkedin.com/feed/update/urn:li:activity:7515471440360603649/"
        ],
        [
          "ICPC Mansoura contest announcement",
          "https://ae.linkedin.com/posts/icpc-mansoura_icpcmansouracommunity-voidhub-enlighteningminds-activity-7525160725577854976-kFNF"
        ]
      ],
      "name": "VoidHub",
      "kind": "Web platform",
      "category": "platform",
      "mark": "VH",
      "headline": "A place to solve. A reason to compete.",
      "description": "A competitive programming platform bringing together live coding duels, contest archives, historical virtual standings, and code judging.",
      "short": "Real-time competition, from the first challenge to the final verdict.",
      "stack": ["Go", "PostgreSQL", "JavaScript", "HTML", "CSS", "Docker"],
      "additional": ["Python", "PLpgSQL"],
      "url": "https://voidhub.co",
      "repo": null,
      "image": null,
      "status": "Web platform",
      "role": null,
      "problem": "Problem solving can be a solitary activity. VoidHub connects practice with head-to-head challenges and historical contest participation.",
      "engineering": [
        {
          "title": "Real-time coordination",
          "text": "Players follow the same match and see submission results in real time."
        },
        {
          "title": "Work beyond the request",
          "text": "VoidHub runs on Go and uses PostgreSQL for persistent storage."
        },
        {
          "title": "Contest rules made explicit",
          "text": "Historical replay brings scoring, stable ties, first-solve rules, and institution-specific qualification policies into the product."
        }
      ],
      "tradeoff": "A contest replay is only useful when its rules and source data are preserved. Historical ranks, timestamp precision, eligibility, and ties need explicit policies.",
      "outcome": "The platform provides a substantial case study in connecting a web interface, persistent state, real-time events, and code execution."
    },
    {
      "id": "volt-kit",
      "name": "VOLT Kit Studio",
      "category": "platform",
      "kind": "Shopify bundle builder",
      "image": "assets/work/volt-kit.jpg",
      "video": "assets/work/volt-kit.mp4",
      "url": "https://adhamahmedyousef.github.io/portfolio/demos/volt/kit/",
      "description": "Build a custom electronics bundle and see the savings before adding it to the bag.",
      "stack": [
        "Shopify Liquid",
        "JavaScript",
        "CSS"
      ],
      "story": [
        "I built a bundle picker for VOLT so shoppers can start with a preset or choose their own gear. Picking a second item unlocks 10% off and updates the total immediately.",
        "The 39-second walkthrough shows how the bundle changes as items are added or removed, then follows the shopper into the bag. The public demo simulates checkout."
      ],
      "gallery": []
    },
    {
      "id": "volt",
      "name": "VOLT",
      "category": "platform",
      "kind": "Shopify storefront",
      "image": "assets/work/volt-store.jpg",
      "video": "assets/work/volt-store.mp4",
      "url": "https://adhamahmedyousef.github.io/portfolio/demos/volt/collections/all/",
      "description": "Compare electronics side by side, rotate Pulse Pro in 3D and see the bag total change with each quantity.",
      "stack": [
        "Shopify Liquid",
        "JavaScript",
        "Three.js"
      ],
      "story": [
        "I built VOLT to help shoppers compare products without switching between tabs. They can save a shortlist, check specs side by side and update quantities directly in the shopping bag.",
        "For Pulse Pro, I modeled the headphones in Three.js so shoppers can rotate and zoom in on the ear cushions, metal finish and hinges. The public demo simulates checkout."
      ],
      "gallery": [],
      "clips": [
        [
          "Store walkthrough",
          "42",
          "volt-store"
        ],
        [
          "Pulse Pro in 3D",
          "12.5",
          "volt-3d"
        ]
      ]
    },
    {
      "id": "ecpc-analytics",
      "story": [
        "A team preparing for the Egyptian Collegiate Programming Contest has a practical decision to make every week. Which problems are worth a whole practice session? ECPC Analytics brings past qualifiers and finals into one place so that decision can start with what teams actually faced.",
        "Suppose a team wants to practise graphs before a qualifier. In the Problems Explorer, they can pick a contest, filter by topic and sort the remaining problems by solve rate. That gives them an opening problem that many teams finished and a tougher one to tackle together, both drawn from the same round.",
        "A coach can start from the other end. The dashboard shows which topics recur and how difficulty is distributed. Opening a contest reveals the breakdown by day, including its easiest and hardest problems. Comparing a qualifier with a final helps the coach decide what to revisit with beginners and what to save for a more experienced group.",
        "Each chart leads back to a concrete set of problems. A team can use the overview to choose a focus for the week, narrow the archive to the right level, and leave with a shortlist for its next session."
      ],
      "languages": [
        [
          "HTML",
          41.6,
          "#e34c26"
        ],
        [
          "Python",
          34.0,
          "#3572a5"
        ],
        [
          "CSS",
          14.5,
          "#663399"
        ],
        [
          "JavaScript",
          9.9,
          "#f1e05a"
        ]
      ],
      "gallery": [
        [
          "assets/ecpc-dashboard.png",
          "Contest dashboard"
        ],
        [
          "assets/work/ecpc-problems.png",
          "Searching the problem archive"
        ],
        [
          "assets/work/ecpc-contest.png",
          "Inside a contest"
        ]
      ],
      "name": "ECPC Analytics",
      "kind": "Contest analytics platform",
      "category": "platform",
      "mark": "EC",
      "headline": "ECPC Analytics",
      "description": "A platform for exploring historical contest data through problem search, topic distributions, difficulty analysis, and qualification versus final comparisons.",
      "short": "A searchable view of contest history, topics, and difficulty.",
      "stack": [
        "Python",
        "Flask",
        "JavaScript",
        "Chart.js"
      ],
      "additional": [
        "HTML / CSS",
        "Tailwind CSS"
      ],
      "url": "https://github.com/adhamahmedyousef/ecpc-analytics",
      "repo": "https://github.com/adhamahmedyousef/ecpc-analytics",
      "image": null,
      "status": "Source repository",
      "role": null,
      "problem": "Contest information across years is easier to explore when problems, topics, and solve statistics can be searched and compared together.",
      "engineering": [
        {
          "title": "Structured contest data",
          "text": "A JSON-based dataset connects contest identity with problem metadata and solve statistics."
        },
        {
          "title": "Search and analysis",
          "text": "Filters expose topics, difficulty, years, and contest stages through a responsive interface."
        },
        {
          "title": "Backend and presentation",
          "text": "Flask serves the data and templates, with JavaScript and Chart.js supporting interactive analysis."
        }
      ],
      "tradeoff": "Qualification rounds and finals retain their own contest identity and context when the data is compared.",
      "outcome": "A dedicated portfolio project for contest data analysis and interactive exploration."
    },
    {
      "id": "leetcase",
      "story": [
        "LeetCase turns the example inputs on a LeetCode problem into code you can paste into a local test file. It reads the language and method signature in the editor and keeps the original testcase intact.",
        "Formatting runs in your browser. LeetCase stores your preferences locally and is available under the MIT license."
      ],
      "features": [
        {
          "title": "C++, Java and Python",
          "text": "The same grid becomes a nested vector in C++, a two-dimensional array in Java or a list of lists in Python. LeetCase also handles scalar values, strings and typed Java lists. Python assignments use True, False and None."
        },
        {
          "title": "Copy a declaration",
          "text": "Double-click a formatted declaration to copy it. For a problem like Two Sum, you can copy the array and target separately. Select Original to check the values against the statement, then switch back to the formatted view."
        },
        {
          "title": "Several examples in one file",
          "text": "Turn on Unique names to get nums, nums1 and nums2 across examples. Color Mode highlights types and values, and the popup lets you switch input formatting on or off. The output and explanation stay in place."
        }
      ],
      "languages": [
        [
          "JavaScript",
          87.1,
          "#f1e05a"
        ],
        [
          "HTML",
          5.8,
          "#e34c26"
        ],
        [
          "CSS",
          5.2,
          "#663399"
        ],
        [
          "Python",
          1.9,
          "#3572a5"
        ]
      ],
      "gallery": [
        [
          "assets/work/leetcase-languages.png",
          "One input in three languages"
        ],
        [
          "assets/work/leetcase-java.png",
          "3Sum in Java"
        ],
        [
          "assets/work/leetcase-two-sum.png",
          "Two Sum in the editor"
        ],
        [
          "assets/work/leetcase-copy.png",
          "Copy and Original controls"
        ],
        [
          "assets/work/leetcase-colors.png",
          "Syntax highlighting"
        ],
        [
          "assets/work/leetcase-preferences.png",
          "Formatting and unique names"
        ]
      ],
      "name": "LeetCase",
      "kind": "Chrome extension",
      "category": "extension",
      "mark": "Lc",
      "headline": "Less copying. More solving.",
      "description": "Formats LeetCode example inputs for C++, Java, and Python while preserving the original testcase data. Includes copying, syntax colors, and unique variable names.",
      "short": "LeetCode testcases, ready for the language you use.",
      "stack": [
        "JavaScript",
        "Manifest V3",
        "DOM integration"
      ],
      "additional": [
        "Parsing",
        "Local preferences"
      ],
      "url": "https://chromewebstore.google.com/detail/leetcase/falolamcjgkjjdkckegeplbhmfeoohmi",
      "repo": "https://github.com/adhamahmedyousef/LeetCase",
      "image": "assets/leetcase.png",
      "status": "Open source / MIT",
      "role": null,
      "problem": "Example inputs are readable in a problem statement, but often need repetitive edits before they can be pasted into a local solution.",
      "engineering": [
        {
          "title": "Preserve the original data",
          "text": "Pure transformations parse supported input values and generate declarations without evaluating source text."
        },
        {
          "title": "Respect language differences",
          "text": "C++, Java, and Python representations follow the supported values and method signature."
        },
        {
          "title": "Work inside an existing interface",
          "text": "A DOM adapter connects transformations to the LeetCode page. Preferences are stored locally."
        }
      ],
      "tradeoff": "Formatting must stay inside its supported type coverage. Unsupported node builders and languages need separate implementations rather than guessed output.",
      "outcome": "An MIT-licensed extension with a small, focused interaction and language-aware input transformations.",
      "logo": "assets/leetcase-icon.png"
    },
    {
      "id": "local-leet",
      "story": [
        "How do you rank among competitors in your country? Where does your longest streak place you worldwide? Local-Leet++ shows both answers on your LeetCode profile.",
        "A Python workflow checks ranking snapshots for missing pages and duplicate accounts before publishing them through GitHub Pages. The extension can pick up fresh data without a reinstall."
      ],
      "features": [
        {
          "title": "Local Ranking",
          "text": "Open a profile to see the country rank beside the global contest rank. In the example, a programmer ranked 98,402 worldwide places 206th among 1,462 ranked profiles listing Egypt. On the Contests page, switch countries to explore the podium and full standings."
        },
        {
          "title": "All-time Max Streak",
          "text": "A streak can span several years, even when the activity calendar shows just one. The example shows a personal best of 656 consecutive days. Select the local or global rank beside it to explore the leaderboard, search for a username or jump back to your own position."
        }
      ],
      "languages": [
        [
          "Python",
          52.1,
          "#3572a5"
        ],
        [
          "JavaScript",
          43.6,
          "#f1e05a"
        ],
        [
          "CSS",
          3.4,
          "#663399"
        ],
        [
          "HTML",
          0.9,
          "#e34c26"
        ]
      ],
      "gallery": [
        [
          "assets/work/01-Country-Rank-Profile.png",
          "Country rank on a profile"
        ],
        [
          "assets/work/02-Country-Leaderboard.png",
          "Country standings"
        ],
        [
          "assets/work/03-Max-Streak-Profile.png",
          "Streak and ranks"
        ],
        [
          "assets/work/04-Max-Streak-Leaderboard.png",
          "Streak leaderboard"
        ]
      ],
      "name": "Local-Leet++",
      "kind": "Extension & data pipeline",
      "category": "extension",
      "mark": "Ll",
      "headline": "A global rank. A local perspective.",
      "description": "Explore country contest rankings and compare all-time streaks on LeetCode profiles and leaderboards.",
      "short": "Country contest rankings beside LeetCode’s global rank.",
      "stack": [
        "JavaScript",
        "Python",
        "GitHub Actions"
      ],
      "additional": [
        "Manifest V3",
        "GitHub Pages",
        "Caching"
      ],
      "url": "https://chromewebstore.google.com/detail/mcdcamcciennnopnoelppbipmbolkame",
      "repo": "https://github.com/adhamahmedyousef/Local-Leet",
      "image": "assets/work/local-leet-036.png",
      "status": "Source-available",
      "role": null,
      "problem": "A global leaderboard gives limited context for a programmer who wants to understand their position among people declaring the same country.",
      "engineering": [
        {
          "title": "Separate data from distribution",
          "text": "Ranking snapshots can refresh without reinstalling or replacing the extension."
        },
        {
          "title": "Keep the interface useful offline",
          "text": "Cached data and a bundled snapshot provide a fallback when newer data is unavailable."
        },
        {
          "title": "Make the scope visible",
          "text": "Country rank describes a dated snapshot and self-declared country information, rather than guaranteed live standings."
        }
      ],
      "tradeoff": "Freshness and coverage are part of the result. Unknown countries remain unknown, and snapshot dates stay visible.",
      "outcome": "A browser product supported by a Python data workflow and GitHub-hosted delivery. The license is source-available, with reserved reuse rights."
    },
    {
      "id": "complexity",
      "story": [
        "While reviewing a C++ function in VS Code or Kiro, select the code and ask Complexity Calculator for its worst-case running time and auxiliary space. It analyzes the function locally and explains which operations determine each bound.",
        "Consider binary search on a sorted vector of 16 numbers. The function inspects the middle element, then moves either the lower or upper bound past it. At most 8 candidates remain after that comparison, then 4, then 2, then 1. The analyzer recognizes those updates and reports O(log n) worst-case time.",
        "Space follows a different calculation. The vector arrives by reference, and each iteration reuses the same three integer variables for the lower bound, upper bound and midpoint. Doubling the input adds no working storage, so the analyzer reports O(1) auxiliary space.",
        "Clang supplies the structure of the C++ program. The analyzer checks supported loop patterns, function calls and recurrences against that structure. If it cannot justify a bound, it can return Unknown. Version 1.0.2 reached the Visual Studio Marketplace. Local review build 1.0.7 extended support for disjoint-set operations and sorting workspace."
      ],
      "languages": [
        [
          "C++",
          68.3,
          "#f34b7d"
        ],
        [
          "TypeScript",
          29.6,
          "#3178c6"
        ],
        [
          "Python",
          1.4,
          "#3572a5"
        ],
        [
          "JavaScript",
          0.5,
          "#f1e05a"
        ],
        [
          "PowerShell",
          0.2,
          "#012456"
        ],
        [
          "CMake",
          0.003792,
          "#da3434"
        ],
        [
          "Shell",
          0.000337,
          "#89e051"
        ],
        [
          "Batchfile",
          0.000163,
          "#c1f12e"
        ]
      ],
      "gallery": [
        [
          "assets/work/complexity-binary-search.png",
          "Binary search in C++ with the local analyzer output"
        ],
        [
          "assets/work/complexity-release.png",
          "Visual Studio Marketplace version history"
        ],
        [
          "assets/complexity-icon.png",
          "The extension icon"
        ]
      ],
      "name": "Complexity Calculator",
      "kind": "Developer tool",
      "category": "tool",
      "mark": "O()",
      "headline": "Understand the cost behind the code.",
      "description": "An offline VS Code / Kiro extension for estimating supported C++ time and auxiliary space complexity, using Clang AST information and explicit analysis rules.",
      "short": "Offline C++ complexity analysis with explainable boundaries.",
      "stack": [
        "TypeScript",
        "Node.js",
        "Clang AST"
      ],
      "additional": [
        "VS Code APIs",
        "C++ / LibTooling experiments"
      ],
      "url": "https://github.com/adhamahmedyousef/Time-Complexity-Calculator",
      "repo": "https://github.com/adhamahmedyousef/Time-Complexity-Calculator",
      "image": null,
      "status": "v1.0.7 / Local review candidate",
      "role": null,
      "problem": "Complexity explanations are useful when they expose their assumptions and can recognize when a program falls outside the supported analysis.",
      "engineering": [
        {
          "title": "Analyze structure",
          "text": "The main analysis uses typed Clang AST information. A limited TypeScript parser handles a narrower fallback scope."
        },
        {
          "title": "Expose the reasoning",
          "text": "Supported loops, calls, recurrences, and reviewed algorithm schemas contribute to the displayed complexity."
        },
        {
          "title": "Know when to abstain",
          "text": "Unsupported programs may return Unknown. Inspected benchmark agreement is kept separate from unseen accuracy."
        }
      ],
      "tradeoff": "A broader answer is not automatically a better answer. Explicit unsupported cases are preferable to an unjustified complexity claim.",
      "outcome": "The local v1.0.7 review candidate expands reviewed semantic coverage. Its reviewed-case results do not establish general accuracy or publication of that version."
    }
  ],
  "cp": {
    "profiles": [
      {
        "platform": "LeetCode",
        "handle": "Adham0X1Star",
        "url": "https://leetcode.com/u/Adham0X1Star/",
        "rating": 1745,
        "peak": 1745,
        "solved": 1743,
        "observedAt": "2026-11-04",
        "easy": 461,
        "medium": 1011,
        "hard": 271,
        "contests": 46,
        "topPercentage": 11.15,
        "badges": 40,
        "globalProblemRank": 4395
      },
      {
        "platform": "Codeforces",
        "handle": "AdhamAfterMidnight",
        "url": "https://codeforces.com/profile/AdhamAfterMidnight",
        "rating": 1290,
        "peak": 1491,
        "solved": 654,
        "solvedScope": "Live profile all-time total after user visibility update",
        "rank": "pupil",
        "peakRank": "specialist",
        "contests": 14,
        "bestRank": 423,
        "bestContest": "Codeforces Round 1016 (Div. 3)",
        "bestContestUrl": "https://codeforces.com/contest/2093",
        "observedAt": "2026-11-05",
        "lastYear": 177,
        "lastMonth": 15,
        "maxStreak": 11
      }
    ],
    "competitions": [
      {
        "event": "ECPC 2026",
        "year": 2026,
        "achievement": "Finalist",
        "team": "Twinsszi plus plus",
        "placement": null,
        "url": "https://acpcsb.acpc.global/ECPC2026/official_ECPC.html",
        "source": "User-confirmed"
      },
      {
        "event": "MetaCoder 2026",
        "year": 2026,
        "achievement": "Medalist",
        "placement": "Rank 1",
        "team": "Twinsszi++",
        "url": "https://www.meta-coder.dev/",
        "source": "User-confirmed",
        "scope": "University overall",
        "news": "https://www.facebook.com/permalink.php?story_fbid=pfbid0UTbt2Zc9XmqqmfFp9PkGkjiYxMeskXrzNyZ99VQVos8Ah5TdyCybuTsCnyymA69Ul&id=61559504129637"
      },
      {
        "event": "MetaCoder 2025",
        "year": 2025,
        "achievement": "4th Place",
        "placement": "4th",
        "url": "https://www.meta-coder.dev/",
        "source": "User-confirmed"
      }
    ],
    "solutions": [],
    "coaching": [],
    "originals": [
      {
        "name": "Mo’s Overheated Printer",
        "url": "https://voidhub.co/problems/mo-s-overheated-printer",
        "topics": [
          "Binary search",
          "Dynamic programming"
        ],
        "difficulty": 1800,
        "difficultySource": "Author estimate",
        "language": "C++20",
        "samples": 3,
        "privateTests": 15,
        "generators": 2
      },
      {
        "name": "No Two Emergency Jumps",
        "url": "https://voidhub.co/problems/no-two-emergency-jumps",
        "topics": [
          "Binary search",
          "Graphs",
          "Shortest paths"
        ],
        "difficulty": 1900,
        "difficultySource": "Author estimate",
        "language": "C++20",
        "samples": 3,
        "privateTests": 15,
        "generators": 2
      }
    ],
    "interests": [
      {
        "title": "Search & optimization",
        "topics": [
          "Binary search",
          "Monotone predicates"
        ],
        "evidence": "Original problem packages combine answer search with a feasibility check."
      },
      {
        "title": "Graphs & state",
        "topics": [
          "Shortest paths",
          "Expanded states"
        ],
        "evidence": "No Two Emergency Jumps uses graph reasoning with an additional state restriction."
      },
      {
        "title": "Dynamic programming",
        "topics": [
          "Transitions",
          "Feasibility"
        ],
        "evidence": "Mo’s Overheated Printer brings dynamic programming into a binary-search decision."
      },
      {
        "title": "Correctness & complexity",
        "topics": [
          "Oracles",
          "Differential testing",
          "Bounds"
        ],
        "evidence": "Reference implementations, small-case comparisons, and deterministic generated inputs."
      }
    ],
    "observedAt": "2026-11-04",
    "hackerrank": {
      "handle": "Adham0X1Star",
      "url": "https://www.hackerrank.com/profile/Adham0X1Star",
      "badges": [
        {
          "name": "Problem Solving",
          "stars": 6,
          "solved": 95,
          "total": 563
        },
        {
          "name": "C++",
          "stars": 5,
          "solved": 17,
          "total": 44
        },
        {
          "name": "Java",
          "stars": 3,
          "solved": 14,
          "total": 64
        },
        {
          "name": "Python",
          "stars": 5,
          "solved": 115,
          "total": 115
        },
        {
          "name": "30 Days of Code",
          "stars": 5,
          "solved": 30,
          "total": 30
        },
        {
          "name": "10 Days of Statistics",
          "stars": 5,
          "solved": 20,
          "total": 27
        },
        {
          "name": "Sql",
          "stars": 5,
          "solved": 42,
          "total": 58
        },
        {
          "name": "C",
          "stars": 5,
          "solved": 21,
          "total": 25
        }
      ],
      "observedAt": "2026-11-04"
    },
    "topics": [
      {
        "name": "Data Stream",
        "count": 10
      },
      {
        "name": "Game Theory",
        "count": 17
      },
      {
        "name": "Rolling Hash",
        "count": 9
      },
      {
        "name": "Sweep Line",
        "count": 3
      },
      {
        "name": "Backtracking",
        "count": 63
      },
      {
        "name": "Bitmask",
        "count": 11
      },
      {
        "name": "Quickselect",
        "count": 5
      },
      {
        "name": "Dynamic Programming",
        "count": 263
      },
      {
        "name": "Divide and Conquer",
        "count": 44
      },
      {
        "name": "Trie",
        "count": 30
      },
      {
        "name": "Union-Find",
        "count": 50
      },
      {
        "name": "Suffix Array",
        "count": 2
      },
      {
        "name": "Binary Indexed Tree",
        "count": 16
      },
      {
        "name": "Segment Tree",
        "count": 32
      },
      {
        "name": "Monotonic Stack",
        "count": 33
      },
      {
        "name": "Monotonic Queue",
        "count": 9
      },
      {
        "name": "Topological Sort",
        "count": 15
      },
      {
        "name": "Shortest Path",
        "count": 25
      },
      {
        "name": "Tree",
        "count": 100
      },
      {
        "name": "Binary Tree",
        "count": 82
      },
      {
        "name": "Hash Table",
        "count": 385
      },
      {
        "name": "Ordered Set",
        "count": 31
      },
      {
        "name": "Graph Theory",
        "count": 88
      },
      {
        "name": "Greedy",
        "count": 199
      },
      {
        "name": "Binary Search",
        "count": 153
      },
      {
        "name": "Depth-First Search",
        "count": 146
      },
      {
        "name": "Breadth-First Search",
        "count": 145
      },
      {
        "name": "Recursion",
        "count": 31
      },
      {
        "name": "Sliding Window",
        "count": 83
      },
      {
        "name": "Bit Manipulation",
        "count": 126
      },
      {
        "name": "Math",
        "count": 309
      },
      {
        "name": "Randomized",
        "count": 7
      },
      {
        "name": "Design",
        "count": 68
      },
      {
        "name": "Iterator",
        "count": 2
      },
      {
        "name": "Brainteaser",
        "count": 11
      },
      {
        "name": "Database",
        "count": 86
      },
      {
        "name": "Array",
        "count": 979
      },
      {
        "name": "Matrix",
        "count": 142
      },
      {
        "name": "String",
        "count": 380
      },
      {
        "name": "Simulation",
        "count": 107
      },
      {
        "name": "Enumeration",
        "count": 67
      },
      {
        "name": "Sorting",
        "count": 257
      },
      {
        "name": "Stack",
        "count": 85
      },
      {
        "name": "Queue",
        "count": 27
      },
      {
        "name": "Linked List",
        "count": 57
      },
      {
        "name": "Two Pointers",
        "count": 141
      }
    ],
    "languages": [
      {
        "name": "C++",
        "count": 290
      },
      {
        "name": "Java",
        "count": 55
      },
      {
        "name": "MySQL",
        "count": 3
      },
      {
        "name": "C",
        "count": 23
      },
      {
        "name": "C#",
        "count": 1
      },
      {
        "name": "JavaScript",
        "count": 1
      },
      {
        "name": "Go",
        "count": 3
      },
      {
        "name": "Python3",
        "count": 1377
      },
      {
        "name": "Dart",
        "count": 1
      },
      {
        "name": "Pandas",
        "count": 26
      },
      {
        "name": "PostgreSQL",
        "count": 75
      }
    ],
    "ratingHistory": {
      "codeforces": [
        {
          "date": 1742229300000,
          "rating": 484,
          "title": "Educational Codeforces Round 176 (Rated for Div. 2)"
        },
        {
          "date": 1742921400000,
          "rating": 753,
          "title": "Codeforces Round 1013 (Div. 3)"
        },
        {
          "date": 1743698100000,
          "rating": 980,
          "title": "Educational Codeforces Round 177 (Rated for Div. 2)"
        },
        {
          "date": 1744131000000,
          "rating": 1295,
          "title": "Codeforces Round 1016 (Div. 3)"
        },
        {
          "date": 1744566600000,
          "rating": 1356,
          "title": "Codeforces Round 1017 (Div. 4)"
        },
        {
          "date": 1745513400000,
          "rating": 1416,
          "title": "Codeforces Round 1020 (Div. 3)"
        },
        {
          "date": 1746117300000,
          "rating": 1454,
          "title": "Codeforces Round 1022 (Div. 2)"
        },
        {
          "date": 1750523700000,
          "rating": 1491,
          "title": "Codeforces Round 1033 (Div. 2) and CodeNite 2025"
        },
        {
          "date": 1756053300000,
          "rating": 1375,
          "title": "Codeforces Round 1044 (Div. 2)"
        },
        {
          "date": 1756402500000,
          "rating": 1342,
          "title": "Codeforces Round 1046 (Div. 2)"
        },
        {
          "date": 1757954100000,
          "rating": 1326,
          "title": "Educational Codeforces Round 182 (Rated for Div. 2)"
        },
        {
          "date": 1758126900000,
          "rating": 1334,
          "title": "Codeforces Round 1051 (Div. 2)"
        },
        {
          "date": 1766856900000,
          "rating": 1321,
          "title": "Good Bye 2025"
        },
        {
          "date": 1775321400000,
          "rating": 1290,
          "title": "Codeforces Round 1090 (Div. 4)"
        }
      ],
      "leetcode": [
        {
          "date": 1739068200000,
          "rating": 1732.246,
          "title": "Weekly Contest 436"
        },
        {
          "date": 1739629800000,
          "rating": 1648.969,
          "title": "Biweekly Contest 150"
        },
        {
          "date": 1742697000000,
          "rating": 1615.864,
          "title": "Weekly Contest 442"
        },
        {
          "date": 1745721000000,
          "rating": 1560.744,
          "title": "Weekly Contest 447"
        },
        {
          "date": 1746325800000,
          "rating": 1597.284,
          "title": "Weekly Contest 448"
        },
        {
          "date": 1746887400000,
          "rating": 1578.162,
          "title": "Biweekly Contest 156"
        },
        {
          "date": 1747535400000,
          "rating": 1608.225,
          "title": "Weekly Contest 450"
        },
        {
          "date": 1748097000000,
          "rating": 1617.471,
          "title": "Biweekly Contest 157"
        },
        {
          "date": 1749954600000,
          "rating": 1625.198,
          "title": "Weekly Contest 454"
        },
        {
          "date": 1754793000000,
          "rating": 1648.774,
          "title": "Weekly Contest 462"
        },
        {
          "date": 1756002600000,
          "rating": 1651.115,
          "title": "Weekly Contest 464"
        },
        {
          "date": 1756564200000,
          "rating": 1647.302,
          "title": "Biweekly Contest 164"
        },
        {
          "date": 1757817000000,
          "rating": 1667.43,
          "title": "Weekly Contest 467"
        },
        {
          "date": 1760193000000,
          "rating": 1673.6,
          "title": "Biweekly Contest 167"
        },
        {
          "date": 1763821800000,
          "rating": 1675.174,
          "title": "Biweekly Contest 170"
        },
        {
          "date": 1763865000000,
          "rating": 1663.403,
          "title": "Weekly Contest 477"
        },
        {
          "date": 1764469800000,
          "rating": 1638.678,
          "title": "Weekly Contest 478"
        },
        {
          "date": 1765031400000,
          "rating": 1638.706,
          "title": "Biweekly Contest 171"
        },
        {
          "date": 1765074600000,
          "rating": 1648.67,
          "title": "Weekly Contest 479"
        },
        {
          "date": 1765679400000,
          "rating": 1667.703,
          "title": "Weekly Contest 480"
        },
        {
          "date": 1766241000000,
          "rating": 1645.081,
          "title": "Biweekly Contest 172"
        },
        {
          "date": 1766284200000,
          "rating": 1666.349,
          "title": "Weekly Contest 481"
        },
        {
          "date": 1766889000000,
          "rating": 1651.273,
          "title": "Weekly Contest 482"
        },
        {
          "date": 1768098600000,
          "rating": 1662.266,
          "title": "Weekly Contest 484"
        },
        {
          "date": 1768660200000,
          "rating": 1665.002,
          "title": "Biweekly Contest 174"
        },
        {
          "date": 1768703400000,
          "rating": 1639.626,
          "title": "Weekly Contest 485"
        },
        {
          "date": 1769308200000,
          "rating": 1684.164,
          "title": "Weekly Contest 486"
        },
        {
          "date": 1769869800000,
          "rating": 1665.173,
          "title": "Biweekly Contest 175"
        },
        {
          "date": 1769913000000,
          "rating": 1658.413,
          "title": "Weekly Contest 487"
        },
        {
          "date": 1770517800000,
          "rating": 1648.487,
          "title": "Weekly Contest 488"
        },
        {
          "date": 1771079400000,
          "rating": 1638.151,
          "title": "Biweekly Contest 176"
        },
        {
          "date": 1771122600000,
          "rating": 1666.184,
          "title": "Weekly Contest 489"
        },
        {
          "date": 1771727400000,
          "rating": 1660.593,
          "title": "Weekly Contest 490"
        },
        {
          "date": 1772937000000,
          "rating": 1651.966,
          "title": "Weekly Contest 492"
        },
        {
          "date": 1773541800000,
          "rating": 1643.02,
          "title": "Weekly Contest 493"
        },
        {
          "date": 1774146600000,
          "rating": 1632.892,
          "title": "Weekly Contest 494"
        },
        {
          "date": 1775356200000,
          "rating": 1622.717,
          "title": "Weekly Contest 496"
        },
        {
          "date": 1777775400000,
          "rating": 1626.067,
          "title": "Weekly Contest 500"
        },
        {
          "date": 1780194600000,
          "rating": 1649.228,
          "title": "Weekly Contest 504"
        },
        {
          "date": 1782613800000,
          "rating": 1631.058,
          "title": "Weekly Contest 508"
        },
        {
          "date": 1783218600000,
          "rating": 1619.543,
          "title": "Weekly Contest 509"
        },
        {
          "date": 1784428200000,
          "rating": 1671.97,
          "title": "Weekly Contest 511"
        },
        {
          "date": 1785637800000,
          "rating": 1710.665,
          "title": "Weekly Contest 513"
        },
        {
          "date": 1786242600000,
          "rating": 1724.845,
          "title": "Weekly Contest 514"
        },
        {
          "date": 1792895400000,
          "rating": 1745.122,
          "title": "Weekly Contest 525"
        }
      ]
    },
    "badges": [
      {
        "name": "500 Days Badge",
        "sourceIcon": "https://assets.leetcode.com/static_assets/marketing/lg500.png",
        "image": "assets/badges/leetcode-0.png"
      },
      {
        "name": "365 Days Badge",
        "sourceIcon": "https://assets.leetcode.com/static_assets/marketing/lg365.png",
        "image": "assets/badges/leetcode-1.png"
      },
      {
        "name": "Annual Badge 2026",
        "sourceIcon": "https://assets.leetcode.com/static_assets/others/2026_1080_1080.png",
        "image": "assets/badges/leetcode-2.png"
      },
      {
        "name": "LeetCode 75",
        "sourceIcon": "https://assets.leetcode.com/static_assets/others/LeetCode_75.png",
        "image": "assets/badges/leetcode-3.png"
      },
      {
        "name": "Top Interview 150",
        "sourceIcon": "https://assets.leetcode.com/static_assets/others/Top_100_Liked-1.png",
        "image": "assets/badges/leetcode-4.png"
      },
      {
        "name": "Top 100 Liked",
        "sourceIcon": "https://assets.leetcode.com/static_assets/others/Top_100_Liked.png",
        "image": "assets/badges/leetcode-5.png"
      },
      {
        "name": "Top SQL 50",
        "sourceIcon": "https://assets.leetcode.com/static_assets/others/Top_SQL_50.png",
        "image": "assets/badges/leetcode-6.png"
      },
      {
        "name": "Introduction to Pandas",
        "sourceIcon": "https://assets.leetcode.com/static_assets/others/Introduction_to_Pandas_Badge.png",
        "image": "assets/badges/leetcode-7.png"
      }
    ],
    "achievements": [
      {
        "title": "ECPC 2026 Finalist",
        "value": "Finalist",
        "unit": "Egyptian Collegiate Programming Contest",
        "description": "Finalist with Twinsszi plus plus. ECPC is Egypt’s national university programming contest and a qualifier for ACPC.",
        "url": "https://acpcsb.acpc.global/ECPC2026/official_ECPC.html",
        "icon": "trophy",
        "source": "Confirmed by Adham, 2026-11-04",
        "news": "https://www.alwafd.news/5943531"
      },
      {
        "title": "MetaCoder 2026",
        "value": "Rank 1",
        "unit": "Medalist / 1st across the university",
        "description": "University-wide first place with Twinsszi++. The faculty announcement lists the team as PlusPlusTwinsszi, among more than 60 participating teams.",
        "url": "https://www.meta-coder.dev/",
        "icon": "trophy",
        "source": "User-confirmed team alias and university scope; official faculty Facebook announcement verified 2026-11-04",
        "eventScope": "University overall",
        "news": "https://www.facebook.com/permalink.php?story_fbid=pfbid0UTbt2Zc9XmqqmfFp9PkGkjiYxMeskXrzNyZ99VQVos8Ah5TdyCybuTsCnyymA69Ul&id=61559504129637",
        "officialTeamLabel": "PlusPlusTwinsszi"
      },
      {
        "title": "Accepted LeetCode contribution",
        "value": "100",
        "unit": "LeetCoins awarded",
        "description": "A missing-testcase report for Rank Teams by Votes was accepted and used to improve the problem.",
        "url": "https://github.com/LeetCode-Feedback/LeetCode-Feedback/issues/33891",
        "icon": "check"
      },
      {
        "title": "Codeforces contest placement",
        "value": "#423",
        "unit": "Round 1016 (Div. 3)",
        "description": "Best placement in the returned rated contest history.",
        "url": "https://codeforces.com/contest/2093",
        "icon": "trophy"
      },
      {
        "title": "Consistency in practice",
        "value": "500",
        "unit": "Days Badge on LeetCode",
        "description": "The 500 Days Badge is part of a collection of 40 earned LeetCode badges.",
        "url": "https://leetcode.com/u/Adham0X1Star/",
        "icon": "calendar"
      },
      {
        "title": "VoidHub problem contributions",
        "value": "+20",
        "unit": "problems on VoidHub",
        "description": "More than 20 problems on VoidHub, including two original problems authored for the platform.",
        "url": "https://voidhub.co/problems?collection=voidhub",
        "icon": "code",
        "source": "User-confirmed count; portfolio records two authored originals."
      }
    ],
    "sources": [
      {
        "name": "LeetCode profile",
        "url": "https://leetcode.com/u/Adham0X1Star/"
      },
      {
        "name": "Codeforces profile",
        "url": "https://codeforces.com/profile/AdhamAfterMidnight"
      },
      {
        "name": "HackerRank profile",
        "url": "https://www.hackerrank.com/profile/Adham0X1Star"
      },
      {
        "name": "Accepted contribution",
        "url": "https://github.com/LeetCode-Feedback/LeetCode-Feedback/issues/33891"
      },
      {
        "name": "MetaCoder faculty announcement",
        "url": "https://www.facebook.com/permalink.php?story_fbid=pfbid0UTbt2Zc9XmqqmfFp9PkGkjiYxMeskXrzNyZ99VQVos8Ah5TdyCybuTsCnyymA69Ul&id=61559504129637"
      },
      {
        "name": "ECPC finalist coverage",
        "url": "https://www.alwafd.news/5943531"
      }
    ],
    "ecpcDefinition": {
      "text": "The Egyptian Collegiate Programming Contest (ECPC) is Egypt’s national university programming competition. Teams of three solve algorithmic problems under ICPC rules, and the highest-ranking teams qualify for ACPC.",
      "url": "https://www.aast.edu/en/centers/ric/contenttemp.php?page_id=41100066"
    }
  }
};
