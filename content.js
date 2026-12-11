/* ==========================================================================
   PORTFOLIO CONTENT  —  this is the only file you need to edit to add text.

   HOW TO ADD A MISSING DRAFT
   1. Find the piece below (e.g. "Language & Literacy Narrative").
   2. Inside its `drafts` list, find the draft marked  pending: true.
   3. Replace that draft with the pattern shown in the Synthesis Essay:
        {
          label: "FIRST DRAFT", btn: "FIRST DRAFT",
          byline: ["Rafiu Moynul  Date", "Sonja Whipp", "Freshman Composition"],
          docTitle: "Your Essay Title",
          paragraphs: [ `Paragraph one...`, `Paragraph two...` ]
        }
      Use backticks ( ` ) around each paragraph so quotes and apostrophes
      never break the file.
   ========================================================================== */

const PORTFOLIO = {
    owner: "Rafiu Moynul",
    course: "Freshman Composition",
    instructor: "Sonja Whipp",
    presentationUrl: "https://rafirx.github.io/Eng101presentation/",

    pieces: [

        /* ------------------------------------------------------------------
           01  WELCOME PAGE
           ------------------------------------------------------------------ */
        {
            id: "welcome",
            short: "Welcome Page",
            title: "WELCOME // PAGE",
            badge: { icon: "fa-solid fa-door-open", text: "START HERE" },
            tagline: "An introduction to this portfolio and what you will find inside.",
            status: "REQUIRED",
            info: "Introduction",
            type: "WELCOME",
            desc: "A short welcome to my Freshman Composition portfolio, explaining what each piece shows and how to explore the collection.",
            about: "This page introduces the portfolio, lists the pieces inside it, and explains how the drafts are organized so a reader can follow my work from start to finish.",
            skills: ["Web Publishing", "Audience Awareness"],
            skillKeys: ["publishing"],
            highlights: [
                "Lists every piece in the portfolio in one place.",
                "Explains how to open each piece and its drafts.",
                "Written for a reader who is new to my work."
            ],
            svg: `<svg class="card-svg" viewBox="0 0 100 100"><path d="M30 80 V46 A20 20 0 0 1 70 46 V80 Z" stroke="rgba(0,242,254,0.35)" stroke-width="1.5" fill="none"/><path d="M18 80 H82" stroke="rgba(255,255,255,0.2)" stroke-width="1.5"/><path d="M50 30 V80" stroke="rgba(0,242,254,0.2)" stroke-width="1"/><circle cx="60" cy="62" r="3.5" fill="#00f2fe" class="svg-glow-dot"/></svg>`,
            drafts: [
                {
                    label: "WELCOME", btn: "WELCOME PAGE",
                    byline: [],
                    docTitle: "Welcome to My Portfolio",
                    paragraphs: [
                        `Welcome, and thank you for stopping by my Freshman Composition portfolio.`,
                        `My name is Rafiu Moynul, and this portfolio brings together the writing I completed in Sonja Whipp’s Freshman Composition course. Each piece shows a different side of what I practiced this semester: telling a personal story, analyzing how an author persuades, and pulling several sources into one argument.`,
                        `Inside you will find my Language & Literacy Narrative, my Synthesis Essay, a rhetorical summary of Amy Tan’s “Mother Tongue,” my Translation 1 presentation, and a self-assessment of my growth as a writer. For the narrative and the synthesis essay, I include both my first and last drafts so you can see how my thinking changed through revision.`,
                        `Scroll to turn the orbit, select a card to see a short description, and choose a button to read the full piece. Thanks for reading.`
                    ]
                }
            ]
        },

        /* ------------------------------------------------------------------
           02  LANGUAGE & LITERACY NARRATIVE   (drafts still needed)
           ------------------------------------------------------------------ */
        {
            id: "narrative",
            short: "Language & Literacy Narrative",
            title: "LITERACY // NARRATIVE",
            badge: { icon: "fa-solid fa-pen-nib", text: "NARRATIVE" },
            tagline: "A personal narrative about the languages and literacies that shaped me.",
            status: "REQUIRED",
            info: "1st & last drafts",
            type: "NARRATIVE",
            desc: "My Language & Literacy Narrative: a personal story about how language and literacy shaped the way I read, write, and communicate.",
            about: "This piece is a first-person narrative. Reading the first and last drafts side by side shows how the story changed through revision.",
            skills: ["Narrative Writing", "Revision", "Reflection"],
            skillKeys: ["narrative", "revision", "reflection"],
            highlights: [
                "Personal narrative drawn from my own language and literacy experiences.",
                "First and last drafts included to show growth through revision."
            ],
            svg: `<svg class="card-svg" viewBox="0 0 100 100"><path d="M24 30 H76" stroke="rgba(243,85,218,0.35)" stroke-width="1.5"/><path d="M24 44 H66" stroke="rgba(243,85,218,0.25)" stroke-width="1.5"/><path d="M24 58 H72" stroke="rgba(243,85,218,0.25)" stroke-width="1.5"/><path d="M24 72 H48" stroke="rgba(243,85,218,0.2)" stroke-width="1.5"/><circle cx="58" cy="72" r="4" fill="#f355da" class="svg-glow-dot"/></svg>`,
            drafts: [
                { label: "FIRST DRAFT", btn: "FIRST DRAFT", pending: true },
                { label: "FINAL DRAFT", btn: "FINAL DRAFT", pending: true }
            ]
        },

        /* ------------------------------------------------------------------
           03  SYNTHESIS ESSAY
           NOTE: the essay below is the version you uploaded (dated 17 Nov 2026).
           It is placed in the FINAL DRAFT slot. Move it if it is actually your
           first draft, and paste the other version into the pending slot.
           ------------------------------------------------------------------ */
        {
            id: "synthesis",
            short: "Synthesis Essay",
            title: "SYNTHESIS // ESSAY",
            badge: { icon: "fa-solid fa-layer-group", text: "ARGUMENT" },
            tagline: "Public fear, media framing, and the real state of AI safety.",
            status: "REQUIRED",
            info: "1st & last drafts",
            type: "ESSAY",
            desc: "Bridging Divide: The Public Perception, Media Framing and AI Safety. An essay arguing that public fear of AI comes from sensationalized coverage and a lack of transparency, while current safety measures and regulation still leave real risks.",
            about: "The essay synthesizes research on media framing, expert communication, public opinion, and industry safety work to argue that public concern is neither pure panic nor fully answered by today’s safeguards.",
            skills: ["Synthesis", "Source Integration", "Argument", "In-text Citation"],
            skillKeys: ["synthesis", "thesis", "sources", "citation", "revision"],
            highlights: [
                "Connects Kim and Jung on media framing with Neri and Cozman on expert communication.",
                "Uses Pew Research Center data to compare public and expert views.",
                "Weighs Anthropic and OpenAI safety claims against their own stated limits.",
                "Concludes that transparency works better than dismissing public concern as panic."
            ],
            svg: `<svg class="card-svg" viewBox="0 0 100 100"><path d="M18 28 L50 50" stroke="rgba(0,242,254,0.35)" stroke-width="1.5"/><path d="M18 50 L50 50" stroke="rgba(243,85,218,0.35)" stroke-width="1.5"/><path d="M18 72 L50 50" stroke="rgba(0,242,254,0.35)" stroke-width="1.5"/><path d="M50 50 H82" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/><circle cx="18" cy="28" r="3" fill="#00f2fe"/><circle cx="18" cy="50" r="3" fill="#f355da"/><circle cx="18" cy="72" r="3" fill="#00f2fe"/><circle cx="50" cy="50" r="6" fill="#00f2fe" class="svg-glow-dot"/></svg>`,
            drafts: [
                { label: "FIRST DRAFT", btn: "FIRST DRAFT", pending: true },
                {
                    label: "FINAL DRAFT", btn: "FINAL DRAFT",
                    byline: ["Rafiu Moynul   17 November 2026", "Sonja Whipp", "Freshman Composition"],
                    docTitle: "Bridging Divide: The Public Perception, Media Framing and AI Safety",
                    paragraphs: [
                        `Many people think that artificial intelligence is rapidly becoming a threat to human existence, mainly due to alarming headlines and pop culture narratives. On the other hand, developers and researchers assure that strict safety mechanics are being built into these new systems. Some view anxiety as an overreaction to science fiction, and some others argue that these fears are from the uncertainty of the fast-growing technology. Public fear of AI is due to sensationalized media coverage and because of the absence of transparency, current safety measures and regulations are not enough to fully eliminate the real-world risks, meaning society must balance between fake and actual facts.`,

                        `A common theme in the work of Kim and Jung, Neri and Cozman and the Pew Research Center is that public perception of artificial intelligence is different from how experts show technological risks. Kim and Jung show that in public discussions generative AI shifted from being celebrated as an innovation to being framed as a major threat because media act as "amplification stations" that makes the idea of danger a superior threat with signals such as misinformation and the lack of accountability (Kim and Jung). Additionally, Neri and Cozman explore how scientific experts directly influence the public fears, arguing that public anxiety often centers on threats because technical communities fail to communicate the risks (Neri and Cozman). Recent research by the Pew Research Center reinforces these claims, showing that 56% of AI experts believe AI will have a positive impact on the United States over the next two decades, only 17% of U.S. adults share that optimism, with 51% of the public saying they are more concerned than excited (Pew Research Center). By connecting Kim and Jung’s argument about media framing with Neri and Cozman’s perspective on expert communication we can see that public fear isn’t entirely irrational, but it is actually a response to all the misinformation with the headlines filling the void that experts left with unclear reasonings.`,

                        `While the public often worries about apocalyptic scenarios, Industry researchers show that many safety protocols are being developed, even though challenges still remain a thing. According to both Anthropic and OpenAI, the leading AI developers are trying to implement safety measures and finding techniques to keep advanced models under human control. In "Core Views on AI Safety," Anthropic says that they are pursuing an approach including oversight, and testing for failure to make sure systems remain helpful, honest, and harmless (Anthropic). Similarly, OpenAI’s GPT-4 System Card learns from human feedback and it is designed to prevent the model from generating harmful content or assisting with dangerous tasks (OpenAI). However, Anthropic says that "no one knows how to train very powerful AI systems to be robustly helpful, honest, and harmless," this shows us that competitive races between different companies or nations could potentially put pressure on labs into deploying the unreliable systems before the safety standards are met (Anthropic). This matters because technical protections are still being upgraded along with the evolution of these AI models whose capabilities are still on the rise and treating current safeties as complete protection will still leave real-world threats. In other words, while guardrails are trying to reduce misuse, experts still admit that these protections are not complete but a work in progress and cannot guarantee safety as models scale.`,

                        `Public fear of AI is not only a product of media panic, because it overlooks the gaps shown by both the public and AI specialists. The Pew Research Center indicates an important point, roughly six in ten U.S. adults (62%) and over half of surveyed AI experts (53%) express no confidence that the government will regulate AI effectively, while majorities in both groups worry that more regulation will not go far enough rather than go too far (Pew Research Center). Furthermore, Anthropic argues that companies must make commitments and allow independent organizations to evaluate model safety rather than relying on internal promises (Anthropic). These conclusions add to the argument that public skepticism is justified. Even though pop culture exaggerates the machine taking over the world, the underlying concern that powerful tools are being deployed faster than rules can contain them aligns closely with the warnings of safety.`,

                        `Understanding the relationship between public fear and actual AI safety measures is important because this impacts how society regulates the new technologies and helps build trust between developers and everyday users. Together, the perspectives reveal an understanding of the AI debate, media framing and poor communication can change how people see risks, and technical research proves that the technology still carries vulnerabilities. By showing that the public anxiety is from both miscommunication and the gaps in oversight. Policymakers and researchers could develop a more effective solution for transparency rather than dismissing public concerns as panic.`
                    ]
                }
            ]
        },

        /* ------------------------------------------------------------------
           04  RHETORICAL SUMMARY  (optional piece)
           ------------------------------------------------------------------ */
        {
            id: "rhetorical",
            short: "Rhetorical Summary",
            title: "RHETORICAL // SUMMARY",
            badge: { icon: "fa-solid fa-magnifying-glass", text: "OPTIONAL" },
            tagline: "How Amy Tan builds her argument in “Mother Tongue.”",
            status: "OPTIONAL",
            info: "Dec 1, 2026",
            type: "SUMMARY",
            desc: "A rhetorical summary of Amy Tan’s essay “Mother Tongue,” covering her audience, her credibility, her argument, and how the essay moves from shame to resolution.",
            about: "The summary follows Tan’s essay in three parts (opening, middle, and final section) and explains how each part supports her claim that her mother’s English is a complete language.",
            skills: ["Rhetorical Analysis", "Summary", "Audience & Purpose"],
            skillKeys: ["analysis", "thesis"],
            highlights: [
                "Identifies Tan’s audience, credibility, and central claim.",
                "Traces the structure from the opening to the final section.",
                "Explains how the stockbroker and hospital scenes compare two voices.",
                "Ends on Tan’s mother’s response, “So easy to read.”"
            ],
            svg: `<svg class="card-svg" viewBox="0 0 100 100"><circle cx="43" cy="43" r="20" stroke="rgba(0,242,254,0.4)" stroke-width="1.5" fill="none"/><path d="M58 58 L78 78" stroke="rgba(243,85,218,0.45)" stroke-width="2.5" stroke-linecap="round"/><path d="M32 40 H54 M32 47 H48" stroke="rgba(255,255,255,0.25)" stroke-width="1.2"/><circle cx="43" cy="43" r="3" fill="#00f2fe" class="svg-glow-dot"/></svg>`,
            drafts: [
                {
                    label: "SUMMARY", btn: "SUMMARY",
                    byline: ["Rafiu Moynul   December 1st, 2026", "Sonja Whipp", "Freshman Composition"],
                    docTitle: "",
                    paragraphs: [
                        `“Mother Tongue", a personal essay published in The Threepenny Review, Amy Tan, a Chinese American novelist, discusses for a general literary audience that do not know how language works in immigrant families. Tan’s response is based on two moments, one is noticing the different “Englishes” she used when her mother attends one of his talks and when she is asked why so few Asian Americans appear in American Literature. Tan shows her credibility through identifying herself as a writer rather than a scholar, which shows that she is offering a personal experience not expert research. Her argument is that her mother’s English is often labeled as “broken” or “Limited” however it is a complete language. She also argues that judging this English shapes how immigrant speakers are being treated and how their children are guided in school.`,

                        `Tan organized her essay mainly as a series of examples that supports her claim that moves from shame to resolution. In the opening, Tan introduced the problem by contrasting the formal English of her talk with the “family English” she used at home. She illustrates the family’s English by giving a transcript of her mother’s speech and that her husband does not notice the difference and the switch in her words. Tan then challenges the idea that her mother’s English indicates how well she thinks, showing that her mother does read Forbes reports and talks to her stockbroker every day. Since tan shows her mother’s speech first, readers hear the language and form their own ideas, before Tan breaks it down.`,

                        `In the middle section, Tan supports her claim that “Limited” English will limit the person who speaks it and follows by presenting two scenes in which she speaks for her mother. In both the Stockbroker call and the Hospital visit due to her mother’s English the concerns get dismissed until Tan intervenes to speak the “Perfect English”. Tan, by placing the same message in two voices lets readers compare how each one is valued. She then follows up and extends the claim to education and shows how standardized test questions, like finishing sentences and matching word pairs, it’s not the same as she thought they would be, because she expresses and thinks in images. Tan also mentions surveys that indicate Asian American students are better in Math than in English, this let her suggest that maybe other students are also pushed away from English the same way she was. This illustrates that the problem is not only in her family but it affects everyone whether students or not it’s not different.`,

                        `In the final section, Tan indicates the resolution of the problems she showcases how she moved past the idea that she was not good at English. She switched from premed to English and began freelancing right after someone told her that her writing was her worst skill. Her first attempt was writing a fiction with all fancy words to show she mastered “proper English”. However after imagining that her mother was the reader she started writing in the English she grew up with. Tan ends by quoting her mother’s response to the book “So easy to read”, which lets the person who was judged from the beginning decide whether Tan’s writing succeeded which brings the essay back to the family language where it all began.`
                    ]
                }
            ]
        },

        /* ------------------------------------------------------------------
           05  TRANSLATION 1  (embedded presentation)
           ------------------------------------------------------------------ */
        {
            id: "translation",
            short: "Translation 1",
            title: "TRANSLATION // 01",
            badge: { icon: "fa-solid fa-language", text: "MULTIMODAL" },
            tagline: "The Bridge: my translation game, embedded right here.",
            status: "REQUIRED",
            info: "Embedded presentation",
            type: "MULTIMODAL",
            desc: "The Bridge – Translation Game: my multimodal presentation for Translation 1, published as a website on GitHub Pages and embedded in this portfolio.",
            about: "Instead of a separate page, the presentation loads inside this portfolio. Use the full-screen button on the right, or open it in a new tab for the best view.",
            skills: ["Multimodal Design", "Translation", "Web Publishing"],
            skillKeys: ["multimodal", "publishing"],
            highlights: [
                "Multimodal presentation built and published as a website.",
                "Embedded in the portfolio, not added as a separate page.",
                "Opens in a new tab for the full-screen experience."
            ],
            svg: `<svg class="card-svg" viewBox="0 0 100 100"><circle cx="38" cy="50" r="22" stroke="rgba(0,242,254,0.4)" stroke-width="1.5" fill="none"/><circle cx="62" cy="50" r="22" stroke="rgba(243,85,218,0.4)" stroke-width="1.5" fill="none"/><path d="M42 50 H58 M53 45 L58 50 L53 55" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="50" r="3" fill="#00f2fe" class="svg-glow-dot"/></svg>`,
            embed: { url: "https://rafirx.github.io/Eng101presentation/", title: "The Bridge – Translation Game" },
            drafts: []
        },

        /* ------------------------------------------------------------------
           06  SELF-ASSESSMENT PAGE   (text still needed)
           ------------------------------------------------------------------ */
        {
            id: "self-assessment",
            short: "Self-Assessment",
            title: "SELF // ASSESSMENT",
            badge: { icon: "fa-solid fa-clipboard-check", text: "REFLECTION" },
            tagline: "Looking back at my growth as a writer this semester.",
            status: "REQUIRED",
            info: "Reflection",
            type: "REFLECTION",
            desc: "My self-assessment: a reflection on how my writing grew this semester, with evidence from the pieces in this portfolio.",
            about: "This page connects what I learned to specific examples from my drafts, essays, and presentation.",
            skills: ["Reflection", "Evidence from Drafts"],
            skillKeys: ["reflection", "revision"],
            highlights: [
                "Reflects on my growth as a writer this semester.",
                "Points to examples from the other pieces in this portfolio."
            ],
            svg: `<svg class="card-svg" viewBox="0 0 100 100"><rect x="26" y="26" width="48" height="48" rx="8" stroke="rgba(243,85,218,0.3)" stroke-width="1.5" fill="none"/><path d="M36 42 L41 47 L50 36" stroke="#00f2fe" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M56 42 H66" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/><path d="M36 60 L41 65 L50 54" stroke="#00f2fe" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/><path d="M56 60 H66" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/></svg>`,
            drafts: [
                { label: "SELF-ASSESSMENT", btn: "SELF-ASSESSMENT", pending: true }
            ]
        }
    ]
};