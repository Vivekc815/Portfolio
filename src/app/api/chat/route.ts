import { NextRequest, NextResponse } from 'next/server';

// Independent Study (Fall 2026) — shown on its own and inside resume/projects/experience answers
const INDEPENDENT_STUDY_CARD = `
  <div class="rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-400 shadow p-4 flex flex-col gap-3">
    <div class="flex flex-wrap items-center gap-2">
      <span class="font-semibold text-lg">🔬 Independent Study</span>
      <span class="bg-emerald-600 text-white rounded-full px-3 py-0.5 text-xs font-semibold">with Dr. Kang</span>
      <span class="bg-white text-emerald-700 border border-emerald-300 rounded-full px-3 py-0.5 text-xs font-semibold">Fall 2026 · University of Florida</span>
    </div>
    <p class="text-sm text-gray-600">Independent Study with Dr. Kang at the University of Florida. Four pieces of work:</p>
    <div class="text-gray-700 space-y-3">
      <div>
        <p><strong>1. Human-in-the-Loop Training Dataset Pipeline</strong> <span class="text-xs text-gray-500">(Aug–Sep 2026)</span></p>
        <p class="text-xs text-emerald-700 ml-4 font-semibold">Python · Whisper · Speaker Diarization · LLM Verification</p>
        <p class="text-sm text-gray-600 ml-4">Built a pipeline that turns multi-device audio of hands-on training sessions into a structured, time-segmented dataset for the lab's VLM/VLA research: transcription, diarization, cross-device sync, speaker matching, role assignment, and LLM-based verification</p>
        <p class="text-sm text-gray-600 ml-4">Benchmarked 4 speech-to-text models; Whisper large-v3 had the lowest word error rate (0.112 vs 0.205–0.481)</p>
        <p class="text-sm text-gray-600 ml-4">Added human-in-the-loop review for low-confidence segments; the output reached 100% agreement with a manually created reference dataset</p>
      </div>
      <div>
        <p><strong>2. Tobii Pro Eye-Tracking</strong> <span class="text-xs text-gray-500">(Oct 2026)</span></p>
        <p class="text-sm text-gray-600 ml-4">Learned and completed the full Tobii Pro Lab recording and analysis workflow</p>
        <p class="text-sm text-gray-600 ml-4">Proposed running SAM 3 and VLMs on eye-tracking recordings to identify what a person is looking at</p>
      </div>
      <div>
        <p><strong>3. Computer Vision Model Exploration</strong> <span class="text-xs text-gray-500">(Oct 2026)</span></p>
        <p class="text-sm text-gray-600 ml-4">Explored detection and segmentation models, starting with Meta's SAM 3, alongside the eye-tracking work</p>
      </div>
      <div>
        <p><strong>4. Lab Data-Collection Support</strong> <span class="text-xs text-gray-500">(Nov 2026)</span></p>
        <p class="text-sm text-gray-600 ml-4">Learned the lab's recording setup for humanoid-robot datasets (Tobii glasses, microphone, DSLR, GoPro) and trained other students to run sessions on their own</p>
      </div>
    </div>
    <div class="flex flex-wrap gap-2">
      <span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-xs font-semibold">Whisper</span>
      <span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-xs font-semibold">LLM Verification</span>
      <span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-xs font-semibold">VLM / VLA</span>
      <span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-xs font-semibold">SAM 3</span>
      <span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-xs font-semibold">Tobii Pro Lab</span>
      <span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-xs font-semibold">Human-in-the-Loop</span>
      <span class="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full text-xs font-semibold">Eye-Tracking Analysis</span>
    </div>
  </div>
`;

// Volunteer research at the AIIRI Lab (separate from the independent study)
const RESEARCH_CARD = `
  <div class="rounded-xl bg-white/80 border border-emerald-200 shadow p-4 flex flex-col gap-3">
    <div class="flex flex-wrap items-center gap-2">
      <span class="font-semibold text-lg">🤖 Research Experience</span>
      <span class="bg-emerald-600 text-white rounded-full px-3 py-0.5 text-xs font-semibold">AIIRI Lab · University of Florida</span>
      <span class="bg-white text-emerald-700 border border-emerald-300 rounded-full px-3 py-0.5 text-xs font-semibold">Volunteer</span>
    </div>
    <div class="text-gray-700 space-y-3">
      <div>
        <p><strong>Physical AI Project (Robotics)</strong></p>
        <p class="text-xs text-emerald-700 ml-4 font-semibold">C++ · ZMQ · Unix Sockets · Real-Hardware Lab</p>
        <p class="text-sm text-gray-600 ml-4">Built and fully tested Module 3 (Local Storage) in C++: ZMQ session control, dual-trigger fsync durability, and 1Hz telemetry</p>
        <p class="text-sm text-gray-600 ml-4">Merged Module 1's integration branch and tested it on real lab hardware, debugging a Unix-socket permissions issue</p>
      </div>
    </div>
  </div>
`;

// Paid Graduate Research Assistant role in the SCAN Lab (separate from the independent study)
const GRA_CARD = `
  <div class="rounded-xl bg-white/80 border-2 border-sky-300 shadow p-4 flex flex-col gap-3">
    <div class="flex flex-wrap items-center gap-2">
      <span class="font-semibold text-lg">💼 Graduate Research Assistant</span>
      <span class="bg-sky-600 text-white rounded-full px-3 py-0.5 text-xs font-semibold">SCAN Lab · University of Florida</span>
      <span class="bg-white text-sky-700 border border-sky-300 rounded-full px-3 py-0.5 text-xs font-semibold">Fall 2026</span>
    </div>
    <div class="text-gray-700 space-y-3">
      <div>
        <p><strong>Sigray X-ray Machine Training Website &amp; Videos</strong> <span class="text-xs text-gray-500">(Oct–Dec 2026)</span></p>
        <p class="text-xs text-sky-700 ml-4 font-semibold">Figma · Instructional Design · Video Production</p>
        <p class="text-sm text-gray-600 ml-4">Designed an interactive training website and video in Figma with four modules: Machine Tour, X-ray Capabilities (CT vs CL), Software &amp; Automation, and Imaging Setup</p>
        <p class="text-sm text-gray-600 ml-4">Iterated on the prototype with faculty feedback; approved to be built as a static site for internal lab training</p>
        <p class="text-sm text-gray-600 ml-4">Helped run and organize the Sigray training recording sessions, and produced demo videos for the video portion of the training</p>
      </div>
    </div>
  </div>
`;

const BOSCH_CARD = `
  <div class="rounded-xl bg-white/80 shadow p-4 flex flex-col gap-2">
    <div class="flex flex-wrap items-center gap-2">
      <span class="font-semibold text-lg">💼 Software Developer, Bosch</span>
      <span class="bg-gray-100 text-gray-700 border border-gray-300 rounded-full px-3 py-0.5 text-xs font-semibold">Aug 2022 – May 2025 · Coimbatore, India</span>
    </div>
    <ul class="list-disc ml-5 text-sm text-gray-600 space-y-1">
      <li>Designed and deployed a FastAPI microservice to ingest and resolve conflicts across concurrent multi-version configurations, cutting manual merge overhead by 80%</li>
      <li>Engineered a DAG-based execution scheduler in C++ for 30+ concurrent modules using topological sorting, resolving inter-process dependencies and reducing scheduling failures to 0%</li>
      <li>Built an LLM-driven triage agent that analyzed CI failure clusters, determined root causes and escalation paths, and created tickets through internal APIs using function calling, reducing escalation time by 20%</li>
      <li>Modernized legacy C++ modules via a model-based code-generation workflow, expanding unit test coverage and leading peer code reviews, reducing deployment effort by 25%</li>
      <li>Led production engineering and incident response for cloud-hosted VW integrations, using root-cause analysis to maintain 99.9% uptime and reduce recurring live outages by 25%</li>
    </ul>
  </div>
`;

const SKILLS_LINES = `
              <p><strong>Languages:</strong> Python, Java, JavaScript, TypeScript, C, C++, SQL, NoSQL, HTML/CSS</p>
              <p><strong>Systems & Backend:</strong> FastAPI, Node.js, Angular, React.js, Next.js, Spring Boot, Kafka, Redis, Elasticsearch</p>
              <p><strong>Infrastructure:</strong> Linux, TCP/IP Networking, Git, Docker, Kubernetes, Jenkins, AWS, CI/CD, MySQL, PostgreSQL, MongoDB</p>
              <p><strong>AI & Machine Learning:</strong> LLM agents & function calling, MCP, RAG, Sentence Transformers, XGBoost, Whisper (ASR), VLMs, SAM 3, scikit-learn</p>
              <p><strong>Practices:</strong> Distributed Systems, Load Balancing, System Design, Root Cause Analysis, Secure API Development</p>
              <p><strong>Collaboration:</strong> Agile, Cross-functional Teamwork, Process Improvement, Task Prioritization</p>`;

const PERSONAL_FALLBACKS = [
  "I can help you with contact information! Try asking about my email, GitHub, phone number, or location.",
  "I can tell you about my technical skills! Ask me about programming languages, frameworks, tools, or specific technologies I work with.",
  "I can help you with my resume and experience! Ask me about my education, work experience, or view my resume.",
  "I can tell you about my projects! Ask me about specific projects, technologies used, or my portfolio work.",
  "I can tell you about myself! Ask me about my background, interests, or what I'm currently working on.",
  "I'm here to help you learn about Vivek! You can ask me about his skills, projects, experience, contact information, or anything else. What would you like to know?",
];

const AI_UNAVAILABLE = "Sorry, I am having trouble connecting to my AI service right now. Please try again later, or ask me about Vivek's Independent Study, projects, experience, or skills.";

const GREETING = "Hi! I'm Vivek's chatbot. Ask about my Independent Study with Dr. Kang, or about my skills, projects, experience, or contact information.";

const HELP_TEXT = "I can help you learn about Vivek! Here are some things you can ask me about:\n\n• Independent Study with Dr. Kang\n• Skills and technologies\n• Projects and portfolio\n• Work experience and resume\n• Contact information\n• Personal background\n\nJust ask me anything!";

// Clearly about Vivek's independent study, from any chat
const INDEPENDENT_STUDY_REGEX = /(independent study|scan lab|sigray|physical ai project|aiiri|research assistant|\bgra\b|research experience|volunteer|\b(your|vivek'?s|his) (research|lab|annotation|eye[- ]?tracking|tobii|x-?ray))/i;
// Follow-ups that count as being about the independent study only inside the Research chat
const RESEARCH_FOLLOWUP_REGEX = /(research|tobii|eye[- ]?track|x-?ray|annotation|\bsam ?3\b|\bvlms?\b|\bvla\b|figma|training (site|website|video)|lab|study|tell me more|more details|physical ai|robotics|zmq|whisper|asr|audio)/i;

// Function to check if message is personal/about Vivek
function isPersonalQuestion(message: string): boolean {
  const personalKeywords = [
    'vivek', 'you', 'your', 'yourself', 'about you', 'your skills', 'your projects',
    'your experience', 'your background', 'your resume', 'your contact',
    'your education', 'your work', 'your portfolio', 'your github', 'your linkedin',
    'your email', 'your location', 'where are you from', 'what do you do',
    'what are you studying', 'what is your major', 'what is your degree',
    'what languages do you speak', 'what are your interests', 'what are your hobbies',
    'what are you working on', 'what projects have you built', 'what technologies do you know',
    'what is your experience', 'how long have you been coding', 'what is your goal',
    'what do you want to do', 'what are your plans', 'what is your dream job',
    'what companies do you want to work for', 'what internships are you looking for',
    'what is your availability', 'when can you start', 'what is your schedule',
    'what is your timezone', 'what is your availability for meetings',
    'what is your preferred contact method', 'how can i reach you',
    'what is your phone number', 'what is your address', 'what is your website',
    'tell me about', 'tell me about yourself', 'tell your background', 'who are you',
    'what about you', 'about yourself', 'your background', 'your story',
    'what do you do', 'what are you', 'what is your story', 'what is your background',
    'tell me more about you', 'tell me about your background', 'what is your experience',
    'what have you done', 'what have you worked on', 'what have you built',
    'what projects do you have', 'what skills do you have', 'what can you do',
    'what are you good at', 'what are you studying', 'what is your major',
    'what is your degree', 'what university', 'what college', 'what school',
    'where do you study', 'where are you studying', 'what year are you',
    'what semester', 'what grade', 'what level', 'what program',
    'what field', 'what area', 'what domain', 'what specialization',
    'what focus', 'what concentration', 'what track', 'what stream',
    'what branch', 'what department', 'what faculty', 'what school',
    'what institute', 'what academy', 'what university', 'what college',
    'what institution', 'what organization', 'what company', 'what firm',
    'what startup', 'what business', 'what venture', 'what enterprise',
    'what corporation', 'what organization', 'what association', 'what society',
    'what club', 'what group', 'what team', 'what crew', 'what squad',
    'what gang', 'what posse', 'what circle', 'what network', 'what community'
  ];
  
  const lowerMessage = message.toLowerCase();
  return personalKeywords.some(keyword => lowerMessage.includes(keyword.toLowerCase()));
}

// Plain-text profile so OpenAI can answer questions about Vivek that no card covers
const VIVEK_PROFILE = `
Name: Vivek Chenganassery. From Kerala, India; now in Gainesville, Florida. Speaks English, Malayalam, Hindi. National-level badminton player.
Availability: open to Summer 2027 internships and full-time roles starting after graduating in May 2027.
CURRENT STATUS (Fall 2026): full-time MS in Computer Science student at the University of Florida, graduating May 2027. Currently (1) working as a Graduate Research Assistant in the SCAN Lab (a job; hired by Dr. Kang), and (2) doing an Independent Study with Dr. Kang for course credit. These are two separate things. The Bosch job ended in May 2025.
Contact: email vivekc.mec@gmail.com, GitHub github.com/Vivekc815, LinkedIn linkedin.com/in/vivek-chenganassery-465473185.
Education: MS in Computer Science, University of Florida (Aug 2025 - May 2027); coursework: Machine Learning, Data Engineering, Advanced Data Structures, Data Science, Distributed Systems, Software Engineering. B.Tech in Electronics and Communication Engineering, Government Model Engineering College (APJ Abdul Kalam Kerala Technological University), 2018 - 2022.
PAST work (ended May 2025): Software Developer at Bosch, Coimbatore, India (Aug 2022 - May 2025): FastAPI microservice resolving conflicts across concurrent multi-version configurations (80% less manual merge work); DAG-based execution scheduler in C++ for 30+ concurrent modules using topological sorting (scheduling failures reduced to 0%); LLM-driven triage agent for CI failure clusters using function calling to create tickets (20% faster escalation); modernized legacy C++ via model-based code generation with more unit tests and peer code reviews (25% less deployment effort); production engineering and incident response for cloud-hosted VW integrations with root-cause analysis (99.9% uptime, 25% fewer recurring outages).
Independent Study with Dr. Kang (Fall 2026, University of Florida, for course credit; NOT the SCAN Lab job). It is four separate pieces of work, not a single focus: (1) a human-in-the-loop training dataset pipeline for the lab's VLM/VLA research (Aug-Sep 2026): turns multi-device audio of hands-on training sessions into a structured time-segmented dataset using Whisper large-v3 transcription, speaker diarization, cross-correlation sync, speaker matching, role assignment and LLM-based verification; benchmarked 4 speech-to-text models (Whisper large-v3 WER 0.112, faster-whisper 0.205, Vosk 0.269, Wav2Vec2 0.481); low-confidence segments go to human review; 100% agreement with a manually created reference dataset; (2) learned the full Tobii Pro Lab eye-tracking workflow and proposed running SAM 3 and VLMs on recordings to identify what a person is looking at; (3) explored detection and segmentation models starting with Meta SAM 3; (4) lab data-collection support: learned the humanoid-robot dataset recording setup (Tobii glasses, microphone, DSLR, GoPro) and trained other students to use it.
Graduate Research Assistant, SCAN Lab, University of Florida (Fall 2026, a job, hired by Dr. Kang; separate from the independent study): designed an interactive training website and video for the lab's Sigray X-ray machine as Figma prototypes with four modules (Machine Tour, X-ray Capabilities CT vs CL, Software & Automation, Imaging Setup); iterated with faculty feedback and it was approved to be built as a static site for internal lab training; helped run and organize the Sigray training recording sessions and produced demo videos.
Volunteer research at the AIIRI Lab, University of Florida (separate from both the independent study and the SCAN Lab job): Physical AI Project (Robotics) - built and tested Module 3 (Local Storage) in C++ with ZMQ session control, dual-trigger fsync durability and 1Hz telemetry; merged Module 1's integration branch and tested on real lab hardware, debugging a Unix-socket permissions issue.
Projects: TCP Load Balancer, Layer 4, written from scratch in C++ on Linux (github.com/Vivekc815/TCP_Layer4_Load_Balancer): one epoll event loop per worker thread with SO_REUSEPORT so the kernel spreads connections across cores; fully non-blocking I/O including non-blocking backend connects; lock-free shared state with std::atomic and thread_local per-thread connection maps; three algorithms: round-robin (global atomic counter), least-connections (live per-backend counts), consistent hashing on client IP with 100 virtual nodes per backend; buffers partial writes in order and applies backpressure (stops reading from the sender while the receiver is full); active health checks every 1s via timerfd (3 fails = DOWN, 2 successes = UP) plus passive checks (a failed real connection marks the backend DOWN immediately) and retries the client on another backend up to 3 times; graceful draining via a 'drain <port>' command; benchmarked with wrk at 50,000 concurrent connections: 180K req/sec, p99 4.2 ms; chaos-tested with Linux tc packet loss and latency, failed backends evicted within 3 s; built incrementally in 7 steps (echo server, blocking proxy, epoll proxy, load balancing, health checks, draining and multithreading) in a Docker Ubuntu environment. Dynamic Pricing Engine (Python, FastAPI, PostgreSQL, Redis, Kafka, XGBoost, Elasticsearch, Docker, Kubernetes/EKS; 414 req/sec, 3ms median latency). Domain-Agnostic Log Intelligence Framework (Sentence Transformers, K-Means, MCP orchestrator over 6.8M log rows; 2x root-cause accuracy, ~7x fewer tokens vs flat RAG). Talk2DB (natural language to SQL, Next.js, OpenAI). Tweet Sentiment Analyzer (Next.js, FastAPI, scikit-learn). This AI portfolio. E-Compare (React, Node.js price comparison). Blackboard (Flutter, Firebase education app).
Skills: Python, Java, JavaScript, TypeScript, C, C++, SQL, NoSQL, HTML/CSS; FastAPI, Node.js, Angular, React, Next.js, Spring Boot, Kafka, Redis, Elasticsearch; Linux, TCP/IP networking, Git, Docker, Kubernetes, Jenkins, AWS, CI/CD, MySQL, PostgreSQL, MongoDB; LLM agents, MCP, RAG; distributed systems, load balancing, system design, root cause analysis.
`;

const PROFILE_SYSTEM_PROMPT = `You are the chatbot on Vivek Chenganassery's portfolio website, speaking for Vivek in the first person ("I", "my"). Answer the visitor's question using ONLY the profile below. Use past tense for past roles and present tense only for CURRENT STATUS. Never mention pay, salary, or whether a role is paid. When mentioning the independent study, call it an "independent study with Dr. Kang" and, if describing it, mention all four pieces of work briefly instead of picking one as the focus. If the profile does not cover it, say you don't have that detail and suggest emailing vivekc.mec@gmail.com. Never invent facts, numbers, grades, job titles, or employers. Vivek's Graduate Research Assistant role (SCAN Lab) covers ONLY the Sigray training website work; everything else listed under the independent study is independent study, not the paid role. The Physical AI robotics project is volunteer work at the AIIRI Lab. Keep answers friendly and under 120 words. Plain text only, no markdown.

PROFILE:
${VIVEK_PROFILE}`;

const GENERAL_SYSTEM_PROMPT = 'You are a helpful AI assistant. Provide clear, concise, and accurate responses to technical and general questions. Keep responses under 200 words unless more detail is specifically requested.';

// Function to call OpenAI API
async function callOpenAI(message: string, systemPrompt: string = GENERAL_SYSTEM_PROMPT): Promise<string | null> {
  if (!process.env.OPENAI_API_KEY) {
    console.error('OPENAI_API_KEY is not set (add it in .env.local locally, or in Vercel > Settings > Environment Variables)');
    return null;
  }
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
        messages: [
          {
            role: 'system',
            content: systemPrompt
          },
          {
            role: 'user',
            content: message
          }
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status} ${(await response.text()).slice(0, 300)}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || null;
  } catch (error) {
    console.error('OpenAI API error:', error);
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    let body: { message?: unknown; context?: unknown };
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Request body must be valid JSON' }, { status: 400 });
    }
    const message = typeof body?.message === 'string' ? body.message.trim().slice(0, 2000) : '';
    const context = typeof body?.context === 'string' ? body.context : 'general';

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Convert message to lowercase for easier matching
    const lowerMessage = message.toLowerCase();

    // Handle different contexts
    let response = '';
    let source = 'ai';
    let image = null;

    console.log('API received:', { message, context, lowerMessage });

    // Plain greetings ("hi", "hey", "hello there!") get Vivek's greeting instead of going to OpenAI
    if (/^\s*(hi+|hey+|hello+|hiya|yo|hola|howdy|good (morning|afternoon|evening))( there)?\s*[!.?]*\s*$/i.test(lowerMessage)) {
      return NextResponse.json({ message: GREETING, source: 'custom', image });
    }

    if (/^\s*(help|what can you do)\s*[!.?]*\s*$/i.test(lowerMessage)) {
      return NextResponse.json({ message: HELP_TEXT, source: 'custom', image });
    }

    // Independent Study card: answer directly for research / independent study questions
    if (INDEPENDENT_STUDY_REGEX.test(lowerMessage) || (context === 'research' && RESEARCH_FOLLOWUP_REGEX.test(lowerMessage))) {
      return NextResponse.json({ message: INDEPENDENT_STUDY_CARD + '<div class="mt-3"></div>' + GRA_CARD + '<div class="mt-3"></div>' + RESEARCH_CARD, source: 'custom', image });
    }

    // Check if this is a personal question about Vivek
    if (isPersonalQuestion(message)) {
      console.log('Personal question detected, using local responses');
      source = 'custom'; // Set source to 'custom' for personal questions

      // UNIVERSAL SKILLS CARD: If the message is about skills, always show the skills card
      if (/(skill|skills|technology|technologies|tech|programming)/i.test(lowerMessage)) {
        response = `
          <div class="rounded-xl bg-white/80 shadow p-4 flex flex-col gap-2">
            <div class="font-semibold text-lg flex items-center gap-2">
              💻 Technical Skills
            </div>
            <div class="text-gray-700">${SKILLS_LINES}
            </div>
          </div>
        `;
        return NextResponse.json({ message: response, source, image });
      }

      switch (context) {
        case 'contact':
          if (lowerMessage.includes('email') || lowerMessage.includes('mail') || lowerMessage.includes('contact')) {
            response = `
              <div class="rounded-xl bg-white/80 shadow p-4 flex flex-col gap-2">
                <div class="font-semibold text-lg flex items-center gap-2">
                  📧 Contact Information
                </div>
                <div class="text-gray-700">
                  <p><strong>Email:</strong> <a href="mailto:vivekc.mec@gmail.com" class="text-blue-600 hover:underline">vivekc.mec@gmail.com</a></p>
                  <p><strong>GitHub:</strong> <a href="https://github.com/Vivekc815" target="_blank" class="text-blue-600 hover:underline">github.com/Vivekc815</a></p>
                  <p><strong>Phone:</strong> <a href="tel:+918157004667" class="text-blue-600 hover:underline">+91 8157004667</a></p>
                  <p><strong>Location:</strong> Kerala, India</p>
                </div>
              </div>
            `;
          } else {
            response = "I can help you with contact information! Try asking about my email, GitHub, phone number, or location.";
          }
          break;

        case 'skills':
          // Only respond with skills card if the message explicitly mentions skills or related terms
          if (/(skill|skills|technology|technologies|tech|programming)/i.test(lowerMessage)) {
            response = `
              <div class="rounded-xl bg-white/80 shadow p-4 flex flex-col gap-2">
                <div class="font-semibold text-lg flex items-center gap-2">
                  💻 Technical Skills
                </div>
                <div class="text-gray-700">${SKILLS_LINES}
                </div>
              </div>
            `;
          } else {
            response = "I can tell you about my technical skills! Ask me about programming languages, frameworks, tools, or specific technologies I work with.";
          }
          break;

        case 'resume':
          if (lowerMessage.includes('resume') || lowerMessage.includes('cv') || lowerMessage.includes('experience') || lowerMessage.includes('work')) {
            response = `
              <div class="rounded-xl bg-white/80 shadow p-4 flex flex-col gap-2">
                <div class="font-semibold text-lg flex items-center gap-2">
                  📄 Resume & Experience
                </div>
                <div class="flex gap-4">
                  <img src="/vivek.jpg" alt="Vivek's Photo" class="w-24 h-24 rounded-full object-cover border-2 border-green-400 shadow-md" />
                  <div class="text-gray-700 flex-1">
                    <p><strong>Education:</strong> MS in Computer Science, University of Florida (Aug 2025 – May 2027); B.Tech in Electronics and Communication Engineering, APJ Abdul Kalam Kerala Technological University (2018 – 2022)</p>
                    <p><strong>Current Role:</strong> MS in CS Student at University of Florida</p>
                    <p><strong>Graduate Research Assistant:</strong> SCAN Lab, University of Florida (Fall 2026): Sigray X-ray training website</p>
                    <p><strong>Independent Study:</strong> with Dr. Kang, University of Florida (Fall 2026)</p>
                    <p><strong>Previous Experience:</strong> Software Developer at Bosch (Aug 2022 – May 2025)</p>
                    <p><strong>Research:</strong> Volunteer on the Physical AI (Robotics) project at UF's AIIRI Lab</p>
                    <div class="mt-3 space-y-2">
                      <p><strong>View Resume:</strong></p>
                      <div class="bg-gray-50 rounded-lg p-4 border border-gray-200">
                        <iframe 
                          src="/Vivek_Resume.pdf#toolbar=0&navpanes=0&scrollbar=0" 
                          class="w-full h-96 rounded border border-gray-300"
                          title="Vivek's Resume"
                        ></iframe>
                      </div>
                      <p class="text-sm text-gray-600">
                        <a href="/Vivek_Resume.pdf" target="_blank" class="text-blue-600 hover:underline flex items-center gap-1">
                          📥 Download Resume (PDF)
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div class="mt-3">${BOSCH_CARD}</div>
              <div class="mt-3">${GRA_CARD}</div>
              <div class="mt-3">${INDEPENDENT_STUDY_CARD}</div>
              <div class="mt-3">${RESEARCH_CARD}</div>
            `;
          } else {
            response = "I can help you with my resume and experience! Ask me about my education, work experience, or view my resume.";
          }
          break;

        case 'projects':
          if (lowerMessage.includes('project') || lowerMessage.includes('work') || lowerMessage.includes('portfolio') || lowerMessage.includes('app')) {
            response = `
              <div class="mb-3">${INDEPENDENT_STUDY_CARD}</div>
              <div class="mb-3">${GRA_CARD}</div>
              <div class="mb-3">${RESEARCH_CARD}</div>
              <div class="rounded-xl bg-white/80 shadow p-4 flex flex-col gap-2">
                <div class="font-semibold text-lg flex items-center gap-2">
                  🚀 Projects
                </div>
                <div class="text-gray-700 space-y-3">
                  <div>
                    <p><strong>1. TCP Load Balancer — L4 Load Balancing System</strong></p>
                    <p class="text-xs text-emerald-700 ml-4 font-semibold">C++ · epoll · Linux Networking</p>
                    <p class="text-sm text-gray-600 ml-4">Built an L4 TCP load balancer in C++ (epoll async I/O) with round-robin, least-connections, and consistent hashing across 5 backends</p>
                    <p class="text-sm text-gray-600 ml-4">Benchmarked with wrk under 50,000 concurrent connections: 180K req/sec with p99 latency of 4.2ms</p>
                    <p class="text-sm text-gray-600 ml-4">Multi-threaded epoll event loops with SO_REUSEPORT, lock-free atomics, backpressure, and active + passive health checks with graceful draining</p>
                    <p class="text-sm text-gray-600 ml-4">Chaos-tested with Linux tc (packet loss, latency); failed backends evicted within 3 seconds</p>
                    <p class="text-sm text-blue-600 ml-4"><a href="https://github.com/Vivekc815/TCP_Layer4_Load_Balancer" target="_blank" rel="noopener noreferrer" class="hover:underline">💻 Source on GitHub</a></p>
                  </div>

                  <div>
                    <p><strong>2. Dynamic Pricing Engine</strong></p>
                    <p class="text-xs text-emerald-700 ml-4 font-semibold">Python · FastAPI · PostgreSQL · Redis · Kafka · XGBoost · Elasticsearch · Docker</p>
                    <p class="text-sm text-gray-600 ml-4">Built a real-time pricing engine with XGBoost surge predictions: 414 req/sec, 3ms median latency, 100% success</p>
                    <p class="text-sm text-gray-600 ml-4">Decoupled reads/writes via Redis and async Kafka; autoscaled on Kubernetes/EKS with sub-5ms latency at 2x traffic</p>
                  </div>

                  <div>
                    <p><strong>3. Domain-Agnostic Log Intelligence Framework</strong></p>
                    <p class="text-xs text-emerald-700 ml-4 font-semibold">Python · Sentence Transformers · K-Means · MCP</p>
                    <p class="text-sm text-gray-600 ml-4">Built a log intelligence pipeline over a 1.5GB corpus (6.8M rows) using Sentence Transformer embeddings, K-Means clustering, and an MCP-based orchestrator to narrow 6.8M rows to ~40 high-signal candidates per query</p>
                    <p class="text-sm text-gray-600 ml-4">Mitigated LLM hallucination via high-signal context constraints: 2x root-cause accuracy and ~7x fewer tokens vs. flat RAG on a 10-incident benchmark</p>
                  </div>

                  <div>
                    <p><strong>4. Talk2DB - AI-powered Natural Language to SQL Converter</strong></p>
                    <p class="text-sm text-gray-600 ml-4">Built with Next.js 15, TypeScript, and OpenAI GPT-3.5-turbo API</p>
                    <p class="text-sm text-gray-600 ml-4">Features modern UI with Framer Motion animations and responsive design</p>
                    <p class="text-sm text-gray-600 ml-4">Implements RESTful API endpoints with comprehensive error handling</p>
                    <p class="text-sm text-gray-600 ml-4">Enables users to convert natural language queries to SQL statements instantly</p>
                    <p class="text-sm text-blue-600 ml-4"><a href="https://talk2-db-vivek-s-projects-944930d9.vercel.app/" target="_blank" class="hover:underline">🌐 Live Demo</a></p>
                  </div>
                  
                  <div>
                    <p><strong>5. Tweet Sentimental Analyzer Beta</strong></p>
                    <p class="text-sm text-gray-600 ml-4">Tweet Sentiment Analyzer | Next.js, TypeScript, Python, FastAPI, scikit-learn</p>
                    <p class="text-sm text-gray-600 ml-4">Built full-stack ML web app with custom sentiment analysis model</p>
                    <p class="text-sm text-gray-600 ml-4">Deployed on Railway (backend) and Vercel (frontend) with cross-platform compatibility</p>
                    <p class="text-sm text-gray-600 ml-4">Implemented real-time API integration between React frontend and Python ML backend</p>
                    <p class="text-sm text-blue-600 ml-4"><a href="https://twitter-sentimental-beta.vercel.app/" target="_blank" class="hover:underline">🌐 Live Demo</a></p>
                  </div>
                  
                  <div>
                    <p><strong>6. AI Portfolio</strong></p>
                    <p class="text-sm text-gray-600 ml-4">This portfolio website with AI chatbot integration</p>
                  </div>
                  
                  <div>
                    <p><strong>7. E-Compare</strong></p>
                    <p class="text-sm text-gray-600 ml-4">Developed an application using React.js for the frontend and Node.js powered by Express for the backend</p>
                    <p class="text-sm text-gray-600 ml-4">Assists customers to make better buys across e-commerce websites</p>
                    <p class="text-sm text-gray-600 ml-4">Allows users to search for a product, compare prices across various e-commerce websites</p>
                    <p class="text-sm text-gray-600 ml-4">Returns the best possible cost for the product with consolidated price list</p>
                  </div>
                  
                  <div>
                    <p><strong>8. Blackboard</strong></p>
                    <p class="text-sm text-gray-600 ml-4">Contributed to develop an application based on Flutter for educational purposes</p>
                    <p class="text-sm text-gray-600 ml-4">Acts as an interface application between faculty, admin, and students</p>
                    <p class="text-sm text-gray-600 ml-4">Built using Flutter for frontend and Firebase for backend development</p>
                    <p class="text-sm text-gray-600 ml-4">Uses Firebase authentication, Cloud Firestore, and Firebase Cloud Messaging for real-time features</p>
                  </div>
                </div>
              </div>
            `;
          } else {
            response = "I can tell you about my projects! Ask me about specific projects, technologies used, or my portfolio work.";
          }
          break;

        case 'me':
          // If the message is about skills, show the skills card
          if (/(skill|skills|technology|technologies|tech|programming)/i.test(lowerMessage)) {
            response = `
              <div class="rounded-xl bg-white/80 shadow p-4 flex flex-col gap-2">
                <div class="font-semibold text-lg flex items-center gap-2">
                  💻 Technical Skills
                </div>
                <div class="text-gray-700">${SKILLS_LINES}
                </div>
              </div>
            `;
          } else if ((/about yourself|who are you|tell me about yourself|about me|yourself|who are you|who am i|who is vivek/i.test(lowerMessage))) {
            response = `
              <div class="rounded-xl bg-white/80 shadow p-4 flex flex-col gap-2">
                <div class="font-semibold text-lg flex items-center gap-2">
                  👨‍💻 About Me
                </div>
                <div class="flex gap-4">
                  <img src="/vivek.jpg" alt="Vivek's Photo" class="w-32 h-32 rounded-full object-cover border-2 border-green-400 shadow-md" />
                  <div class="text-gray-700 flex-1">
                    <p>Hi! I'm Vivek, a passionate Computer Science student and developer from Kerala, India.</p>
                    <p><strong>Education:</strong> B.Tech in Electronics and Communication Engineering and MS in CS student at University of Florida, Expected 2027</p>
                    <p><strong>Interests:</strong> Distributed Systems, Backend Engineering, AI/ML, Robotics</p>
                    <p><strong>Currently:</strong> MS CS student at UF, Graduate Research Assistant in the SCAN Lab, and doing an Independent Study with Dr. Kang</p>
                    <p><strong>Experience:</strong> Software Developer at Bosch for nearly 3 years (Aug 2022 – May 2025), complemented by years of consistent hands-on work in personal projects and competitive coding.</p>
                    <p><strong>Goal:</strong> To create impactful software solutions and contribute to the tech community</p>
                    <p><strong>Languages:</strong> English, Malayalam, Hindi</p>
                    <p><strong>Fun Fact:</strong> My code runs better than my sleep schedule! 😄</p>
                  </div>
                </div>
              </div>
            `;
          } else {
            response = "I can tell you about myself! Ask me about my background, interests, or what I'm currently working on.";
          }
          break;

        default:
          // General personal responses
          if (/\b(hello|hi|hey)\b/.test(lowerMessage)) {
            response = GREETING;
          } else if (lowerMessage.includes('help') || lowerMessage.includes('what can you do')) {
            response = HELP_TEXT;
          } else if (/internship|looking for (a |new )?(job|role|position)|job (search|hunt)|opportunit|full[- ]?time|hiring|available|availability/.test(lowerMessage)) {
            response = `
              <div class="rounded-xl bg-white/80 shadow p-4 flex flex-col gap-2">
                <div class="font-semibold text-lg flex items-center gap-2">
                  🟢 Open to Internships & Full-Time Roles
                </div>
                <div class="text-gray-700">
                  Yes! I'm actively looking for <strong>Summer 2027 internships</strong> and <strong>full-time roles</strong> starting after I graduate in <strong>May 2027</strong>.<br/>
                  I'm interested in roles in web development, software engineering, and AI/ML.<br/>
                  Feel free to reach out if you have an opportunity or want to collaborate!
                </div>
              </div>
            `;
          } else if (lowerMessage.includes('background') && !lowerMessage.includes('education') && !lowerMessage.includes('study')) {
            response = `
              <div class="rounded-xl bg-white/80 shadow p-4 flex flex-col gap-2">
                <div class="font-semibold text-lg flex items-center gap-2">
                  🎓 Educational Background
                </div>
                <div class="flex gap-4">
                  <img src="/vivek.jpg" alt="Vivek's Photo" class="w-24 h-24 rounded-full object-cover border-2 border-green-400 shadow-md" />
                  <div class="text-gray-700 flex-1">
                    <p><strong>Undergraduate:</strong> I completed my UG from Government Model Engineering College in Electronics and Communication Engineering</p>
                    <p><strong>Current:</strong> MS in Computer Science student at University of Florida, Expected 2027</p>
                    <p><strong>Experience:</strong> Software Developer at Bosch for nearly 3 years (Aug 2022 – May 2025)</p>
                    <p><strong>Focus:</strong> Web Development, AI/ML, Embedded Systems, and Software Engineering</p>
                  </div>
                </div>
              </div>
            `;
          } else if (/about (yourself|you\b|vivek)|who are you|who is vivek|introduce yourself/.test(lowerMessage)) {
            response = `
              <div class="rounded-xl bg-white/80 shadow p-4 flex flex-col gap-2">
                <div class="font-semibold text-lg flex items-center gap-2">
                  👨‍💻 About Me
                </div>
                <div class="flex gap-4">
                  <img src="/vivek.jpg" alt="Vivek's Photo" class="w-32 h-32 rounded-full object-cover border-2 border-green-400 shadow-md" />
                  <div class="text-gray-700 flex-1">
                    <p>Hi! I'm Vivek, a passionate Computer Science student and developer from Kerala, India.</p>
                    <p><strong>Education:</strong> B.Tech in Electronics and Communication Engineering and MS in CS student at University of Florida, Expected 2027</p>
                    <p><strong>Interests:</strong> Distributed Systems, Backend Engineering, AI/ML, Robotics</p>
                    <p><strong>Currently:</strong> MS CS student at UF, Graduate Research Assistant in the SCAN Lab, and doing an Independent Study with Dr. Kang</p>
                    <p><strong>Experience:</strong> Software Developer at Bosch for nearly 3 years (Aug 2022 – May 2025), complemented by years of consistent hands-on work in personal projects and competitive coding.</p>
                    <p><strong>Goal:</strong> To create impactful software solutions and contribute to the tech community</p>
                    <p><strong>Languages:</strong> English, Malayalam, Hindi</p>
                    <p><strong>Fun Fact:</strong> My code runs better than my sleep schedule! 😄</p>
                  </div>
                </div>
              </div>
            `;
          } else if (/education|\bstudy|university|college|degree|\bug\b|undergrad|masters?\b/.test(lowerMessage)) {
            response = `
              <div class="rounded-xl bg-white/80 shadow p-4 flex flex-col gap-2">
                <div class="font-semibold text-lg flex items-center gap-2">
                  🎓 Education
                </div>
                <div class="flex gap-4">
                  <img src="/vivek.jpg" alt="Vivek's Photo" class="w-24 h-24 rounded-full object-cover border-2 border-green-400 shadow-md" />
                  <div class="text-gray-700 flex-1">
                    <p><strong>Current:</strong> MS in Computer Science at University of Florida</p>
                    <p><strong>Dates:</strong> Aug 2025 – May 2027</p>
                    <p><strong>Coursework:</strong> Machine Learning, Data Engineering, Advanced Data Structures, Data Science, Distributed Systems, Software Engineering</p>
                    <p><strong>Undergraduate:</strong> B.Tech in Electronics and Communication Engineering, Government Model Engineering College (APJ Abdul Kalam Kerala Technological University), 2018 – 2022</p>
                    <p><strong>Focus Areas:</strong> Distributed Systems, Backend Engineering, AI/ML, Robotics</p>
                    <p><strong>Current Status:</strong> Graduate student building innovative projects</p>
                  </div>
                </div>
              </div>
            `;
          } else if (/experience|work history|career|where (have|did) you work|previous (job|role)/.test(lowerMessage)) {
            response = `
              <div class="rounded-xl bg-white/80 shadow p-4 flex flex-col gap-2">
                <div class="font-semibold text-lg flex items-center gap-2">
                  💼 Experience
                </div>
                <div class="flex gap-4">
                  <img src="/vivek.jpg" alt="Vivek's Photo" class="w-24 h-24 rounded-full object-cover border-2 border-green-400 shadow-md" />
                  <div class="text-gray-700 flex-1">
                    <p><strong>Current Role:</strong> MS in CS Student at University of Florida</p>
                    <p><strong>Graduate Research Assistant:</strong> SCAN Lab, University of Florida (Fall 2026): Sigray X-ray training website</p>
                    <p><strong>Independent Study:</strong> with Dr. Kang, University of Florida (Fall 2026)</p>
                    <p><strong>Previous Experience:</strong> Software Developer at Bosch (Aug 2022 – May 2025)</p>
                    <p><strong>Research:</strong> Volunteer on the Physical AI (Robotics) project at UF's AIIRI Lab</p>
                    <p><strong>Specialties:</strong> Distributed systems, backend (FastAPI, Kafka, Redis), C++ systems, LLM agents</p>
                    <p><strong>Looking For:</strong> Summer 2027 internships and full-time roles (graduating May 2027)</p>
                  </div>
                </div>
              </div>
              <div class="mt-3">${BOSCH_CARD}</div>
              <div class="mt-3">${GRA_CARD}</div>
              <div class="mt-3">${INDEPENDENT_STUDY_CARD}</div>
              <div class="mt-3">${RESEARCH_CARD}</div>
            `;
          } else {
            response = "I'm here to help you learn about Vivek! You can ask me about his skills, projects, experience, contact information, or anything else. What would you like to know?";
          }
          break;
      }

      // No card matched: let OpenAI answer from Vivek's profile, keeping the canned reply if it fails
      if (PERSONAL_FALLBACKS.includes(response)) {
        const answer = await callOpenAI(message, PROFILE_SYSTEM_PROMPT);
        // AI text is shown as a trusted 'Vivek' reply, so strip anything HTML-like
        if (answer) response = answer.replace(/</g, '‹').replace(/>/g, '›');
      }
    } else {
      // This is a general/technical question, use OpenAI
      console.log('General/technical question detected, using OpenAI');
      source = 'openai';
      response = (await callOpenAI(message)) ?? AI_UNAVAILABLE;
    }

    console.log('API response:', { response, source, image });
    
    return NextResponse.json({
      message: response,
      source: source,
      image: image
    });

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 