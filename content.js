/* ==========================================================================
   PORTFOLIO CONTENT  —  this is the only file you need to edit to add text.

   HOW TO ADD OR CHANGE A DRAFT
   1. Find the piece below (e.g. "Synthesis Essay").
   2. Inside its `drafts` list, find the draft you want to change
      (a draft marked  pending: true  has not been added yet).
   3. Use this pattern:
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
           02  LANGUAGE & LITERACY NARRATIVE   
           ------------------------------------------------------------------ */
        {
            id: "narrative",
            short: "Language & Literacy Narrative",
            title: "LITERACY // NARRATIVE",
            badge: { icon: "fa-solid fa-pen-nib", text: "NARRATIVE" },
            tagline: "Translating for my family at a hospital, and the bridge it made me.",
            status: "REQUIRED",
            info: "1st & last drafts",
            type: "NARRATIVE",
            desc: "Different Worlds Connected By One Bridge: a personal narrative about translating for my mom and little brother at a U.S. hospital, and how it echoed translating for my parents in Italy.",
            about: "The narrative moves from a tense hospital waiting room to the moment I became the bridge between a doctor and my mother. The first and last drafts show how revision added inner thoughts, feelings, and clearer dialogue.",
            skills: ["Narrative Writing", "Revision", "Reflection"],
            skillKeys: ["narrative", "revision", "reflection"],
            highlights: [
                "Builds the scene with sensory detail: the hand-sanitizer smell, the small room, the sound of typing.",
                "Connects a hospital visit in the U.S. to translating at a mercato in Italy.",
                "Revision added inner thoughts, relief, and separated dialogue lines.",
                "Ends on trust and love in immigrant families, not just words."
            ],
            svg: `<svg class="card-svg" viewBox="0 0 100 100"><path d="M24 30 H76" stroke="rgba(243,85,218,0.35)" stroke-width="1.5"/><path d="M24 44 H66" stroke="rgba(243,85,218,0.25)" stroke-width="1.5"/><path d="M24 58 H72" stroke="rgba(243,85,218,0.25)" stroke-width="1.5"/><path d="M24 72 H48" stroke="rgba(243,85,218,0.2)" stroke-width="1.5"/><circle cx="58" cy="72" r="4" fill="#f355da" class="svg-glow-dot"/></svg>`,
            drafts: [
                {
                    label: "FIRST DRAFT", btn: "FIRST DRAFT",
                    byline: [],
                    docTitle: "Different Worlds Connected By One Bridge",
                    paragraphs: [
                        `January 20th, 2023, was it a cold friday, or was it only the hospital’s waiting room?, I am not sure… . I remember a pungent smell like hand sanitizer filling the room. My mom, me and my little brother patiently waited for our last name to be called. Just like a normal teenager I was mindlessly scrolling through social media completely immersed in my own world. We were all tense, our first time going to a hospital in this country. (we recently moved to the US). “Moynul…” called the nurse that echoed in the large room, we stood up and followed as she guided us inside. The smallness of the room caught my eye, and the nurse who brought us in filled us with questions. At the question “What brought you guys here today?” My mom stared at me with a confused look trying to tell me something, I looked at my mom and looked back at the nurse and started explaining to her about my little brother’s sickness. “Does your brother have any allergies or any issues?” She follows up. I looked at my mom and translated what the nurse was asking, “No,” said my mom, as the sound of typing echoed in the small silent room. The door makes a creaky noise, and the lead doctor enters the room as he respectfully greets us and scouts to understand the situation. I respond to many different questions as I translate my mom. He quietly checks my little brother and tells me what we need to do, which I translate in Bangla for my mother.`,

                        `In that instant, I didn’t feel like her child anymore but a bridge, something that was holding two ends of the conversation flowing smoothly, connecting two different worlds together. My voice felt very steady and older than usual. I noticed that the doctor looked at me for confirmation instead of my mother, trusting that I would do a good job, and I did.`,

                        `While we were walking out of the hospital, my mom looked at me and said, “Bhalo e to english paro”, In a way it means praising my english speaking skills, it felt very rewarding. I did not feel like this for a while I can say because when we were in Italy I used to translate for them until my parents learned Italian, this was a very nostalgic moment for me, once again my mom relied on me. When I was little in Italy, in the local mercato, I used my Italian skills to translate words in Bangla for my parents to understand. This reminded me language isn’t something that you keep to yourself but it is something you use for others in need. Learning different languages helps me and others with daily tasks. I am grateful to know 5 different languages.`,

                        `This moment feels meaningful because it wasn’t the first time I had to get into a role of bridging different words together, this reminded me of when I was in Italy with my parents and they weren’t yet able to speak Italian and I became their voice there too. Realizing the pattern repeating in this new country in a new language it made me understand that this was part of who I am always trying to help whoever is in need of help. This also changed me because I stopped seeing translating as a task but something I was trusted with, something very important to my family’s comfort and safety. This also shows how much my identity is tied to being a connector, the one who moves freely between languages, cultures and differences, making sure no one is left behind. I think many immigrant families’ children would relate to me, because so many of us were forced to grow up faster than we’re supposed to, carrying responsibilities at a young age, for the comfort and love for our families. This is not only about words, but about the deep trust, and love for our families that holds us together in unfamiliar places.`,

                        { note: `Next step: Add more emotions and tell more about how I feel.` }
                    ]
                },
                {
                    label: "FINAL DRAFT", btn: "FINAL DRAFT",
                    byline: ["Rafiu Moynul   December 1st, 2026", "Sonja Whipp", "Freshman Composition"],
                    docTitle: "Different Worlds Connected By One Bridge",
                    paragraphs: [
                        `January 20th, 2023, was it a cold friday, or was it only the hospital’s waiting room?, I am not sure. I remember a pungent smell like hand sanitizer filling the room while my mom, me and my little brother patiently waited for our last name to be called. Just like a normal teenager I was mindlessly scrolling through social media completely immersed in my own world. We were all tense, our first time going to a hospital in this country. (we recently moved to the US). “Moynul…” called the nurse. Her voice echoed in the large room, and we stood up and followed her inside.`,

                        `The smallness of the room caught my eye, and the nurse filled us with questions. “What brought you guys here today?” she asked, My mom stared at me with a confused look trying to tell me something, I looked at my mom and looked back at the nurse and started explaining to her about my little brother’s sickness. “Does your brother have any allergies or any issues?” She follows up. I looked at my mom and translated what the nurse was asking, “No,” said my mom, as the sound of typing echoed in the small silent room. The door cracked, and the lead doctor entered, respectfully greeting us as he tried to understand what was happening. I answered all the questions as I translated for my mom, careful to not miss any details. He quietly checked my little brother and told me what we needed to do, which I translated into Bangla for my mother.`,

                        `In that instant, I didn’t feel like her child anymore but a bridge, something holding two ends of a conversation flowing smoothly, connecting two different worlds together. My voice felt very steady and older than usual. “Don’t slip up, they are relying on me.” I noticed that the doctor looked at me for confirmation instead of my mother, trusting that I would do a good job, and I did. I felt a small wave of relief when the visit wrapped up and my little brother was taken care of.`,

                        `While we were walking out of the hospital, my mom looked at me and said, “Bhalo e to english paro”, praising my English. Hearing those words felt deeply rewarding. I hadn't felt that way in a while. Back in Italy I used to translate for my parents until they learned Italian, and a wave of nostalgic memories resurfaced as my mom relied on me once again. When I was little in Italy, in the local mercato, I used my Italian skills to translate words in Bangla for my parents to understand. Some roles never really disappear; they just shift into a new language. This reminded me language isn’t something that you keep to yourself but it is something you use for others in need. Learning different languages helps me and others with daily tasks. I am grateful to know 5 different languages.`,

                        `This moment feels meaningful because it wasn’t the first time I had to get into a role of bridging different words together, this reminded me of when I was in Italy with my parents and they weren’t yet able to speak Italian and I became their voice there too. Realizing the pattern repeating in this new country in a new language it made me understand that this was part of who I am always trying to help whoever is in need of help. This also changed me because I stopped seeing translating as a task but something I was trusted with, something very important to my family’s comfort and safety. This also shows how much my identity is tied to being a connector, the one who moves freely between languages, cultures and differences, making sure no one is left behind. I think many immigrant families’ children would relate to me, because so many of us were forced to grow up faster than we’re supposed to, carrying responsibilities at a young age, for the comfort and love for our families. This is not only about words, but about the deep trust, and love for our families that holds us together in unfamiliar places.`
                    ]
                }
            ]
        },

        /* ------------------------------------------------------------------
           03  SYNTHESIS ESSAY
           FIRST DRAFT = "Bridging the Divide" (headed sections).
           FINAL DRAFT = the version dated 17 November 2026.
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
                {
                    label: "FIRST DRAFT", btn: "FIRST DRAFT",
                    byline: [],
                    docTitle: "Bridging the Divide: Public Perception, Media Framing, and the Reality of AI Safety",
                    paragraphs: [
                        { heading: "Introduction" },
                        `Many people think that artificial intelligence is rapidly going toward an uncontrollable uprising that is a threat to human existence, mainly due to alarming headlines and pop culture narratives. On the other hand, developers and researchers do assure the public that strict safety mechanisms are already being built into these systems. While some observers view public anxiety as an overreaction to science fiction, others argue that these fears reflect genuine uncertainty about how fast technology is changing. Although I think that public fear of AI is frequently amplified by sensationalized media coverage and because of the absence of technical transparency, I still maintain that current safety measures and regulatory frameworks are not enough to fully eliminate real-world risks, meaning society must balance skepticism with actual facts rather than dismissing public concern entirely.`,

                        { heading: "Body Paragraph 1" },
                        `A common theme in the work of Kim and Jung, Neri and Cozman, and the Pew Research Center is that public perception of artificial intelligence differs from how experts evaluate technological risk. Kim and Jung demonstrate that in public discussions generative AI shifted from being celebrated as an innovation to being framed as a major societal threat largely because media act as "amplification stations" that enlarge the idea of danger signals such as disinformation and lack of accountability (Kim and Jung). Extending the ideas of Kim and Jung, Neri and Cozman explore how scientific experts directly influence these public fears arguing that public anxiety often centers on threats because technical communities fail to clearly communicate the risks to lay audiences (Neri and Cozman). Recent research by the Pew Research Center reinforces these claims, showing that while 56% of AI experts believe AI will have a positive impact on the United States over the next two decades, only 17% of U.S. adults share that optimism, with 51% of the public saying they are more concerned than excited (Pew Research Center). By connecting Kim and Jung’s argument about media framing with Neri and Cozman’s perspective on expert communication we can view that public fear is not entirely irrational; rather it is a predictable response to an misinformation where sensational headlines fill the void left by unclear expert messaging.`,

                        { heading: "Body Paragraph 2" },
                        `While the public often worries about apocalyptic scenarios, industry researchers emphasize that technical safety protocols are actively being developed, even though major challenges remain. According to both Anthropic and OpenAI, leading AI developers are implementing structured safety evaluations and training techniques to keep advanced models under human control. In "Core Views on AI Safety," Anthropic states that they are pursuing an empirically driven approach like including mechanistic interpretability, scalable oversight, and testing for dangerous failure modes to ensure systems remain helpful, honest, and harmless (Anthropic). Similarly, OpenAI’s GPT-4 System Card documents pre-deployment and reinforcement learning from human feedback designed to prevent the model from generating harmful content or assisting with dangerous tasks (OpenAI). However, Anthropic says that "no one knows how to train very powerful AI systems to be robustly helpful, honest, and harmless," warning that competitive races between corporations or nations could pressure labs into deploying untrustworthy systems before safety standards are met (Anthropic). In other words, while technical guardrails do exist and actively reduce everyday misuse, experts themselves admit that these protections are still a work in progress and cannot guarantee absolute safety as models scale.`,

                        { heading: "Body Paragraph 3" },
                        `I disagree with the view that public fear of AI is simply a product of media panic, because doing so overlooks the legitimate governance gaps acknowledged by both the public and AI specialists. The Pew Research Center highlights an important point about regulation: roughly six-in-ten U.S. adults (62%) and over half of surveyed AI experts (53%) express little to no confidence that the government will regulate AI effectively, while majorities in both groups worry more that regulation will not go far enough rather than go too far (Pew Research Center). Furthermore, Anthropic argues that companies must make externally legible commitments and allow independent organizations to evaluate model safety rather than relying solely on internal promises (Anthropic). These conclusions add weight to the argument that public skepticism is justified. Even though pop culture exaggerates the timeline of a machine takeover, the underlying concern that powerful tools are being deployed faster than rules can contain them aligns closely with the warnings of safety researchers themselves.`,

                        { heading: "Conclusion" },
                        `Understanding the relationship between public fear and actual AI safety measures is crucial because it impacts how society regulates emerging technologies and builds trust between developers and everyday users. Together, these perspectives reveal a more nuanced understanding of the AI debate: media framing and poor communication certainly distort how people perceive risk, yet technical safety research proves that the technology still carries unresolved vulnerabilities. By recognizing that public anxiety stems from both communication failures and genuine gaps in oversight, policymakers and researchers can develop more effective solutions for transparent governance rather than dismissing public concern as mere panic.`
                    ]
                },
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
           06  SELF-ASSESSMENT PAGE   
           ------------------------------------------------------------------ */
        {
            id: "self-assessment",
            short: "Self-Assessment",
            title: "SELF // ASSESSMENT",
            badge: { icon: "fa-solid fa-clipboard-check", text: "REFLECTION" },
            tagline: "Looking back at my growth as a writer this semester.",
            status: "REQUIRED",
            info: "7 learning goals",
            type: "REFLECTION",
            desc: "My English 110 final self-assessment: a general reflection plus a written explanation, evidence, and a 1–5 score for each learning goal.",
            about: "Each entry names what I learned, points to evidence from my narrative, rhetorical summary, and synthesis essay, and scores my own learning from 1 (little skill) to 5 (outstanding skill).",
            skills: ["Reflection", "Self-Assessment", "Evidence from My Work"],
            skillKeys: ["reflection", "revision"],
            highlights: [
                "Most meaningful learning: how language, audience, and evidence work together across genres.",
                "Strongest scores (4/5) on linguistic standards, rhetoric, revision, stance, and integrating evidence.",
                "Digital literacy and source evaluation scored 3/5, with notes on checking AI-assisted revisions.",
                "Every goal cites specific moments from my own drafts."
            ],
            svg: `<svg class="card-svg" viewBox="0 0 100 100"><rect x="26" y="26" width="48" height="48" rx="8" stroke="rgba(243,85,218,0.3)" stroke-width="1.5" fill="none"/><path d="M36 42 L41 47 L50 36" stroke="#00f2fe" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M56 42 H66" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/><path d="M36 60 L41 65 L50 54" stroke="#00f2fe" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/><path d="M56 60 H66" stroke="rgba(255,255,255,0.3)" stroke-width="1.5"/></svg>`,
            drafts: [
                {
                    label: "SELF-ASSESSMENT", btn: "SELF-ASSESSMENT",
                    byline: ["Rafiu Moynul", "Sonja Whipp", "English 110: Phase 3, Final Self-Assessment"],
                    docTitle: "Final Self-Assessment",
                    paragraphs: [
                        { heading: "General Reflection" },
                        { label: "For me, the most significant / meaningful learning I gained in this course is as follows", text: `My most meaningful learning this semester is understanding how language, audience, and evidence work together across different kinds of writing, from translating for my family in a hospital and mercato to analyzing Amy Tan's "Mother Tongue" and debating AI safety. Across all three pieces, I learned to ground my claims in concrete moments and sources rather than relying on broad statements.` },

                        { heading: "Learning Goal #1", sub: `Examine how attitudes towards linguistic standards often empower or oppress speakers and writers based on the languages, dialects, and registers they use or don’t use.` },
                        { label: "What I now know or have learned", text: `I learned that attitudes toward "proper" or "standard" English often judge speakers unfairly, treating non-standard or "limited" English as lesser even when it carries real capability and meaning. Translating in a U.S. hospital and hearing my mom say "Bhalo e to english paro" showed me how language shapes trust and authority in high-stakes moments.` },
                        { label: "Evidence of my learning", text: `In my narrative I wrote through the shift from waiting in a new country to translating for my mom and brother while feeling the doctor look to me for confirmation. In my Mother Tongue summary, I traced how Tan highlights "broken" or "limited" English in scenes like the stockbroker call, hospital visit, and school tracking to show how language judgments affect people.` },
                        { score: 4 },
                        { heading: "Learning Goal #2", sub: `Apply key rhetorical concepts (e.g., context, text, purpose, and audience and author awareness) to analyze different kinds (genres) of communication.` },
                        { label: "What I now know or have learned", text: `I learned to use tone, and evidence to context, audience, and purpose across different genres. In my narrative, sensory details and inner thoughts put readers in the hospital moment without over-explaining at the end. In my rhetorical summary, I wrote for readers unfamiliar with immigrant language dynamics by tracing how Tan moves from shame to resolution, while my synthesis essay addressed public fear versus technical safety for a broader debate.` },
                        { label: "Evidence of my learning", text: `For my narrative, I built the setting, like the smell of hand sanitizer, our recent move to the U.S., and the small room, so readers felt the situation before I added reflection. For my Mother Tongue summary, I adjusted my approach to explain Tan's shift from shame to resolution for unfamiliar readers and for the synthesis essay I weighed public fear against safety research in the AI debate.` },
                        { score: 4 },
                        { heading: "Learning Goal #3", sub: `Practice socially interactive writing processes like brainstorming, drafting, revising, editing, and engaging in peer review.` },
                        { label: "What I now know or have learned", text: `I learned that drafting and revising are iterative processes where feedback helps sharpen clarity, emotion, and organization. Revising my narrative after feedback meant adding inner monologue like "Don't slip up, they are relying on me," showing relief and Italian mercato memories, and separating dialogue lines. Drafting my rhetorical summary and AI essay also helped me organize claims step by step and refine how ideas connect.` },
                        { label: "Evidence of my learning", text: `After getting feedback on my narrative draft, I went back into the text to add inner thoughts like "Don't slip up, they are relying on me" and "Some roles never really disappear; they just shift into a new language," bring out feelings like relief when my brother was cared for, and separate dialogue lines. I also drafted and refined my Mother Tongue summary and AI essay to build clearer connections between paragraphs.` },
                        { score: 4 },
                        { heading: "Learning Goal #4", sub: `Develop digital literacy by using a range of digital technologies, incorporating purposeful multimodal elements into writing, and critically examining Generative AI.` },
                        { label: "What I now know or have learned", text: `I learned that digital tools and generative AI can support drafting and revision, but I must stay actively involved in checking accuracy and protecting my own voice. Knowing how digital habits and AI tools interact with real-world communication made me a more careful writer and reader` },
                        { label: "Evidence of my learning", text: `In my narrative, I contrasted mindlessly scrolling through social media in the waiting room with stepping into an in-person translation role. During AI-assisted revision, I compared every change against my actual PDF draft so only accurate details and inner thoughts remained, and in my AI essay I critically examined media amplification, transparency, and technical safety limits.` },
                        { score: 3 },
                        { heading: "Learning Goal #5", sub: `Articulate specific ideas and debatable stances in writing, accounting for different perspectives and making intentional choices to either achieve or defy conventions.` },
                        { label: "What I now know or have learned", text: `I learned that articulating a specific stance and deciding when to follow or adapt writing conventions makes writing both readable and authentic. Following structural expectations helps readers follow complex ideas, while keeping intentional multilingual terms preserves real voice and perspective.` },
                        { label: "Evidence of my learning", text: `In my AI safety essay, I took a nuanced stance arguing that public anxiety is not just media panic because current safety protocols and regulations still leave real-world vulnerabilities. In my narrative and Mother Tongue summary, I followed clear paragraph structure while keeping specific phrases like "Bhalo e to english paro," mercato, and Tan's "family English" to reflect lived experience.` },
                        { score: 4 },
                        { heading: "Learning Goal #6", sub: `Locate research sources on the Internet and in the library’s databases or archives and evaluate those sources for credibility, accuracy, timeliness, and bias.` },
                        { label: "What I now know or have learned", text: `I learned that locating credible sources and evaluating their accuracy, timeliness, and bias keeps arguments grounded in verifiable evidence rather than assumptions. Comparing multiple viewpoints helps separate exaggerated claims from what researchers and data actually show.` },
                        { label: "Evidence of my learning", text: `While writing my AI safety essay, I gathered and compared findings from Pew Research Center surveys, Kim and Jung, Neri and Cozman, Anthropic's safety views, and OpenAI's GPT-4 System Card to evaluate public fear alongside expert warnings. I also checked my narrative draft and Mother Tongue summary closely so every claim reflected what was actually written in the texts.` },
                        { score: 3 },
                        { heading: "Learning Goal #7", sub: `Integrate sources and other evidence in writing, using strategies like summary, analysis, narrative, synthesis, and stylized formatting of in-text and end-of-text citations.` },
                        { label: "What I now know or have learned", text: `I learned that integrating evidence, whether personal narrative, summary, or research, works best when each example directly advances my point and connects ideas without unnecessary repetition. Pairing concrete details with clear analysis makes arguments much more persuasive.` },
                        { label: "Evidence of my learning", text: `In my Mother Tongue summary, I brought together Tan's examples, including the stockbroker call, hospital visit, standardized tests, and her mother calling her book "So easy to read", to show how her argument builds. In my AI essay, I synthesized multiple sources on media framing, technical guardrails, and regulatory gaps to support my thesis.` },
                        { score: 4 },
                    ]
                }
            ]
        }
    ]
};