// Embed helpers for activity media
const activityImg = (src, alt) => `<img class='activity-cover' src='${src}' alt='${alt || 'img'}' loading='lazy'>`;
const activityYoutube = (id) => `<iframe width='560' height='315' src='https://www.youtube.com/embed/${id}' title='YouTube video player' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' referrerpolicy='strict-origin-when-cross-origin' allowfullscreen></iframe>`;
const activitySpeakerdeck = (id, title) => `<iframe class='speakerdeck-iframe' frameborder='0' src='https://speakerdeck.com/player/${id}' title='${title}' allowfullscreen='true' style='border: 0px; background: padding-box padding-box rgba(0, 0, 0, 0.1); margin: 0px; padding: 0px; border-radius: 6px; box-shadow: rgba(0, 0, 0, 0.2) 0px 5px 40px; width: 100%; height: auto; aspect-ratio: 560 / 315;' data-ratio='1.7777777777777777'></iframe>`;
const GDG_IMG = 'https://res.cloudinary.com/startup-grind/image/upload/c_fill,dpr_2.0,f_auto,g_center,h_1080,q_100,w_1080/v1/gcs/platform-data-goog/events/';
const FALLBACK_IMG = 'images/thumnail.png';

// Activity Data
const activities = [
    {
        title: '[GDG DevFest Vientiane 2026] - From Prompt to Production: Build, Evaluate, and Deploy AI Agents with Google Agents CLI',
        date: '5 Dec 2026',
        description:
            'Showed how <b>Google Agents CLI</b> brings agent scaffolding, development, testing, evaluation, and deployment into one command-line workflow. Combined with the <b>Agent Development Kit (ADK)</b> and AI coding assistants such as <b>Antigravity</b>, Claude Code, or Codex, the live demo turned natural-language requirements into a tested, evaluated, and deployable AI agent (~200 attendees, Vientiane, Laos).',
        links: [
            { text: 'Event Link', href: 'https://gdg.community.dev/events/details/google-gdg-vientiane-presents-devfest-vientiane-2026/' },
        ],
        embedResource: activityImg(GDG_IMG + 'blob_gWvg0bH', 'DevFest Vientiane 2026'),
    },
    {
        title: '[GDG DevFest Bangkok 2026] - Workshop: Build On-Device AI Demos with MediaPipe and Google AI Studio',
        date: '14 Nov 2026',
        description:
            'Hands-on workshop on <b>MediaPipe</b>, Google\'s ready-made AI tasks that run on the user\'s own device across Web, Android, iOS, Python and Flutter: fast, private, offline and with no server cost. Covered 22 tasks across Text, Audio, Decision, Retrieval and Vision with live browser demos, the Model → Task API → Result pattern in JavaScript and Python, then participants built and published an app with prompts in <b>Google AI Studio</b> in a 15-minute Build Challenge (100 trained).',
        links: [
            { text: 'Event Link', href: 'https://gdg.community.dev/events/details/google-gdg-cloud-bangkok-presents-devfest-bangkok-2026/cohost-gdg-cloud-bangkok/' },
        ],
        embedResource: activityImg(GDG_IMG + 'blob_gio3DOC', 'DevFest Bangkok 2026'),
    },
    {
        title: '[GDG DevFest Shanghai 2026] - Connect, Remember, Personalize: Building AI Agents with ADK and Memory Bank',
        date: '7 Nov 2026',
        description:
            'Explored how to build stateful AI agents with long-term memory using <b>ADK and Memory Bank</b>, so agents can retain and retrieve relevant information across sessions and give more personalized answers without an ever-growing conversation history. The live demo walked through the architecture of an agent with persistent memory and how memories are created, retrieved, and integrated into the agent workflow (~300 attendees, Shanghai, China).',
        links: [
            { text: 'Event Link', href: 'https://www.gdgdevfestshanghai.com/' },
        ],
        embedResource: activityImg('https://www.gdgdevfestshanghai.com/og.png', 'GDG DevFest Shanghai 2026'),
    },
    {
        title: '[GDG Chengdu 2026] - Workshop: Building Open-Source AI Agents with Google Gemma and ADK',
        date: '1 Nov 2026',
        description:
            'Hands-on workshop on building AI agents with <b>Google Gemma</b> and the <b>Agent Development Kit (ADK)</b>: running Gemma locally, connecting it to ADK, and extending the agent with custom tools and <b>Model Context Protocol (MCP)</b> so an open model becomes a practical agent that works with external systems (60 trained, Chengdu, China).',
        links: [
            { text: 'Event Link', href: 'https://mp.weixin.qq.com/s/RE7HRiOWdzh4t4lAiq2w7Q' },
        ],
        embedResource: activityImg(FALLBACK_IMG, 'Building Open-Source AI Agents with Gemma and ADK'),
    },
    {
        title: '[Phitsanulok Workshop 2026] - Vibe Code with Gemini in Google AI Studio',
        date: '5 Sep 2026',
        description:
            'Workshop on turning ideas into working applications with natural-language prompts using <b>Gemini in Google AI Studio</b>: rapid prototyping and iteration without getting stuck in traditional coding workflows (100 trained, Phitsanulok, Thailand).',
        links: [
            { text: 'Facebook Post', href: 'https://www.facebook.com/share/p/14oTJnStSoi/' },
        ],
        embedResource: activityImg(FALLBACK_IMG, 'Vibe Code with Gemini in Google AI Studio'),
    },
    {
        title: '[Google Cloud Next Extended Bangkok \'26] - Workshop: Building ADK Agents with Skills',
        date: '19 Jul 2026',
        description:
            'Showed how <b>ADK Skills</b> help developers build modular, efficient, production-ready agents by loading capabilities only when needed. Covered how Skills reduce context overhead, improve agent performance, and make expertise reusable across agents, with Skill design patterns and integration with external tools (100 trained).',
        links: [
            { text: 'Event Link', href: 'https://gdg.community.dev/events/details/google-gdg-cloud-bangkok-presents-google-cloud-next-extended-bangkok-26/' },
            { text: 'Reference', href: 'https://developers.googleblog.com/developers-guide-to-building-adk-agents-with-skills/' },
        ],
        embedResource: activityImg(GDG_IMG + 'blob_4ihXxQr', 'Google Cloud Next Extended Bangkok 26'),
    },
    {
        title: '[LINE Developers Thailand Workshop] - Vibe Coding a LINE MINI App using Google AI Studio',
        date: '12 Jun 2026',
        description:
            'Workshop on turning an existing website into a <b>LINE MINI App</b> by "vibe coding" with <b>Google AI Studio</b>: integrating LIFF and LINE Login, reading the LINE user profile, supporting both the LINE app and external browsers, using Share Target Picker and chat integration, and connecting the MINI App to a LINE Official Account chatbot (35 trained).',
        links: [
            { text: 'Facebook Post', href: 'https://www.facebook.com/LINEDEVTH/photos/free-workshop-%EF%B8%8F-build-your-first-line-mini-app-for-business%E0%B8%A1%E0%B8%B2%E0%B8%AE%E0%B8%B0-workshop-1-%E0%B8%A7%E0%B8%B1%E0%B8%99-%E0%B8%97/1461909239308844/' },
        ],
        embedResource: activityImg(FALLBACK_IMG, 'Vibe Coding LINE MINI App using Google AI Studio'),
    },
    {
        title: '[Agent Camp Bangkok 2026] - Building Open-Source AI Agents with Google Gemma and ADK',
        date: '16 May 2026',
        description:
            'Demonstrated an open-model approach to AI agents with <b>Google Gemma</b> and the <b>Agent Development Kit (ADK)</b>, for flexibility, cost control, privacy, and deployment independence. The live demo ran <b>Ollama</b> to serve <b>Gemma 4</b> locally, with <b>LiteLLM</b> as an AI gateway connected to ADK for unified model access and orchestration.',
        links: [
            { text: 'Event Link', href: 'https://agentcamp-bangkok-2026.sessionize.com/' },
        ],
        embedResource: activityImg('https://agentcamp-bangkok-2026.sessionize.com/image/43c1-384o384o2-sQH1d81zrGwC8FsAHHJTUo.png', 'Agent Camp Bangkok 2026'),
    },
    {
        title: '[Build with AI 2026 Da Nang] - Workshop: Vibe Code with Gemini in Google AI Studio',
        date: '4 Apr 2026',
        description:
            'Hands-on workshop where participants built "Snake & Beats", a retro Snake game with a music player, using <b>Gemini in Google AI Studio</b> to generate a single-file React app with a neon look, then versioned it and deployed it to <b>Cloud Run</b> (80 trained, Da Nang, Vietnam).',
        links: [
            { text: 'Event Link', href: 'https://gdg.community.dev/events/details/google-gdg-cloud-da-nang-presents-build-with-ai-2026-create-impact-day-2/' },
            { text: 'Codelab', href: 'https://codelabs.developers.google.com/vibe-code-with-gemini-in-aistudio' },
        ],
        embedResource: activityImg(GDG_IMG + 'forums/events/forums/events/blob_lK7NhZi_qM02mlb', 'Build with AI 2026 Da Nang'),
    },
    {
        title: '[BKK.JS #24] - Build AI Agents with Agent Development Kit (ADK) and Gemini using JavaScript',
        date: '25 Mar 2026',
        description:
            'Introduced building an AI agent in <b>JavaScript</b> with the <b>Agent Development Kit (ADK)</b> and <b>Gemini 2.5 Flash</b>: bootstrapping a project with the ADK CLI, running and testing it locally in the web UI, then extending it with <b>Google Search</b> for real-time information and <b>MCP</b> tools for external systems such as Airbnb (~80 attendees).',
        links: [
            { text: 'Event Link', href: 'https://www.eventpop.me/e/139651/bkkjs24' },
        ],
        embedResource: activityImg('https://p-u.popcdn.net/event_details/covers/000/139/651/og_cover/4967cbf7ae47a9e0c68aa1c63fa8467b1d3b3230.png', 'BKK.JS #24'),
    },
    {
        title: '[Build with AI Bangkok 2026] - Workshop: Getting Started with MCP, ADK and A2A',
        date: '22 Mar 2026',
        description:
            'Codelab on building a production-ready AI agent with Google\'s agent stack: a Currency Conversion Agent that uses an <b>MCP</b> server (deployed to <b>Cloud Run</b>) for exchange rates, built with <b>ADK</b>, then wrapped as an <b>A2A</b> server so other agents can call it, and tested with an A2A client (157 trained).',
        links: [
            { text: 'Event Link', href: 'https://gdg.community.dev/events/details/google-gdg-bangkok-presents-build-with-ai-bangkok-2026/' },
        ],
        embedResource: activityImg(GDG_IMG + 'blob_o3IC4RX', 'Build with AI Bangkok 2026'),
    },
    {
        title: '[GDG on Campus Chulalongkorn University - GSoC x Build with AI] - Vibe Code with Gemini in Google AI Studio',
        date: '11 Mar 2026',
        description:
            'Codelab where participants built the "Snake & Beats" web app with the <b>Build mode in Google AI Studio</b> from a single prompt, refined it with system instructions, saved it to <b>GitHub</b> straight from AI Studio, and deployed it to <b>Cloud Run</b> with one click (112 trained).',
        links: [
            { text: 'Event Link', href: 'https://gdg.community.dev/events/details/google-gdg-on-campus-chulalongkorn-university-bangkok-thailand-presents-google-summer-of-code-x-build-with-ai-info-session/cohost-gdg-on-campus-chulalongkorn-university-bangkok-thailand/' },
            { text: 'Codelab', href: 'https://codelabs.developers.google.com/vibe-code-with-gemini-in-aistudio' },
        ],
        embedResource: activityImg(GDG_IMG + 'Info%20Session%20%281%29_r2x7pMi.png', 'GSoC x Build with AI'),
    },
    {
        title: '"Balancing Community Impact and Motherhood" - A Journey in Women in Tech',
        date: '8 Mar 2026',
        description:
            'Shared my journey balancing roles as a <b>Google Developer Expert in AI</b>, LINE API Expert, Data Engineer Lead, and mother. Drawing on speaking at events across Thailand, Malaysia, Indonesia, and the Philippines, the talk covered managing community expectations and regional travel, and why meaningful contribution is about doing the right things at the right time rather than everything at once.',
        links: [
            { text: 'Event Link', href: 'https://eventyay.com/e/88882f3e' },
        ],
        embedResource: activityImg('https://eventyay.com/media/pub/ev/88882f3e/img/fd95fa20-971c-4232-8703-1638ba4b292c_f3855d78.png', 'Balancing Community Impact and Motherhood'),
    },
    {
        title: '[GDG Bangkok Get Ready & Connect] - Panel: Accelerate Impact with Agentic AI',
        date: '11 Feb 2026',
        description:
            'Panel on how <b>Agentic AI</b> fits into the developer life cycle, from plan, code, and build to test, release, deploy, monitor, and operate, and how teams can deliver faster with <b>Gemini, NotebookLM, and ADK</b>. Discussed how ADK standardizes agent design, tool integration, and execution flow for safer, more scalable agent development.',
        links: [
            { text: 'Event Link', href: 'https://gdg.community.dev/events/details/google-gdg-bangkok-presents-gdg-bangkok-get-ready-amp-connect/' },
        ],
        embedResource: activityImg(GDG_IMG + 'blob_fQaLYHL', 'GDG Bangkok Get Ready and Connect'),
    },
    {
        title: '[DevFest Cloud Jakarta 2025] - Unlocking the Power of AI Agents in ADK with MCP Toolset',
        date: '22 Nov 2025',
        description:
            'Showed how to build action-driven AI agents with the <b>Agent Development Kit (ADK)</b> and the <b>Model Context Protocol (MCP) Toolset</b>, and how different kinds of tools, from data and messaging to workflows and sub-agents, let agents connect to real systems, execute tasks, and deliver business impact beyond simple chat (~450 attendees, Jakarta, Indonesia).',
        links: [
            { text: 'Event Link', href: 'https://gdg.community.dev/events/details/google-gdg-cloud-jakarta-presents-devfest-cloud-jakarta-2025-1/' },
        ],
        embedResource: activityImg(GDG_IMG + 'blob_Kj7VJch', 'DevFest Cloud Jakarta 2025'),
    },
    {
        title: '[Workshop] - Agent Development Kit (ADK) x MCP x A2A',
        date: '20 Sep 2025',
        description:
            'Hands-on workshop on building AI agents with <b>ADK</b> (model, goal, instruction, tools), connecting third-party services such as Airbnb and the LINE Bot MCP Server through <b>MCP tools</b> without extra code, designing <b>multi-agent</b> systems for scalability and delegation, and letting agents collaborate across systems with the <b>A2A protocol</b> (30 trained).',
        links: [
            { text: 'Speakerdeck', href: 'https://speakerdeck.com/punsiriboo/agent-development-kit-adk-x-mcp-x-a2a' },
        ],
        embedResource: activitySpeakerdeck('277fc810fcfe4f66a1c29bdbe51e96fc', 'Agent Development Kit (ADK) x MCP x A2A'),
    },
    {
        title: 'Unlocking the Power of AI Agents with ADK and LINE Bot MCP Server',
        date: '13 Sep 2025',
        description:
            'Presented the <b>Campaign Manager Agent</b>, which lets businesses create and run campaigns on LINE Official Accounts through conversation. It is built on the <b>Agent Development Kit (ADK)</b>, uses <b>Gemini</b> both as the LLM and to generate campaign visuals, and uses the <b>LINE Bot MCP Server</b> as the toolset that connects the agent to LINE features (~1.2K attendees).',
        links: [
            { text: 'Facebook Post', href: 'https://www.facebook.com/share/p/14MhhHL9zcY/' },
        ],
        embedResource: activityImg(FALLBACK_IMG, 'ADK and LINE Bot MCP Server'),
    },
    {
        title: '[LIVE-KUB-AAN EP.3] - Build a Travel Agent using MCP Toolbox for Databases and ADK',
        date: '28 Jul 2025',
        description:
            'Online live session building a travel agent with <b>MCP Toolbox for Databases</b> and the <b>Agent Development Kit (ADK)</b>, so the agent can query a real database to answer travel questions.',
        links: [
            { text: 'YouTube Live', href: 'https://www.youtube.com/live/XsqD_H7lFcM' },
        ],
        embedResource: activityYoutube('XsqD_H7lFcM'),
    },
    {
        title: '[Google I/O Extended Manila 2025] - Build a Travel Agent using MCP Toolbox for Databases and Agent Development Kit (ADK)',
        date: '26 Jul 2025',
        description:
            'Guided attendees through building an intelligent travel agent with <b>MCP Toolbox for Databases</b> and the <b>Agent Development Kit (ADK)</b>, covering core agent concepts (beliefs, goals, and actions), designing agents that reason, plan, and respond, and connecting agents to real databases for dynamic travel data (~200 attendees, Manila, Philippines).',
        links: [
            { text: 'Event Link', href: 'https://gdg.community.dev/events/details/google-gdg-manila-presents-google-io-extended-manila-2025/' },
            { text: 'Codelab', href: 'https://codelabs.developers.google.com/travel-agent-mcp-toolbox-adk' },
        ],
        embedResource: activityImg(GDG_IMG + 'blob_yB9J4r2', 'Google I/O Extended Manila 2025'),
    },
    {
        title: '[AI Agent Jetpack] - Workshop: Build AI Agent with Agent Development Kit',
        date: '19 Jul 2025',
        description:
            'Hands-on workshop on the <b>Agent Development Kit (ADK)</b>, Google\'s framework for building and deploying AI agents, including built-in memory session management for multi-agent systems. The pre-workshop session covered basic Python, the <b>LINE Messaging API</b>, and connecting LINE with <b>Gemini</b> (32 trained).',
        links: [
            { text: 'Facebook Event', href: 'https://www.facebook.com/events/2893465410854806/' },
            { text: 'GitHub', href: 'https://github.com/punsiriboo/ai-agent-jetpack' },
            { text: 'YouTube', href: 'https://www.youtube.com/watch?v=G6C5lRB54UQ' },
        ],
        embedResource: activityYoutube('G6C5lRB54UQ'),
    },
    {
        title: '[Build with AI Vientiane 2025] - Building Multimodal RAG with Gemini in Vertex AI',
        date: '31 May 2025',
        description:
            'Code-along session using the <b>Gemini API in Vertex AI</b> to build a <b>Multimodal Retrieval-Augmented Generation (RAG)</b> system that retrieves document information by text and image, plus an introduction to <b>Vertex AI Search</b> for faster, more scalable AI apps (~100 attendees, Vientiane, Laos).',
        links: [
            { text: 'Event Link', href: 'https://gdg.community.dev/events/details/google-gdg-vientiane-presents-build-with-ai-vientiane-2025/' },
            { text: 'Lab', href: 'https://www.cloudskillsboost.google/course_templates/981/labs/514649' },
        ],
        embedResource: activityImg(GDG_IMG + 'BWAI25-EventThumb-01_1DnsboF.png', 'Build with AI Vientiane 2025'),
    },
    {
        title: '[Build with AI - UPM 2025] - Exploring 2D Spatial Understanding with Gemini 2.0',
        date: '24 May 2025',
        description:
            'Hands-on workshop on <b>Gemini 2.0</b> 2D spatial understanding: using Gemini\'s multimodal intelligence to interpret and reason over 2D visual data such as bounding boxes, layouts, and schematics (~100 attendees, Universiti Putra Malaysia).',
        links: [
            { text: 'Event Link', href: 'https://gdg.community.dev/events/details/google-gdg-on-campus-universiti-putra-malaysia-selangor-malaysia-presents-build-with-ai-upm/' },
            { text: 'Lab', href: 'https://github.com/google-gemini/cookbook/blob/55b346f9c7b843853982e28e95ce1b8c701e05e1/quickstarts/Spatial_understanding.ipynb' },
        ],
        embedResource: activityImg(GDG_IMG + 'BWAI25_Badges-Participant_wMiAKjC.png', 'Build with AI UPM 2025'),
    },
    {
        title: '[Workshop] - Building AI Chatbot with Gemini x LINE Messaging API',
        date: '4 May 2025',
        description:
            'Workshop on building an AI chatbot that connects the <b>LINE Messaging API</b> to <b>Gemini</b>: setting up a LINE bot, connecting it to the Gemini API, and using Gemini\'s <b>multimodal</b> capabilities so the bot can answer questions and understand text, images, and PDF files (45 trained).',
        links: [
            { text: 'Facebook Event', href: 'https://www.facebook.com/events/660260213641259' },
        ],
        embedResource: activityImg(FALLBACK_IMG, 'Building AI Chatbot with Gemini x LINE Messaging API'),
    },
    {
        title: '[GDG Cloud KL Build with AI 2025] - Codelab: 2D Spatial Understanding with Gemini 2.0',
        date: '26 Apr 2025',
        description:
            'Hands-on codelab on <b>Gemini 2.0</b> 2D spatial understanding: interpreting and reasoning over bounding boxes, layouts, and schematics with Gemini\'s multimodal intelligence in <b>AI Studio</b> and <b>Colab</b> (~100 attendees, Kuala Lumpur, Malaysia).',
        links: [
            { text: 'Event Link', href: 'https://gdg.community.dev/events/details/google-gdg-cloud-kl-presents-gdg-cloud-kl-build-with-ai-session-1/' },
            { text: 'Lab', href: 'https://github.com/google-gemini/cookbook/blob/55b346f9c7b843853982e28e95ce1b8c701e05e1/quickstarts/Spatial_understanding.ipynb' },
        ],
        embedResource: activityImg(GDG_IMG + 'BWAI25%20POSTER_aD294U8.jpg', 'GDG Cloud KL Build with AI 2025'),
    },
    {
        title: '[Build with AI 2025 - UTM Johor Bahru] - Building Multimodal RAG using the Gemini API in Vertex AI',
        date: '16 Apr 2025',
        description:
            'Code-along session using the <b>Gemini API in Vertex AI</b> to implement a <b>Multimodal Retrieval-Augmented Generation (RAG)</b> system for document information retrieval, covering multimodal AI and RAG architecture (~200 attendees, Universiti Teknologi Malaysia).',
        links: [
            { text: 'Event Link', href: 'https://gdg.community.dev/events/details/google-gdg-on-campus-universiti-teknologi-malaysia-johor-bahru-malaysia-presents-build-with-ai-2025/' },
        ],
        embedResource: activityImg(GDG_IMG + 'Copy%20of%20BWAI25-EventThumb-01_err37Iq.png', 'Build with AI 2025 UTM'),
    },
    {
        title: '[DataTH Live] - Building AI Agents with Gemini & LINE Messaging API',
        date: '5 Apr 2025',
        description:
            'Live session building an AI agent with <b>Gemini and the LINE Messaging API</b>, from AI fundamentals to multi-agent systems. Demos covered creating a LINE Official Account with the LINE Bot SDK for Python, connecting <b>Gemini + Vertex AI Search</b> for RAG, and building multi-agent LINE bots with <b>Conversational Agents</b>.',
        links: [
            { text: 'Event Link', href: 'https://pages.datath.com/r2genai' },
        ],
        embedResource: activityImg(FALLBACK_IMG, 'Building AI Agents with Gemini and LINE Messaging API'),
    },
    {
        title: '[LINE DEV Meetup #6] - Agentic AI with LINE and Conversational Agents',
        date: '20 Mar 2025',
        description:
            'Covered the landscape of <b>Agentic AI</b> compared with traditional and generative AI, Gemini\'s capabilities for building agents, and agentic tools such as <b>CrewAI with Gemini</b> and <b>Conversational Agents (Dialogflow CX)</b>, integrated with LINE to create a multi-agent chatbot (~100 attendees).',
        links: [
            { text: 'Facebook Post', href: 'https://www.facebook.com/share/p/193o5vAAEm/' },
        ],
        embedResource: activityImg(FALLBACK_IMG, 'LINE DEV Meetup #6'),
    },
    {
        title: '[ChaiyoGCP Season 5 - Online Code Along Session] - Build Real World AI Applications with Gemini and Imagen',
        date: '18 Mar 2025',
        description:
            'Hosted two hands-on labs in the #ChaiyoGCP Google Cloud Study Jam: building an image recognition app with <b>Gemini on Vertex AI</b> to generate rich image descriptions, and an image generator app with <b>Imagen 3 on Vertex AI</b> to create high-quality images from text prompts.',
        links: [
            { text: 'YouTube Live', href: 'https://www.youtube.com/live/WHZc0bTpFlU' },
            { text: 'Lab', href: 'https://www.cloudskillsboost.google/course_templates/981/labs/514648' },
        ],
        embedResource: activityYoutube('WHZc0bTpFlU'),
    },
    {
        title: '[Thai National Telecom] - AI Hackathon 2025: LINE Chatbot with Gemini',
        date: '3 Mar 2025',
        description:
            'Internal workshop for National Telecom employees on <b>AI Agents and Prompt Engineering</b>, using Gemini, ChatGPT, and Claude together with <b>NotebookLM</b> and <b>Google AI Studio</b>, and integrating <b>Gemini with the LINE Messaging API</b> to build a conversational agent (30 trained).',
        links: [
            { text: 'Speakerdeck', href: 'https://speakerdeck.com/punsiriboo/ai-star-dea-thai-national-telecom-ai-hackathon-2025-line-chatbot-with-gemini' },
        ],
        embedResource: activitySpeakerdeck('3adaa14dbfa94f878573f57424f84a04', 'Thai National Telecom AI Hackathon 2025'),
    },
    {
        title: '[GDG on Campus KMITL - Google Cloud Odyssey] - Gemini & Vertex AI: Revolutionizing Search with Generative AI',
        date: '1 Mar 2025',
        description:
            'Showed how <b>Vertex AI and Gemini</b> power <b>Retrieval-Augmented Generation (RAG)</b> for search with a LINE chatbot. The demo covered search with GenAI tools such as <b>NotebookLM</b>, semantic search with <b>Vertex AI Search</b>, and image-based product search with Gemini image understanding (~80 attendees).',
        links: [
            { text: 'Event Link', href: 'https://gdg.community.dev/events/details/google-gdg-on-campus-king-mongkuts-institute-of-technology-ladkrabang-bangkok-thailand-presents-google-cloud-odyssey-into-the-gemini-amp-infrastructure/' },
        ],
        embedResource: activityImg(GDG_IMG + 'Add_a_heading_1%20%281%29_v9P55fC.png', 'Google Cloud Odyssey KMITL'),
    },
    {
        title: '[Data เบ็ดเตล็ด (965 followers) and DataHungry (5.1 K followers)] Data & AI Bootcamp 2024',
        date: '31 Nov - 1 Dec 2024',
        description:
            'As an instructor, hosted a 2-day offline hands-on class focusing on modern <b>Data and AI</b> technologies. Tools included <b>Docker, Apache Airflow, Google Cloud Storage, BigQuery, Data Canvas, BigQuery ML, Gemini Code Assist, Vertex AI Agent Builder, and LINE Messaging API.</b> The bootcamp emphasized building modern data pipelines, accelerating development with <b>Generative AI tools</b>, and creating AI agents for seamless data interaction.',
        links: [
            { text: 'Event Link', href: 'https://www.eventpop.me/e/60322/data-ai-boostcamp?fbclid=IwY2xjawHAvbdleHRuA2FlbQIxMAABHXtBmKaHBoWCanh4i-nLvL7aOiunjejYTOQ5KpXeUC9knRkKjsufynu5vA_aem_Ip4B2w9f6_8F0hG7Y79wtQ' },
            { text: 'GitHub', href: 'https://github.com/wuttichai-hung/data-ai-bootcamp' },
        ],
        embedResource: "<iframe class='speakerdeck-iframe' frameborder='0' src='https://speakerdeck.com/player/0667ef6003cc425aaf957772659adab9' title='[Data เบ็ดเตล็ด x DataHungry] Data &amp; AI Bootcamp 2024' allowfullscreen='true' style='border: 0px; background: padding-box padding-box rgba(0, 0, 0, 0.1); margin: 0px; padding: 0px; border-radius: 6px; box-shadow: rgba(0, 0, 0, 0.2) 0px 5px 40px; width: 100%; height: auto; aspect-ratio: 560 / 315;' data-ratio='1.7777777777777777'></iframe>",
    },
    {
        title: 'GDG DevFest Bangkok 2024 - Next-Gen Retail Chatbot: Combining Vertex Agent Builder, Vertex Search and Gemini Multimodal with LINE for Smarter Product Search',
        date: '17 Nov 2024',
        description:
            'Showcased how <b>Vertex AI Agent Builder, Vertex AI Search and Gemini Multimodal</b> enhance retail e-commerce using <b>Retrieval-Augmented Generation (RAG)</b>. Demonstrated LINE Chatbot features including general product inquiries, text-based product search, and image-based product search.',
        links: [
            { text: 'Event Link', href: 'https://shop.line.me/@apppi/product/1006936241' },
        ],
        embedResource:"<iframe class='speakerdeck-iframe' frameborder='0' src='https://speakerdeck.com/player/a3d0876c197846ba8ed1965f372dcd1c' title='[GDG DevFest Bangkok 2024] - The Future of Retail E-commerce with Gemini AI' allowfullscreen='true' style='border: 0px; background: padding-box padding-box rgba(0, 0, 0, 0.1); margin: 0px; padding: 0px; border-radius: 6px; box-shadow: rgba(0, 0, 0, 0.2) 0px 5px 40px; width: 100%; height: auto; aspect-ratio: 560 / 315;' data-ratio'1.7777777777777777'></iframe>"
    },
    {
        title: '[LINE THAILAND DEVELOPER CONFERENCE 2024] - Next-Gen Retail Chatbot: Combining Vertex Agent Builder, Vertex Search and Gemini Multimodal with LINE for Smarter Product Search',
        date: '2 Nov 2024',
        description:
            'Similar to GDG DevFest, demonstrated <b>Vertex AI Agent Builder, Vertex AI Search and Gemini</b>’s capabilities for retail e-commerce, focusing on enhancing user experience through <b>Retrieval-Augmented Generation (RAG)</b> and interactive chatbot features.',
        links: [
            { text: 'Speakerdeck', href: 'https://speakerdeck.com/linedevth/the-future-of-line-retail-chatbot-using-gemini-ai' },
        ],
        embedResource: '<iframe width="560" height="315" src="https://www.youtube.com/embed/Saw5M6UuSzg?si=wQjnq2kIBjjJK8ob" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
    },
    {
        title: '[Data TH - Data Science ชิลชิล (65K followers)] - Special Live: Data Quality Assurance in Apache Airflow',
        date: '29 Oct 2024',
        description:
            'Live session on ensuring data quality using <b>Apache Airflow</b>. Topics included key metrics, testing, validation, and reconciliation techniques. In the session, I demo how to create data quality in Apache Airflow using <b> Commoms SQL Providers and Greate Expectations</b> to write data validation rules.',
        links: [
            { text: 'LinkedIn Post', href: 'https://www.linkedin.com/posts/punsiri-boonyakiat-13909786_special-live-data-quality-assurance-in-activity-7257378314783203329-RoVZ?utm_source=combined_share_message&utm_medium=member_desktop_web' },
        ],
        embedResource: "<iframe class='speakerdeck-iframe' frameborder='0' src='https://speakerdeck.com/player/ac07d8c6dedc48dbbd5adb260f59e609' title='[DATA TH - Bonus Class] Data Quality in Apache Airflow' allowfullscreen='true' style='border: 0px; background: padding-box padding-box rgba(0, 0, 0, 0.1); margin: 0px; padding: 0px; border-radius: 6px; box-shadow: rgba(0, 0, 0, 0.2) 0px 5px 40px; width: 100%; height: auto; aspect-ratio: 560 / 315;' data-ratio='1.7777777777777777'></iframe>",
    },
    {
        title: '[GDG Cloud Bangkok 2024] - Gemini Code Assisted for Developer Productivity',
        date: '26 Oct 2024',
        description:
            'I demonstrated the capabilities of <b>Gemini Code Assist</b>, an AI-powered tool designed to accelerate development, automate workflows. The demo featured a fun use case: writing a prompt for Gemini to create a website that randomly assigns participants to Hogwarts houses from Harry Potter, with the assigned house broadcasted via the LINE Messaging API showcasing how to use <b>prompt strategies</> to generate code, autocomplete, create unit tests, generate diagrams, and produce detailed documentation.',
        links: [
            { text: 'Event Link', href: 'https://www.eventpop.me/e/56359' },
            { text: 'Facebook Live Link', href: 'https://www.facebook.com/wtmbkk/videos/892976322801553' },
        ],
        embedResource: "<iframe class='speakerdeck-iframe' frameborder='0' src='https://speakerdeck.com/player/872f5fb856ef4ddb8e381800576c6a7b' title='[Technologistra] Gemini Code Assist for Developer Productivity' allowfullscreen='true' style='border: 0px; background: padding-box padding-box rgba(0, 0, 0, 0.1); margin: 0px; padding: 0px; border-radius: 6px; box-shadow: rgba(0, 0, 0, 0.2) 0px 5px 40px; width: 100%; height: auto; aspect-ratio: 560 / 315;' data-ratio='1.7777777777777777'></iframe>",
    },
    {
        title: '[Skooldio Special Class] - Gemini Code Assist for Data Engineering',
        date: '8 Oct 2024',
        description: 'The workshop is hands-on to showcase <b>Gemini Code Assist</b> for automating data engineering tasks such as DAG generation, code completion, and documentation, while guiding participants to set up BigQuery, Docker, and codespaces to manage <b>Airflow DAGs</b>, generate code, write tests, create documentation, and validate data, enhancing their Data Engineering workflows with Gemini\'s capabilities',
        links: [
            { text: 'Skooldio Course Link', href: 'https://landing.skooldio.com/data-engineering-bootcamp' },
            { text: 'Poster Link', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7243211508212506626/' },
            { text: 'Facebook Post', href: 'https://www.facebook.com/share/p/1MPgqDZsQE/' },
        ],
        embedResource: "<iframe class='speakerdeck-iframe' frameborder='0' src='https://speakerdeck.com/player/29151caf1e354f12b08d70fde5667c34' title='[DEB] Gemini Code Assist for Data Engineer' allowfullscreen='true' style='border: 0px; background: padding-box padding-box rgba(0, 0, 0, 0.1); margin: 0px; padding: 0px; border-radius: 6px; box-shadow: rgba(0, 0, 0, 0.2) 0px 5px 40px; width: 100%; height: auto; aspect-ratio: 560 / 315;' data-ratio='1.7777777777777777'></iframe>",
    },
    {
        title: 'Data เบ็ดเตล็ด Live (965 followers) - Apache Airflow Zero to One',
        date: '5 Sep 2024',
        description:
            'The session demos <b>Apache Airflow</b>, an open-source tool for orchestrating workflows. It allows you to create and manage complex data pipelines with scheduling and monitoring features. Airflow uses Directed Acyclic Graphs (DAGs) to define the sequence of tasks. Each task in a DAG represents a step in the workflow. This makes it ideal for automating <b>ETL</b> processes and data engineering tasks',
        links: [{ text: 'Facebook Live Link', href: '#' }],
        embedResource: "<iframe class='speakerdeck-iframe' frameborder='0' src='https://speakerdeck.com/player/17349a9cf2bd46c4960022faba86e9f1' title='Building Data Pipeline with Apache Airflow (101)' allowfullscreen='true' style='border: 0px; background: padding-box padding-box rgba(0, 0, 0, 0.1); margin: 0px; padding: 0px; border-radius: 6px; box-shadow: rgba(0, 0, 0, 0.2) 0px 5px 40px; width: 100%; height: auto; aspect-ratio: 560 / 315;' data-ratio='1.7777777777777777'></iframe>",
    },
    {
        title: 'Data เบ็ดเตล็ด Live (965 followers) - Gemini in BigQuery and BigQuery Data Canvas',
        date: '13 Aug 2024',
        description:'The talk highlights two key features: <b>Gemini in BigQuery and Data Canvas</b>. Gemini in BigQuery offers insights by generating SQL. Data Canvas streamlines the data analysis process by enabling dataset searches using keywords, generating SQL queries based on user prompts, making data analysis more efficient. I am also providing a prompt example and strategy for better data analysis results',
        links: [{ text: 'Facebook Live Link', href: '#' }],
        embedResource: "<img src='images/portfolio/data-bed-1.png' alt='img'>",
    },
    {
        title: '[Data TH - Data Science ชิลชิล 65K followers] Spacial Class - Gemini Code Assist for Data Engineering - Road to Data Engineer',
        date: '23 June 2024',
        description:
            'The workshop introduced <b>Gemini Code Assist</b>, an AI-powered tool designed to automate data engineering tasks. During the session, I guided participants through setting up Gemini Code Assist in VS Code, BigQuery, Docker to create and manage Airflow DAGs effectively. Additionally, I demonstrated how to craft prompts for generating code, writing unit tests, creating diagrams/documentation, and validating data using Great Expectations. The session featured live demonstrations and provided hands-on practice on Gemini Code Assist.',
        links: [
            { text: 'Linkedin Post', href: 'https://www.linkedin.com/feed/update/urn:li:activity:7210490174567325696/' },
        ],
        embedResource: "<img src='images/portfolio/r2de-2.jpg' alt='img'>",
    },
    {
        title: '[Cloud AI Study Jam 2024 - Chaiyo GCP - Online Code Along Session] - Gemini for Data Scientist [Running Codelab]',
        date: '28 May 2024',
        description:
            'The lab session at the Chaiyo GCP Event in Thailand focuses on using <b>Gemini in BigQuery</b> as an assistant to build a K-means clustering model. As a speaker, I guided participants through segmenting customers based on their order behaviors by writing prompts for Data Scientists’s workflow.',
        links: [
            { text: 'GCP Cloud Bangkok Event Link', href: ' https://gdg.community.dev/events/details/google-gdg-cloud-bangkok-presents-chaiyogcp-season-4-code-along-session-online/' },
        ],
        embedResource: "<iframe width='560' height='315' src='https://www.youtube.com/embed/NUFVP-bAi_s?si=nnR645IJ47m69UCL' title='YouTube video player' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' referrerpolicy='strict-origin-when-cross-origin' allowfullscreen></iframe>",
    },
    {

        title: '[Road to Data Engineer DataTH] - How to be a Data Engineer in 2024',
        date: '27 April 2024',
        description:
            'This event will guide aspiring and current professionals on becoming a <b>Data Engineer</b> in 2024. Participants will learn about the essential skills, tools, and best practices needed in the evolving field of data engineering. The session will cover key industry trends, practical tips for career advancement, and insights into the future landscape of data engineering roles.',
        links: [
            { text: 'Facebook Link', href: '#' },
        ],
        embedResource: "<img src='images/portfolio/r2de-1.jpg' alt='img'>",
    },
    {

        title: '[National Telecom Data & AI Hackathon] - Generative AI with Gemini',
        date: '23 April 2024',
        description:
            'As a Hackathon mentor, I had a chance to teach <b>unsupervised Machine Learning</b> techniques and also <b>Generative AI</b>. The Generative AI is based on <b>Gemini Multimodal</b>. The session included hands-on teaching on multimodal prompts, best practices in <b>Prompt design, and techniques to write efficient prompts using Gemini</b> AI for maximum effectiveness.',
        links: [
            { text: 'Linkedin Post', href: '#' },
        ],
        embedResource: "<iframe class='speakerdeck-iframe' frameborder='0' src='https://speakerdeck.com/player/f4ea599b819d4f66b9b4f38acf907f29' title='National Telecom Data &amp; AI Hackathon ' allowfullscreen='true' style='border: 0px; background: padding-box padding-box rgba(0, 0, 0, 0.1); margin: 0px; padding: 0px; border-radius: 6px; box-shadow: rgba(0, 0, 0, 0.2) 0px 5px 40px; width: 100%; height: auto; aspect-ratio: 560 / 315;' data-ratio='1.7777777777777777'></iframe>",
    },
    {

        title: '[Women Techmaker 2024] - When a Senior Data Engineer Becomes a Politician and Mother',
        date: '16 March 2024',
        description:
            'The talk inspires women in various roles to manage their responsibilities effectively. As a mother, data engineer, and former political candidate in Thailand, I share how technology can be leveraged to balance multiple roles and optimize time management. This includes using data-driven strategies and digital tools to streamline tasks, prioritize goals, and enhance productivity in both personal and professional settings.',
        links: [
            { text: 'GDG Cloud Bangkok: WTM International Women\'s Day Bangkok 2024', href: '#' },
        ],
        embedResource: "<iframe width='560' height='315' src='https://www.youtube.com/embed/t2HHVRu4RE0?si=L257TQw2DpGY2QIV' title='YouTube video player' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' referrerpolicy='strict-origin-when-cross-origin' allowfullscreen></iframe>",
    },
    {

        title: '[Data Rockie Talk - 170K followers] - Data Pipeline with Airflow 101',
        date: '25 February 2024',
        description:
            'The session demos <b>Apache Airflow</b>, an open-source tool for orchestrating workflows. It allows you to create and manage complex data pipelines with scheduling and monitoring features. Airflow uses Directed Acyclic Graphs (DAGs) to define the sequence of tasks. Each task in a DAG represents a step in the workflow. This makes it ideal for automating ETL processes and data engineering tasks.',
        links: [
            { text: 'Facebook Live Link', href: 'https://www.facebook.com/watch/live/?ref=search&v=819434863328252' },
        ],
        embedResource: "<iframe width='560' height='315' src='https://www.youtube.com/embed/zQSjgStNzIw?si=ISc6oWFepRabbBRb' title='YouTube video player' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' referrerpolicy='strict-origin-when-cross-origin' allowfullscreen></iframe>",
    },
    {

        title: '[LINE DEV CONFERENCE 2021] - Applied Machine Learning in Running Assistance Bot',
        date: 'November 2021',
        description:
            'The talk explains applying ML technology to the LINE chatbot. The Running Assistant chatbot is used as an example use-case. The solution is built on the Google Cloud Platform (GCP) for ease of use and machine learning capabilities. Key components include LINE Messaging API for webhook interactions, Google Cloud Functions for event handling, <b>Dialogflow</b> for conversational flow, <b>Cloud Vision API</b> for OCR, <b>Firestore</b> for data storage, <b>Cloud Logging</b> for log management, BigQuery for data analytics, and <b>Data Studio</b> for visualization. These tools work together to create a robust chatbot experience for virtual running events.',
        links: [
            { text: 'Speakerdeck', href: 'https://speakerdeck.com/linedevth/applied-machine-learning-in-running-assistance-bot' },
            { text: 'Facebook Event Link', href: 'https://www.facebook.com/events/d41d8cd9/line-thailand-developer-conference-2021/3146377905633688/' },
            { text: 'Facebook Live Link', href: 'https://www.facebook.com/LINEDEVTH/videos/903319493611003' },
            { text: 'Medium Link', href: 'https://medium.com/linedevth/running-assistance-chatbot-%E0%B8%8A%E0%B8%A7%E0%B8%99%E0%B8%97%E0%B8%B3%E0%B8%9A%E0%B8%AD%E0%B8%97-virtual-run-%E0%B9%80%E0%B8%AD%E0%B8%B2%E0%B9%83%E0%B8%88%E0%B8%99%E0%B8%B1%E0%B8%81%E0%B8%A7%E0%B8%B4%E0%B9%88%E0%B8%87-1e3a2aa7d210' },
        ],
        embedResource: "<iframe width='560' height='315' src='https://www.youtube.com/embed/fJAV7nURmQk?si=x7hb0JKHmk7rKzxL' title='YouTube video player' frameborder='0' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' referrerpolicy='strict-origin-when-cross-origin' allowfullscreen></iframe>",
    },
];


const container = document.getElementById('div-my-activity');

// Ensure the container exists before proceeding
if (container) {
    const row = document.createElement('div');
    row.classList.add('row', 'justify-content-center');

    const col = document.createElement('div');
    col.classList.add('col-md-10', 'col-md-offset-2');

    const comments = document.createElement('div');
    comments.classList.add('comments', 'text-left', 'padDiv', 'mb-30');

    // Section Title
    const sectionTitle = document.createElement('div');
    sectionTitle.classList.add('section-title', 'text-center');
    const title = document.createElement('h2');
    title.textContent = 'Technical Talks & Workshops';
    sectionTitle.appendChild(title);

    // Entry Comments List
    const entryComments = document.createElement('div');
    entryComments.classList.add('entry-comments');
    const commentsList = document.createElement('ul');
    commentsList.classList.add('entry-comments-list', 'list-unstyled');

    // Generate List Items
    activities.forEach((activity) => {
        const listItem = document.createElement('li');
        const HrItem = document.createElement('hr');
        const rowDiv = document.createElement('div');
        rowDiv.classList.add('row');

        const commentItem = document.createElement('div');
        commentItem.classList.add('entry-comments-item');

        const divSlide = document.createElement('div');
        divSlide.classList.add('col-sm-5');
        divSlide.innerHTML = activity.embedResource || activityImg(FALLBACK_IMG, activity.title);

        const divContent = document.createElement('div');
        divContent.classList.add('col-sm-7');



        const body = document.createElement('div');
        body.classList.add('entry-comments-body');

        const title = document.createElement('span');
        title.classList.add('entry-comments-title', 'mr-2');
        const titleLink = document.createElement('a');
        titleLink.href = activity.links[0]?.href || '#';
        titleLink.textContent = activity.title;
        title.appendChild(titleLink);

        const date = document.createElement('span');
        date.classList.add('entry-activity-date');
        date.textContent = "Date: " + activity.date;

        const description = document.createElement('p');
        description.classList.add('mb-2', 'fs-act');
        description.innerHTML = activity.description;

        // Multiple Links
        const linksContainer = document.createElement('div');
        activity.links.forEach((link) => {
            const linkElement = document.createElement('a');
            linkElement.href = link.href;
            linkElement.textContent = link.text;
            linkElement.classList.add('activity-link', 'fs-act', 'activity-link');
            linkElement.style.marginRight = '10px'; // Optional: add spacing between links
            linksContainer.appendChild(linkElement);
        });

        body.appendChild(title);
        body.appendChild(date);
        body.appendChild(description);
        body.appendChild(linksContainer);

        commentItem.appendChild(body);
        divContent.appendChild(commentItem)

        rowDiv.appendChild(divSlide);
        rowDiv.appendChild(divContent);
        listItem.appendChild(rowDiv);
        commentsList.appendChild(listItem);
        commentsList.appendChild(HrItem);
    });

    entryComments.appendChild(commentsList);
    comments.appendChild(sectionTitle);
    comments.appendChild(entryComments);

    col.appendChild(comments);
    row.appendChild(col);
    container.appendChild(row);
}
