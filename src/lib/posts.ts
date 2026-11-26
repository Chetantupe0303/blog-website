import { Post, Category, Tag, Author } from '@/types/blog';

export const authors: Record<string, Author> = {
  elena: {
    id: 'elena',
    name: 'Elena Vance',
    role: 'Principal Design Technologist & Essayist',
    bio: 'Investigating the friction between human perception and digital abstractions. Former lead at Typeform, contributing editor at Monograph.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    handle: '@elenavance',
    twitter: 'https://twitter.com',
    github: 'https://github.com',
  },
  marcus: {
    id: 'marcus',
    name: 'Marcus Thorne',
    role: 'Staff Systems Architect & Writer',
    bio: 'Obsessed with software durability, tactile hardware controls, and intentional programming workflows that withstand time.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    handle: '@mthorne',
    twitter: 'https://twitter.com',
    github: 'https://github.com',
  },
  clara: {
    id: 'clara',
    name: 'Clara Sterling',
    role: 'Typographer & Research Fellow',
    bio: 'Studying the history of editorial layouts, micro-typography on retina displays, and the psychological weight of whitespace.',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    handle: '@clarasterling',
    twitter: 'https://twitter.com',
  },
};

export const categories: Category[] = [
  {
    id: 'craftsmanship',
    name: 'Craft & Design',
    slug: 'craft-and-design',
    description: 'Reflections on deliberate aesthetics, typography, physical materials, and tools designed to age with dignity.',
  },
  {
    id: 'technology',
    name: 'Intentional Tech',
    slug: 'intentional-tech',
    description: 'System architectures, local-first computing, and engineering paradigms that serve human agency over extraction.',
  },
  {
    id: 'culture',
    name: 'Small Web & Culture',
    slug: 'small-web-and-culture',
    description: 'Quiet internet spaces, digital gardens, slow publishing, and rediscovering human intimacy on the web.',
  },
  {
    id: 'living',
    name: 'Mindful Living',
    slug: 'mindful-living',
    description: 'Tactile rituals, analog routines, deep work sanctuaries, and navigating focus in an era of hyper-acceleration.',
  },
];

export const allTags: Tag[] = [
  { id: 'typography', name: 'Typography', slug: 'typography' },
  { id: 'design-systems', name: 'Design Systems', slug: 'design-systems' },
  { id: 'hardware', name: 'Tactile Hardware', slug: 'tactile-hardware' },
  { id: 'local-first', name: 'Local-First', slug: 'local-first' },
  { id: 'deep-work', name: 'Deep Work', slug: 'deep-work' },
  { id: 'minimalism', name: 'Minimalism', slug: 'minimalism' },
  { id: 'editorial', name: 'Editorial Design', slug: 'editorial-design' },
  { id: 'architecture', name: 'Architecture', slug: 'architecture' },
  { id: 'digital-gardens', name: 'Digital Gardens', slug: 'digital-gardens' },
];

export const samplePosts: Post[] = [
  {
    id: 'post-1',
    slug: 'crafting-digital-tools-that-age-gracefully',
    title: 'The Lost Art of Crafting Digital Tools that Age Gracefully',
    subtitle: 'Why modern software decays within seasons, and what we can learn from watchmakers, bookbinders, and early workstation designers.',
    excerpt: 'Most software is engineered to expire: framework churn, deprecated APIs, and ephemeral interface trends. What would it mean to design user interfaces and software systems with a fifty-year horizon?',
    publishedAt: '2026-11-18',
    readingTime: '7 min read',
    wordCount: 1420,
    category: categories[0],
    tags: [allTags[1], allTags[6], allTags[5]],
    author: authors.elena,
    featured: true,
    coverImage: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1600&q=85',
    coverImageAlt: 'A classic mechanical typewriter resting beside a handcrafted leather notebook and fountain pen',
    coverCaption: 'Physical tools develop patina; digital tools merely break. How might we invert this paradigm?',
    headings: [
      { id: 'the-ephemerality-trap', text: 'The Ephemerality Trap in Modern Software', level: 2 },
      { id: 'patina-versus-entropy', text: 'Patina Versus Entropy: The Physical Analogy', level: 2 },
      { id: 'principles-of-durable-design', text: 'Three Principles of Durable Interface Design', level: 2 },
      { id: 'the-code-we-leave-behind', text: 'The Code We Leave Behind', level: 3 },
      { id: 'closing-thoughts', text: 'Toward a Fifty-Year Mindset', level: 2 },
    ],
    content: `
When you pick up a mechanical camera from 1968—say, an Olympus Trip 35 or an all-brass Leica M4—the controls communicate their mechanical intent through heft, resistance, and knurled metal. The shutter button gives under your fingertip with an unambiguous mechanical threshold. Decades of thumb grease have polished the sharp chamfers; the black enamel has worn away at the corners to reveal the warm gold of raw brass. This transformation is not decay; it is *patina*. It is evidence of human companionship.

Compare this with opening an application built seven years ago. The cloud authentication handshake times out against a decommissioned auth server. The custom web fonts fail to load because their CDN endpoint returned a 404. Three design system overhauls have rendered the layout awkward and misplaced, while the underlying runtime complains about obsolete cryptographic cipher suites.

Modern software does not accumulate patina. It succumbs to bitrot and stylistic exhaustion.

> "A tool ought to respect the longevity of the craftsman. If a chairmaker must repurchase and relearn their chisels every six months, they cease being a maker and become merely a consumer of tools."

## The Ephemerality Trap in Modern Software

Why does our software age so poorly? The answer lies not merely in rapid technological progress, but in our implicit philosophy of obsolescence. In the rush to deliver quarterly metrics and adopt every nascent framework, we optimize for *construction speed* over *enduring maintenance*.

Consider the lifecycle of a typical web application:
- **Year 1:** Pristine greenfield codebase, strict linting, optimistic roadmap.
- **Year 2:** New state management libraries displace previous paradigms; minor breaking upgrades accumulate.
- **Year 3:** Core dependencies receive critical vulnerabilities; engineers dread touching foundational modules.
- **Year 5:** The team proposes a complete ground-up rewrite rather than repair the existing scaffolding.

This cycle is not an inevitable consequence of computer science. It is an economic and cultural pathology.

## Patina Versus Entropy: The Physical Analogy

In physical engineering, durability is achieved through **modularity of wear**. A bicycle tire wears out, but the frame remains true for half a century. When the chain stretches, you replace only the chain links, leaving the bottom bracket untouched.

In contrast, our digital architectures are frequently monolithic webs of tightly coupled transient dependencies. When a remote API changes its JSON payload format, the client rendering engine can crumble entirely.

\`\`\`typescript
// The Fragile Approach: Implicit external reliance
export async function fetchDocument(id: string) {
  const res = await fetch(\`https://api.ephemeral-saas.com/v1/docs/\${id}\`);
  return res.json(); // What happens when the SaaS vendor pivots?
}

// The Durable Approach: Isolated boundary with local preservation
export async function fetchWithLocalCache<T>(
  key: string,
  remoteFallback: () => Promise<T>,
  localStore: DurableStorage<T>
): Promise<T> {
  const cached = await localStore.get(key);
  if (cached) return cached;
  
  try {
    const fresh = await remoteFallback();
    await localStore.set(key, fresh);
    return fresh;
  } catch (err) {
    console.warn('Network boundary failed, falling back to cached state.');
    return localStore.getLatestValid(key);
  }
}
\`\`\`

## Three Principles of Durable Interface Design

If we aspire to create digital products that our children could inspect and find functional, we must orient our craftsmanship around three tenets:

1. **Standardize on Human Physiology, Not Screen Ratios:** Our fingers, visual saccades, and cognitive spans do not change across decades. An interface that honors comfortable line lengths (60 to 75 characters) and generous line heights will remain legible indefinitely.
2. **Plain-Text Foundations:** Every piece of intellectual work stored in a proprietary binary format is a hostage to fortune. Plain text, Markdown, and SQLite files written in 2004 open effortlessly in 2026.
3. **Graceful Offline Degeneracy:** A software tool should function when unplugged from the global cloud apparatus. An authoring tool should never refuse to accept keystrokes because an internet service provider in another continent experienced packet loss.

### The Code We Leave Behind

When we write clean, unadorned code using web standards—semantic HTML, standard CSS variables, and resilient progressive enhancement—we honor the reader. We ensure that our work does not vanish the moment a third-party server ceases billing.

## Toward a Fifty-Year Mindset

Building for the long horizon changes the temperament of the designer. You stop chasing micro-interactions that feel novelty-fresh for three days. You stop reaching for three-hundred-megabyte dependencies to format dates. Instead, you develop an appreciation for quiet margins, rock-solid typographic hierarchies, and software that simply works, day after unheralded day.
    `,
  },
  {
    id: 'post-2',
    slug: 'why-we-yearn-for-physical-controls',
    title: 'Why We Yearn for Physical Controls in an Omnipresent Glass World',
    subtitle: 'From aircraft cockpits to microwave ovens, flat capacitive touchscreens have replaced tactile intuition. The ergonomic rebellion is underway.',
    excerpt: 'Touchscreens are economically irresistible for manufacturers, but psychologically impoverishing for humans. Exploring the cognitive science of muscle memory and haptic resistance.',
    publishedAt: '2026-11-14',
    readingTime: '6 min read',
    wordCount: 1280,
    category: categories[0],
    tags: [allTags[2], allTags[0], allTags[5]],
    author: authors.marcus,
    coverImage: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=1600&q=85',
    coverImageAlt: 'Vintage audio mixing console with analog rotary knobs and mechanical faders',
    coverCaption: 'Analog rotary encoders provide continuous tactile feedback that no flat piece of gorilla glass can replicate.',
    headings: [
      { id: 'the-touchscreen-conquest', text: 'The Touchscreen Conquest and its Discontents', level: 2 },
      { id: 'proprioception-and-glance', text: 'Proprioception: Knowing Without Looking', level: 2 },
      { id: 'the-haptic-counterrevolution', text: 'The Emerging Haptic Counter-Revolution', level: 2 },
      { id: 'designing-for-the-fingertip', text: 'Designing Digital Interfaces That Respect Tactile Cognition', level: 3 },
    ],
    content: `
Step into a modern automobile, and you are greeted by an illuminated expanse of glossy black capacitive glass. To adjust the cabin temperature by two degrees, you must take your eyes off the highway, navigate a nested software menu, and visually confirm your fingertip's alignment with an untextured icon.

Forty years ago, the driver did not glance away. Their right hand drifted instinctively to a ridged rotary dial, felt two satisfying physical detents—*click, click*—and returned to the steering wheel. The entire transaction occurred through **proprioception**, the human body's subconscious sense of its own position and movement in three-dimensional space.

Glass flatlines proprioception. On glass, every button feels identical: smooth, cold, and utterly indifferent to your tactile inquiry.

## The Touchscreen Conquest and its Discontents

The ascendancy of the touchscreen was driven by commercial economics, not ergonomic superiority. For a manufacturer, a software-rendered button costs zero dollars in tooling, assembly lines, or physical switch inventories. A touchscreen can be updated after shipment; it is endlessly reconfigurable.

Yet humans did not evolve to interact with immaterial illusions. We evolved with thumbs, calluses, and tendon feedback.

> "When we replace a physical knob with a flat digital slider, we convert an unconscious muscular reflex into a conscious cognitive burden."

## Proprioception: Knowing Without Looking

Cognitive psychologists identify three distinct sensory feedback channels when manipulating physical instruments:
- **Spatial Kinesthesis:** Muscle memory remembers the spatial coordinate of a lever without ocular assistance.
- **Tactile Texture:** Raised ridges, knurling, and distinct edges confirm you have grasped the correct control.
- **Auditory & Mechanical Release:** A mechanical microswitch produces a distinct acoustic click and a sudden release of resistance, confirming the state change before the eye can register it.

When you remove these three feedback channels, every interaction demands 100% of the visual cortex. In safety-critical environments—such as aviation cockpits and surgical theaters—the limits of touchscreens have triggered fatal oversights, prompting naval and aeronautical regulators to mandate the return of physical throttles and switches.

## The Emerging Haptic Counter-Revolution

We are witnessing the early stirrings of a tactile renaissance. Mechanical keyboards—once relegated to hobbyist basements—have become standard desktop furniture for thoughtful knowledge workers. Creatives are investing in motorized MIDI consoles, standalone rotary jog-wheels for video editing, and dedicated e-paper reading slabs with physical page-turn buttons.

## Designing Digital Interfaces That Respect Tactile Cognition

What does this mean for those of us who design software that lives upon flat screens?

1. **State Certainty:** Never leave the user guessing if an input was acknowledged. When a button is pressed, the visual displacement, border shift, and micro-interaction must be immediate (under 16 milliseconds).
2. **Generous Touch Targets:** Target areas should exceed the visual boundary of the glyph. A finger is not a pixel-perfect mouse cursor; it is a soft fleshy pad with a diameter of roughly 10 millimeters.
3. **Sound and Haptics as First-Class Citizens:** Subtle, organic acoustic feedback when toggling critical states restores a fraction of the missing sensory loop.
    `,
  },
  {
    id: 'post-3',
    slug: 'writing-for-the-thinking-reader',
    title: 'Writing for the Thinking Reader: Cadence, Space, and Clarity',
    subtitle: 'An essay on un-cluttering prose, respecting reader intelligence, and the typographic rhythm required for deep reading.',
    excerpt: 'The web has trained us to produce frantic, bullet-pointed content designed for algorithms rather than meditative minds. Here is how we rebuild the sanctuary of the written word.',
    publishedAt: '2026-11-10',
    readingTime: '5 min read',
    wordCount: 1150,
    category: categories[2],
    tags: [allTags[6], allTags[0], allTags[4]],
    author: authors.clara,
    coverImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1600&q=85',
    coverImageAlt: 'Open hardcover book with serif typography bathed in soft morning sunlight',
    coverCaption: 'Whitespace is not empty space; it is the oxygen that permits thought to breathe.',
    headings: [
      { id: 'the-algorithmic-pulp', text: 'The Algorithmic Pulp of the Modern Web', level: 2 },
      { id: 'the-architecture-of-cadence', text: 'The Architecture of Cadence and Sentence Length', level: 2 },
      { id: 'typographic-etiquette', text: 'Typographic Etiquette: Line-Length and Contrast', level: 2 },
      { id: 'the-reading-sanctuary', text: 'Reclaiming the Reading Sanctuary', level: 3 },
    ],
    content: `
Look at the average commercial blog post today. Before the introductory paragraph has ended, you are assaulted by three popups pleading for your email address, an auto-playing video advertisement in the lower corner, flashing banners, and a sticky toolbar shaking for your attention. The prose itself is written to appease search engine crawlers: repetitive keywords, breathless subheadings every sixty words, and an unmistakable lack of human breath.

This is not publishing. This is extractive attention farming.

## The Algorithmic Pulp of the Modern Web

When you treat reading merely as an "engagement funnel," the quality of thought diminishes. Nuance is flattened into incendiary soundbites. Complexity is erased in favor of listicles that promise effortless enlightenment in four bullet points.

Yet readers are starving for deliberate, quiet writing. They are looking for places where they can sit with an idea for fifteen uninterrupted minutes, allow its implications to settle, and form their own independent judgments.

## The Architecture of Cadence and Sentence Length

Good writing has musicality. It possesses an internal meter.

> "This sentence has five words. Here are five more words. Five-word sentences are okay. But several together become monotonous. Listen to what is happening. The writing is getting boring. The sound of it drones. It’s like a stuck record. The ear demands some variety."
> — *Gary Provost*

Now listen to what happens when you combine short sentences with long ones. You create breath. You create tension. Then, when the rhythm is taut and the mind is engaged, you deliver an expansive thought that carries the reader across multiple clauses into a quiet, luminous resting point.

## Typographic Etiquette: Line-Length and Contrast

An author’s respect for the reader is expressed through typography long before the first paragraph is read:

- **Line-Length (The Measure):** The human eye tires quickly when scanning lines longer than 75 characters. When the measure is too wide, the saccadic return jump to the start of the next line requires conscious effort. Keep your article columns between 60 and 68 characters.
- **Line-Height (Leading):** Dense leading suffocates the text; excessively loose leading detaches sentences from one another. A ratio of 1.65 to 1.75 for body text delivers effortless vertical tracking.
- **Subtle Contrast:** Pure \`#000000\` text on blinding \`#FFFFFF\` background induces optical glare and retinal fatigue over prolonged reading sessions. A softened near-black (\`#1C1917\`) resting on warm off-white parchment (\`#FAF8F5\`) mimics the gentle reflectance of archival book paper.

## Reclaiming the Reading Sanctuary

When we build a blog or publication, we are not merely assembling digital pixels; we are building an architectural space for contemplation. Let us build rooms with quiet walls, wide windows, and comfortable chairs.
    `,
  },
  {
    id: 'post-4',
    slug: 'the-resurgence-of-local-first-software',
    title: 'The Resurgence of Local-First Software and User Agency',
    subtitle: 'Why the cloud-only honeymoon is ending, and how CRDTs, SQLite in the browser, and offline durability return sovereignty to users.',
    excerpt: 'For fifteen years, we surrendered our files to remote servers in exchange for seamless sync. Local-first software promises both: instant multi-device collaboration without giving up ownership of your data.',
    publishedAt: '2026-11-04',
    readingTime: '8 min read',
    wordCount: 1640,
    category: categories[1],
    tags: [allTags[3], allTags[7], allTags[1]],
    author: authors.marcus,
    editorsPick: true,
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=85',
    coverImageAlt: 'Abstract matrix of clean green light traces on dark silicon circuit architecture',
    coverCaption: 'Data ownership is not a romantic nostalgia; it is an architectural safeguard.',
    headings: [
      { id: 'the-cloud-bargain', text: 'The Faustian Cloud Bargain', level: 2 },
      { id: 'what-is-local-first', text: 'Defining the Local-First Paradigm', level: 2 },
      { id: 'crdts-and-sync', text: 'CRDTs: Mathematical Harmony Without Central Dictators', level: 2 },
      { id: 'sqlite-wasm-stack', text: 'The Modern Browser Architecture', level: 3 },
      { id: 'the-road-ahead', text: 'The Future of Durable Computing', level: 2 },
    ],
    content: `
In 2008, the world celebrated the triumph of the cloud. No longer did you have to email Word attachments titled \`final_v2_edit_FINAL.docx\` to your colleagues. Google Docs proved that multiple cursors could dance across a shared canvas in real time. We gladly traded our local hard drives for the convenience of remote servers.

Over the ensuing decade, however, the dark side of that bargain became apparent. SaaS subscriptions morphed into rent-seeking moats. When your internet connection hiccups in a railway car or on a remote cabin porch, your documents freeze. If a provider changes its terms of service or terminates an account, fifteen years of your journal entries, design notes, and personal archives evaporate overnight.

We did not own our software. We were merely renting access to an interface.

## Defining the Local-First Paradigm

In 2019, researchers at Ink & Switch published a seminal paper titled *"Local-first software: You own your data, in spite of the cloud."* They proposed seven foundational ideals:

1. **No spinners:** Every user interaction operates directly on local storage. Latency is virtually zero milliseconds.
2. **Multi-device sync:** Data flows seamlessly between phone, laptop, and tablet when connectivity is present.
3. **Network optional:** The application functions with 100% fidelity even when disconnected indefinitely.
4. **Collaboration without central lock-in:** Peers can share and co-author without relying on a proprietary intermediary server.
5. **Longevity:** A document created today must remain readable thirty years from now, even if every software company involved has ceased to exist.
6. **User control:** Users retain absolute authority to inspect, copy, backup, and modify their data files.

## CRDTs: Mathematical Harmony Without Central Dictators

The technical breakthrough making local-first feasible is the **Conflict-free Replicated Data Type (CRDT)**. In traditional client-server systems, the central server acts as the supreme arbiter of truth. If two clients make simultaneous edits, the server decides who wins and who gets overwritten.

CRDTs invert this model. By mathematically structuring data operations such that changes are commutative, associative, and idempotent, any two devices can independently apply edits in any order and are guaranteed to converge on the identical final state.

\`\`\`typescript
// Conceptual example of an Automerge or Yjs state synchronization
import * as Y from 'yjs';

// Device A: Local offline document
const docA = new Y.Doc();
const textA = docA.getText('monograph-draft');
textA.insert(0, 'The future is local.');

// Export differential update as a compact binary vector
const updateFromA = Y.encodeStateAsUpdate(docA);

// Device B: Receives update over Bluetooth, local LAN, or sync relay
const docB = new Y.Doc();
Y.applyUpdate(docB, updateFromA);

const textB = docB.getText('monograph-draft');
console.log(textB.toString()); // Output: "The future is local."
\`\`\`

## The Modern Browser Architecture

With the maturation of WebAssembly (Wasm) and the Origin Private File System (OPFS), web browsers are now capable of executing full SQLite databases at native speeds directly on user devices. Applications like Linear and Obsidian have demonstrated that users can tell the difference instantly: local data queries return in 2 milliseconds, whereas remote REST round-trips take 300 milliseconds.

Speed is not just a feature; it is an emotional relief.
    `,
  },
  {
    id: 'post-5',
    slug: 'analog-mornings-digital-afternoons',
    title: 'Analog Mornings, Digital Afternoons: A Field Guide to Focus',
    subtitle: 'Structuring the working day around tactile boundaries, notebooks, and delayed connectivity to defend the creative subconscious.',
    excerpt: 'The first sixty minutes of your day set your cognitive trajectory. What happens when you banish notification chimes until noon and conduct your thinking with paper and ink?',
    publishedAt: '2026-10-28',
    readingTime: '6 min read',
    wordCount: 1310,
    category: categories[3],
    tags: [allTags[4], allTags[5], allTags[2]],
    author: authors.elena,
    coverImage: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1600&q=85',
    coverImageAlt: 'Quiet wooden morning desk with a ceramic coffee mug, dot-grid notebook, and soft window shadows',
    coverCaption: 'Your attention is your life. Guarding the first two hours of daylight is an act of creative survival.',
    headings: [
      { id: 'the-morning-hijack', text: 'The Morning Cognitive Hijack', level: 2 },
      { id: 'the-tactile-quarantine', text: 'The Tactile Quarantine Ritual', level: 2 },
      { id: 'the-notebook-as-buffer', text: 'The Paper Notebook as a Thought Buffer', level: 2 },
      { id: 'transitioning-to-the-machine', text: 'Transitioning to the Machine at Midday', level: 3 },
    ],
    content: `
If you wake up and reach for your smartphone within five minutes of opening your eyes, you have surrendered the steering wheel of your consciousness before your feet have touched the floor.

In that single reflexive swipe, dozens of external demands flood your neural circuitry: breaking news about geopolitics you cannot influence, Slack messages from colleagues in distant timezones, marketing newsletters shouting about discounts, and notifications calibrated to trigger dopamine-seeking loops. You spend the rest of the morning in a defensive, reactive posture—answering, extinguishing fires, and feeling vaguely depleted before lunch.

## The Morning Cognitive Hijack

During sleep and the theta-brainwave transition of waking, your subconscious synthesizes memory, integrates disparate concepts, and prepares creative insights. This fragile morning window is the most fertile soil of the human mind.

When you inject digital adrenaline into this state, you truncate the synthesis.

> "A morning without screens is not a rejection of modern civilization. It is an intentional boundary that ensures you enter the arena as an author, not as an audience member."

## The Tactile Quarantine Ritual

Over the past four years, I have practiced a daily regimen I call *Analog Mornings, Digital Afternoons*. The rules are austere but extraordinarily liberating:

1. **No networked screens before 11:00 AM:** No laptop, no tablet, no social applications. The smartphone sleeps in an airplane-mode drawer outside the bedroom.
2. **The 30-Minute Stroll:** Morning sunlight directly into the retina resets the circadian pacemaker and stimulates cortisol release naturally without caffeine spikes.
3. **The Blank Notebook Session:** Armed with a grid notebook and a smooth 0.5mm gel pen, I spend 90 minutes working on the single hardest conceptual challenge of the week.

## The Paper Notebook as a Thought Buffer

Why does thinking on paper feel fundamentally different from typing into a blank text document?
- **No Backspace Paralysis:** On a screen, you type four words, hit backspace three times, and scrutinize every phrase. On paper, you cannot easily delete; you must flow forward, cross out with a single clean stroke, and keep advancing.
- **Non-Linear Geometry:** You can draw margin arrows, sketch state diagrams, circle a paragraph, and write perpendicular marginalia.
- **Zero Notifications:** A sheet of paper has never once chimed to announce that someone retweeted a link.

## Transitioning to the Machine at Midday

When the clock strikes noon, the digital workday begins. Because the foundational thinking, outlining, and strategic choices have already been committed to paper, my interaction with the computer is targeted and swift. I open code editors not to wander or stare blankly, but to implement what has already been designed.

Digital tools are supreme for execution and distribution. Analog tools are supreme for contemplation.
    `,
  },
  {
    id: 'post-6',
    slug: 'the-typography-of-solitude',
    title: 'The Typography of Solitude: Designing Books for Sustained Attention',
    subtitle: 'A typographer reflects on page proportions, optical margins, ligatures, and how classical book design holds the mind steady.',
    excerpt: 'Centuries of book designers solved the exact problems web designers are struggling with today. Uncovering the secrets of Jan Tschichold, Aldus Manutius, and the Golden Canon of page division.',
    publishedAt: '2026-10-20',
    readingTime: '7 min read',
    wordCount: 1480,
    category: categories[0],
    tags: [allTags[0], allTags[6], allTags[5]],
    author: authors.clara,
    editorsPick: true,
    coverImage: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1600&q=85',
    coverImageAlt: 'Close-up of elegant letterpress serif typography printed on heavy textured cream paper',
    coverCaption: 'True typography is invisible: it clears a transparent conduit between writer and reader.',
    headings: [
      { id: 'the-invisible-craft', text: 'The Invisible Craft of Letterforms', level: 2 },
      { id: 'the-secret-canon-of-page-harmony', text: 'The Secret Canon of Page Harmony', level: 2 },
      { id: 'optical-versus-mathematical-margins', text: 'Optical Versus Mathematical Margins', level: 2 },
      { id: 'bringing-classical-craft-to-the-web', text: 'Bringing Classical Craft to the Modern Web', level: 3 },
    ],
    content: `
In 1930, the great typographer Beatrice Warde delivered an address before the British Typographers Guild in London entitled *The Crystal Goblet*. She asked her audience to imagine two wine glasses: one fashioned of solid hammered gold, engraved with intricate bas-reliefs; the other blown from pure, crystal-clear glass, thin as a soap bubble.

The connoisseur of fine vintage, she observed, will choose the crystal goblet every time. For the true purpose of the vessel is not to call attention to its own ostentation, but to reveal the color, bouquet, and clarity of the vintage it contains.

So it is with typography. Great typography is a crystal goblet for thought.

## The Invisible Craft of Letterforms

When typography is executed with masterful discretion, the reader is entirely unaware of the font designer’s labor. You do not consciously remark: *"Ah, observe how the x-height of this lowercase 'e' provides balance to the bowl of the 'b'."* Instead, you fall into the world of the text. The physical interface dissolves.

When typography is clumsy, however, the eye stumbles on every line. Awkward kerning pairs create optical potholes; inadequate line height forces the reader to re-read the same sentence twice.

## The Secret Canon of Page Harmony

During the Renaissance, masters like Aldus Manutius and later twentieth-century theorists like Jan Tschichold codified the **Golden Canon of Page Division**. They observed that a page feels balanced not when margins are identical on all four sides, but when they follow a deliberate progression:
- **Inner margin (gutter):** Narrowest
- **Top margin (head):** Moderate
- **Outer margin (fore-edge):** Generous
- **Bottom margin (foot):** Deepest and most expansive

This proportion accounts for the physical fact that human fingers hold the book at the bottom and outer edges, and our optical center of gravity lies slightly above the geometric center of the page.

\`\`\`css
/* Translating editorial page hierarchy into modern CSS layout */
.editorial-article-container {
  max-width: 68ch;
  margin-left: auto;
  margin-right: auto;
  padding-top: clamp(2.5rem, 5vw, 5rem);
  padding-bottom: clamp(4rem, 8vw, 8rem);
  padding-left: clamp(1.25rem, 3vw, 2.5rem);
  padding-right: clamp(1.25rem, 3vw, 2.5rem);
}
\`\`\`

## Optical Versus Mathematical Margins

Software engines think in mathematical coordinates: a bounding box is a rigid rectangle of pixels. But human perception is optical. A quotation mark or an em-dash hanging inside the margin disrupts the vertical alignment of the text column. By applying **hanging punctuation**, we allow letter stems to form a razor-sharp vertical line, moving punctuation marks slightly into the gutter.

When we honor these centuries of typographic insight in our web applications, we offer our readers a profound gift: the gift of effortless reading and sustained calm.
    `,
  },
  {
    id: 'post-7',
    slug: 'small-web-quiet-corners-internet',
    title: 'A Return to Small Web Spaces: Quiet Corners on the Modern Internet',
    subtitle: 'In an era of hyper-optimized algorithmic feeds and corporate platforms, personal web shrines and digital gardens are thriving once more.',
    excerpt: 'The indie web is having a quiet renaissance. Hand-coded personal websites, RSS readers, webrings, and artisanal blogs are proving that people still crave authentic, non-monetized human expression.',
    publishedAt: '2026-10-12',
    readingTime: '5 min read',
    wordCount: 1220,
    category: categories[2],
    tags: [allTags[8], allTags[5], allTags[1]],
    author: authors.elena,
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=85',
    coverImageAlt: 'Sunlit cozy study with vintage plants, books, and an illuminated warm lamp',
    coverCaption: 'A personal website is not a billboard; it is a living room you invite people into.',
    headings: [
      { id: 'the-monoculture-of-feeds', text: 'The Monoculture of Social Feeds', level: 2 },
      { id: 'what-is-the-small-web', text: 'What is the "Small Web"?', level: 2 },
      { id: 'the-magic-of-rss-and-webrings', text: 'The Magic of RSS and Webrings', level: 2 },
      { id: 'cultivating-your-own-digital-garden', text: 'Cultivating Your Own Digital Garden', level: 3 },
    ],
    content: `
There was a time when visiting someone’s website felt like entering their private study. You might find a hand-drawn illustration of their garden, a curated list of twenty-five favorite ambient albums, a collection of eccentric quotes, or an essay on how to restore a vintage fountain pen. There were no analytics trackers, no interstitial popups asking for cookies, and no algorithm grading the post on its viral velocity.

Over the past fifteen years, that vibrant forest was logged and replaced with sterile corporate parking lots: Twitter, Instagram, LinkedIn, and TikTok. Everyone's profile picture is constrained to a 1:1 circle. Everyone's thoughts are formatted into the same standardized grey containers.

The monoculture is comfortable, but it is deeply boring.

## What is the "Small Web"?

The **Small Web** (or IndieWeb) is a grassroots cultural countermovement. It is composed of independent people maintaining non-commercial sites hosted on their own domains. It prioritizes:
- **Human scale:** Writing for twenty thoughtful readers rather than chasing twenty thousand automated bots.
- **Idiosyncrasy:** Expressing personal aesthetic tastes rather than conforming to SaaS templates.
- **Longevity over immediacy:** Building evergreen "digital gardens" where ideas are tended and updated over years, rather than "streams" that vanish after twenty-four hours.

> "A social media feed is a river that carries everything away into oblivion. A personal blog is an orchard where trees grow and bear fruit season after season."

## The Magic of RSS and Webrings

How do you discover interesting minds without an algorithm pushing anger-inducing rage bait into your eyes?

The answer is surprisingly simple: **RSS** and **webrings**. An RSS feed is the most polite communication protocol ever devised. It delivers words directly from author to reader without algorithmic manipulation, without tracking pixels, and without advertising insertion. When an author publishes, it appears in your reader. When they are silent, your feed remains peaceful.

Webrings—the ancient 1990s practice of linking related independent websites through a mutual ring of hyperlinks—are flourishing once more among developers, essayists, and digital gardeners.

## Cultivating Your Own Digital Garden

If you do not yet have an independent domain with your own words on it, there has never been a better season to begin. You do not need a million readers. You only need a corner of the internet where you can be authentic, thoughtful, and unhurried.
    `,
  },
  {
    id: 'post-8',
    slug: 'intentional-architecture-software-outlives-hype',
    title: 'Intentional Architecture: Building Software that Outlives the Hype Cycle',
    subtitle: 'How to choose boring technology, isolate external boundaries, and build codebases your future team will thank you for.',
    excerpt: 'The tech industry suffers from chronic neophilia. A pragmatic guide to resisting unnecessary complexity and constructing clean, maintainable systems that quietly deliver value for decades.',
    publishedAt: '2026-10-02',
    readingTime: '8 min read',
    wordCount: 1560,
    category: categories[1],
    tags: [allTags[7], allTags[1], allTags[3]],
    author: authors.marcus,
    coverImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=85',
    coverImageAlt: 'Minimalist brutalist architectural interior with monolithic concrete columns and soft skylight',
    coverCaption: 'Boring architectural materials outlast fragile decorative facades every single time.',
    headings: [
      { id: 'the-curse-of-neophilia', text: 'The Chronic Curse of Neophilia', level: 2 },
      { id: 'choose-boring-technology', text: 'The Discipline of Choosing Boring Technology', level: 2 },
      { id: 'isolating-the-blast-radius', text: 'Isolating the Blast Radius of External Libraries', level: 2 },
      { id: 'documentation-as-love-letters', text: 'Documentation as Love Letters to Your Future Self', level: 3 },
      { id: 'summary-verdict', text: 'The Quiet Pride of the Architect', level: 2 },
    ],
    content: `
Every six months, our industry anoints a new silver bullet. Yesterday it was microservices; today it is edge compute and AI agents; tomorrow it will be something else. Conferences buzz with excitement, keynote speakers display slick diagrams, and engineering managers feel an impending anxiety that their current stack is dangerously archaic.

Then, three years later, reality arrives with its inevitable invoice: distributed debugging nightmares, unpredictable cloud bills, fractured team knowledge, and systems that fail in baffling and un-reproducible ways.

## The Chronic Curse of Neophilia

In biology, evolutionary adaptations happen at the speed of generations. A tree does not reinvent its vascular xylem system because a neighboring bush sprouted purple flowers.

In software, however, we routinely discard rock-solid, twenty-year-tested foundations in favor of libraries that haven't celebrated their second birthday. We mistake *novelty* for *advancement*, and *activity* for *progress*.

## The Discipline of Choosing Boring Technology

In Dan McKinley’s celebrated essay *Choose Boring Technology*, he introduced the concept of **innovation tokens**. An organization starts with maybe three innovation tokens. If you spend one on a cutting-edge, experimental database, and another on an esoteric compile-to-JS dialect, you have almost no tokens left to innovate on your actual business problem.

Boring technology is not uninspired technology. Boring technology means:
- The failure modes are known, cataloged, and solvable on StackOverflow.
- The runtime does not segfault when under sudden load spikes.
- You can hire an engineer who already understands how it behaves on day one.
- PostgreSQL, Linux, SQLite, plain HTTP, and semantic CSS have outlived a thousand "next big things."

\`\`\`typescript
// The Pragmatic Architectural Boundary Pattern
// Keep your domain core 100% agnostic of external SaaS vendors or UI libraries

export interface ArticleRepository {
  getById(id: string): Promise<Article | null>;
  save(article: Article): Promise<void>;
  listRecent(limit: number): Promise<Article[]>;
}

// Tomorrow, if you switch from SQLite to Postgres or local Markdown files,
// your application logic and business rules remain 100% untouched:
export class MarkdownFileRepository implements ArticleRepository {
  async getById(id: string): Promise<Article | null> {
    // Read local file from disk...
    return null;
  }
  async save(article: Article): Promise<void> { /* ... */ }
  async listRecent(limit: number): Promise<Article[]> { return []; }
}
\`\`\`

## Isolating the Blast Radius of External Libraries

When you must introduce a third-party dependency, treat it like an untrusted border crossing. Wrap it behind your own interface adapter. Never let third-party types bleed through all your application components.

If a vendor doubles its pricing or abandons its library, you only rewrite a single adapter file—not four hundred components.

## The Quiet Pride of the Architect

The highest compliment a software architecture can receive is not that it won an award at a design conference. It is that it ran in production for seven years without waking up an engineer at 3:00 AM, requiring only a modest annual server bill and bringing genuine delight to those who use it every day.
    `,
  },
  {
    id: 'post-9',
    slug: 'the-mindful-ergonomics-of-workspace',
    title: 'The Mindful Ergonomics of the Daily Workspace',
    subtitle: 'Light, sound, posture, and spatial layout: building a physical cockpit for sustained, pain-free intellectual work.',
    excerpt: 'We obsess over keyboard switches and monitors, yet neglect the air, focal depth, and auditory environment. A holistic guide to physical workspace architecture.',
    publishedAt: '2026-09-22',
    readingTime: '6 min read',
    wordCount: 1250,
    category: categories[3],
    tags: [allTags[4], allTags[2], allTags[5]],
    author: authors.marcus,
    coverImage: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1600&q=85',
    coverImageAlt: 'Ergonomic wooden standing desk with warm natural lighting and potted plants',
    coverCaption: 'Your body is not a brain taxi. Your posture shapes your cognitive resilience.',
    headings: [
      { id: 'the-physical-body-at-work', text: 'The Physical Body at Work', level: 2 },
      { id: 'focal-depth-and-the-20-20-20-rule', text: 'Focal Depth and Ocular Rest', level: 2 },
      { id: 'lighting-color-temperature', text: 'Lighting Temperature and Circadian Anchors', level: 2 },
      { id: 'the-acoustic-bubble', text: 'The Acoustic Sanctuary', level: 3 },
    ],
    content: `
For eight to ten hours every day, your physical organism occupies a tiny volume of space: a chair, a desk, a keyboard, and an optical display. You may imagine that your thoughts are pure ethereal lightning, but they are anchored directly in muscle tension, cervical vertebra alignment, and retinal strain.

When your shoulders are hunched, your breath is shallow. When your monitors blast 6500K blue light at 9:00 PM, your pineal gland ceases melatonin synthesis. Physical friction in your environment creates mental friction in your work.

## The Physical Body at Work

Ergonomics is not merely buying an expensive mesh chair. It is an ongoing study of dynamic alignment:
- **The 90-90-90 Rule:** Hips, knees, and elbows resting at roughly ninety degrees, with feet planted firmly on the floor or a solid footrest.
- **Top of Monitor at Eyeline:** If you have to tilt your chin downward, your neck muscles bear the weight equivalent of a twenty-pound bowling ball throughout the afternoon.
- **Varied Posture:** The best posture is the *next* posture. Alternating between seated, standing, and walking meetings prevents static spinal loading.

> "A workspace should welcome you into focus the way a library welcomes you into silence."

## Focal Depth and Ocular Rest

Ciliary muscles in the human eye constrict when focusing on an object closer than two feet. When kept contracted for hours, they spasm, causing headaches and blurred distance vision.

Position your desk facing a window with distant horizon views whenever possible. Every twenty minutes, look at an object twenty feet away for twenty seconds. Let the eye muscles relax into infinity.

## The Acoustic Sanctuary

Sound is the most subversive distractor because the ear has no eyelids. Background conversations with recognizable lyrics or speech hijack the language-processing centers of the brain. Instrumental acoustic music, gentle rain, or sheer silence with open windows allow the mind to settle into steady creative cadence.
    `,
  },
];

// Helper queries
export function getAllPosts(): Post[] {
  return [...samplePosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getFeaturedPost(): Post {
  return samplePosts.find((p) => p.featured) || samplePosts[0];
}

export function getEditorsPicks(): Post[] {
  return samplePosts.filter((p) => p.editorsPick);
}

export function getPostBySlug(slug: string): Post | undefined {
  return samplePosts.find((p) => p.slug === slug);
}

export function getPostsByCategory(categorySlug: string): Post[] {
  return samplePosts.filter((p) => p.category.slug === categorySlug);
}

export function getPostsByTag(tagSlug: string): Post[] {
  return samplePosts.filter((p) => p.tags.some((t) => t.slug === tagSlug));
}

export function getRelatedPosts(currentPost: Post, limit = 3): Post[] {
  return samplePosts
    .filter((p) => p.id !== currentPost.id)
    .map((p) => {
      let score = 0;
      if (p.category.slug === currentPost.category.slug) score += 3;
      const commonTags = p.tags.filter((t) =>
        currentPost.tags.some((ct) => ct.slug === t.slug)
      ).length;
      score += commonTags * 2;
      return { post: p, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.post);
}

export function getAdjacentPosts(currentPostId: string): { prev?: Post; next?: Post } {
  const sorted = getAllPosts();
  const currentIndex = sorted.findIndex((p) => p.id === currentPostId);
  if (currentIndex === -1) return {};

  return {
    prev: currentIndex < sorted.length - 1 ? sorted[currentIndex + 1] : undefined,
    next: currentIndex > 0 ? sorted[currentIndex - 1] : undefined,
  };
}

export function getAllCategories(): Category[] {
  return categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getAllTags(): Tag[] {
  return allTags;
}

export function getTagBySlug(slug: string): Tag | undefined {
  return allTags.find((t) => t.slug === slug);
}
