export const origin = "https://www.jonnyporter.com";
export const businessEmail = "jonny@porteridaho.com";
export const photoEmail = "jonny@oovra.net";
export const github = "https://github.com/jonnyporter";
export const linkedin = "https://www.linkedin.com/in/jonnyporter";

export const home = {
  path: "/", kind: "home", name: "Jonny Porter",
  title: "Jonny Porter | AI Developer & Software Engineer in Idaho",
  description: "I build AI tools, custom apps and games in Meridian, Idaho. Explore my work, train a small AI model in your browser or tell me about your project.",
};

export const projects = [
  {
    slug: "hawk-aerie", name: "Hawk Aerie", filter: "AI tools", category: "AI for field crews", status: "In early use",
    title: "Hawk Aerie | AI Voice Notes for Field Crews | Jonny Porter",
    description: "How I turned spoken walkthroughs into draft tasks for property care teams, with duplicate warnings and a human review step before work hits the schedule.",
    brief: "A property walkthrough becomes a list of tasks the crew can check.",
    lead: "The best time to write up a property visit is while you’re still walking through the house. The catch is that both hands are usually full.",
    sections: [
      ["Start with what the crew already does", "A crew member spots a leak, takes a picture and moves on to the next room. By the time someone gets back to the office, the photo, the address and the instructions can be in three different places. I built Hawk Aerie alongside a working property care company to keep those pieces together."],
      ["Give AI the first draft", "Say “The screen on the back door is torn. The latch is fine. Call about a replacement.” The useful output is one follow-up about the screen. A latch repair would be an expensive misunderstanding. In Hawk Aerie, the worker records a note, gets a transcript and summary, and checks the suggested tasks against what they actually saw."],
      ["Make the last click count", "An open task for that screen might already exist. The review shows possible duplicates before anyone adds another job. If the crew films the visit, the app can also select stills and draft a report. The person who was there decides what to keep."],
    ],
    takeaway: "If your team writes the same report after every visit, send me a blank copy and a fictional example of what someone would say on site.",
    external: "https://hawkaerie.app/", action: "Explore Hawk Aerie", service: "ai-automation",
  },
  {
    slug: "hypergravity", name: "Hypergravity", filter: "AI tools", category: "Local AI agents", status: "In development",
    title: "Hypergravity | Steering Local AI Coding Agents | Jonny Porter",
    description: "Inside my work on Hypergravity, an iPhone and iPad companion for reviewing and steering AI coding sessions running on your Mac.",
    brief: "Review code changes and steer a local AI session from your phone.",
    lead: "If an AI agent needs a decision halfway through a coding job, I want to see exactly what changed before I answer, even if I’m away from my desk.",
    sections: [
      ["Keep the work on the Mac", "The phone is a window into the session. Pair it by scanning a code and pick a project folder. The iPhone or iPad app requires a powered-on Mac running the Hypergravity helper and a local model runner. The files, model and session stay on that Mac."],
      ["Design for interruptions", "Imagine asking an agent to add tests for a file importer. Halfway through, it decides to change the way dates are parsed. A chat summary alone makes that easy to miss. I put the changed lines and command activity within reach so you can catch the change and steer the agent back to the tests."],
      ["Separate asking from editing", "Sometimes the right next step is just a question. You can start in a read-only mode to understand a codebase, then choose the level of access the task needs. The important design decision is making that choice visible before handing over a folder."],
    ],
    takeaway: "If work stalls while someone waits for a decision, show me what the reviewer needs to see and which actions they should be able to take.",
    external: "https://oovra.net/work/hypergravity", action: "Read about Hypergravity", service: "custom-software",
  },
  {
    slug: "deckel", name: "Deckel", filter: "AI tools", category: "Developer tools", status: "In development",
    title: "Deckel | Checking AI Agent Work Across Git Branches | Jonny Porter",
    description: "How Deckel checks whether work from parallel coding agents reached the main branch, spots conflicts and tests changes in a clean workspace.",
    brief: "Find the changes that got lost when several coding agents worked in parallel.",
    lead: "Two agents finish their work. Both branches merge. The next morning, one fix is missing. Where did it go?",
    sections: [
      ["A merged branch can still lose a fix", "Picture two agents working on the same form. One adds keyboard navigation. The other rewrites validation. A conflict gets resolved by keeping only the validation version. Git can record both branches as merged even though the keyboard fix is gone."],
      ["Check the changes themselves", "I’m building Deckel to trace the work across branches, worktrees and stashes, and compare it with what actually landed in the main branch. A developer can inspect the missing lines, including work that was never committed, before closing out a task."],
      ["Treat approval as specific to a version", "A review only covers the code you saw. Deckel clears an approval when the file changes, flags overlaps that would cause a real merge conflict and can run a build or test against a clean copy. That last step helps distinguish a passing change from a passing laptop."],
    ],
    takeaway: "If you’re adopting coding agents, I can help you design the checks between “the agent finished” and “we can ship this.”",
    external: "https://oovra.net/work/deckel", action: "Read about Deckel", service: "qa-automation",
  },
  {
    slug: "ruinsong", name: "Ruinsong", filter: "Games", category: "Game development", status: "Open beta",
    title: "Ruinsong | Building a Cross-Platform Browser RPG | Jonny Porter",
    description: "A look at the combat, lighting and touch controls behind Ruinsong, an original online action RPG you can play in a desktop or mobile browser.",
    brief: "An online action RPG with pixel-art characters in a 3D world.",
    lead: "The first thing you do in Ruinsong is play three notes underwater. You’ll hear them again when you reach the standing stones.",
    sections: [
      ["Getting a fight to read", "You have a moment to decide whether to finish a combo or dodge. That only feels fair when you can see the attack coming. Enemies mark the ground before they strike, giving you time to roll away or time a counter."],
      ["One world, very different screens", "Pixel-art characters move through a lit 3D world. On a laptop, you can play with a keyboard and mouse or a controller. On a phone, a thumb can cover the very warning you need to see. Players can move and resize the touch buttons and keep separate layouts for portrait and landscape."],
      ["Try it for yourself", "The first real choice is your class. Head to the practice ground, try the swing of a sword and compare it with a ranged attack before you commit. The free open beta runs in a browser, on your own or in a shared world."],
    ],
    takeaway: "If you’re building something interactive, tell me what someone should be able to do in the first minute and which device they’ll have in hand.",
    external: "https://ruinsong.com/", action: "Play Ruinsong", service: "custom-software",
  },
].map(p => ({ ...p, kind: "project", path: `/work/${p.slug}/` }));

export const services = [
  {
    slug: "ai-automation", name: "AI automation", topic: "ai",
    title: "AI Automation for Small Businesses in Idaho | Jonny Porter",
    description: "Turn voice notes, inboxes and reports into reviewable work. I build and test custom AI workflows for businesses in Meridian, Boise and beyond.",
    brief: "Turn voice notes, emails and documents into work your team can review.",
    lead: "Show me a task your team repeats every week. I’ll help you decide which part belongs in software, where AI helps and who should check the result.",
    sections: [
      ["Choose a small first job", "Take an inbox where staff read every message, look up an account and forward the request. A first version can suggest a destination and pull out the reference number. Your team can accept or correct each suggestion before a message goes anywhere."],
      ["Use rules where the answer is exact", "If every invoice has an order ID, a direct lookup is usually enough to find the record. AI earns its place when the same request arrives in dozens of different words. Keeping those steps separate makes it much easier to see why a match went wrong."],
      ["Test what could go wrong", "I start with a small set of examples, including duplicates, missing details and messages with two requests in one. We agree on the expected result for each one. I check new versions against examples held back from development and give uncertain cases a path back to a person."],
    ],
    takeaway: "Bring one example with the names and identifying details removed, the output you wish you had, and a mistake you can’t afford.",
    related: "hawk-aerie",
  },
  {
    slug: "custom-software", name: "Custom software", topic: "app",
    title: "Custom Software & Internal Tools in Idaho | Jonny Porter",
    description: "Hire Jonny Porter for custom web apps, internal tools, websites and integrations. Based in Meridian, Idaho, working with teams through Porter Solutions.",
    brief: "Build an app, connect the tools you already use, or launch a website.",
    lead: "When the same job lives in a spreadsheet, a calendar and somebody’s texts, I can build one place for your team to finish it.",
    sections: [
      ["Follow one job from start to finish", "Say a customer requests an estimate. The office copies their details into a calendar, a technician takes photos and somebody emails a quote. I map who touches each step, what they need on their screen and which existing tool should keep the final record."],
      ["Build the smallest complete version", "For that estimate, I’d start with a request form, a phone-friendly job view and a way for the office to review the result. That’s enough for a real person to try the entire handoff before you invest in dashboards or a new billing system."],
      ["Make failures recoverable", "What if the technician loses signal after submitting a photo? What happens if two people schedule the same job? We test those paths, show which changes actually saved, and decide how to retry without creating a second record."],
    ],
    takeaway: "Tell me who will use the tool, what they reach for today and the first task you want them to finish in the new version.",
    related: "hypergravity",
  },
  {
    slug: "qa-automation", name: "QA & test automation", topic: "unsure",
    title: "Playwright QA & Test Automation Services | Jonny Porter",
    description: "I build Playwright and TypeScript test suites, improve release checks and review accessibility. See my QA background and try an interactive test terminal.",
    brief: "Catch regressions with Playwright, accessibility checks and release testing.",
    lead: "I help teams figure out which tests will catch the next expensive mistake and which ones are just slowing the build down.",
    sections: [
      ["Pick a critical path", "If sign-up fails, a green dashboard won’t help. I start with a small set of customer actions, trace where they depend on other services and build reliable test data around them. For a form, that includes the failure state and the keyboard path back to the first error."],
      ["Give each check a job", "Fast browser checks can run on each pull request. A smoke test checks the deployment itself. Longer combinations of devices, browsers and permissions can run overnight. When a check fails, a trace and the exact input should tell the developer where to look."],
      ["Check AI at the decision point", "For an AI feature, I care about the action behind the wording. Would a corrected draft create two tasks? Can an ambiguous note reach the schedule without review? I pair fixed examples with end-to-end tests of what happens when a person edits, rejects or accepts the result."],
    ],
    takeaway: "Send me the steps for a bug that keeps coming back or a release check that still needs someone to do it by hand.",
    related: "deckel",
  },
].map(s => ({ ...s, kind: "service", path: `/services/${s.slug}/` }));

export const photography = {
  path: "/photography/", kind: "photography", name: "Photography",
  title: "Meridian, Idaho Photographer & Camera Simulator | Jonny Porter",
  description: "Book portraits, couples, family, brand and event photography with Jonny Porter in Idaho. Try a virtual camera and see how aperture, shutter speed and ISO work.",
  brief: "Book a portrait, a family session, an event or a brand shoot in Idaho.",
};
export const lab = {
  path: "/ai-lab/", kind: "lab", name: "AI Lab",
  title: "Train an Inbox Classifier in Your Browser | Jonny Porter’s AI Lab",
  description: "Try a hands-on AI demo. Sort a support message, see the examples behind the prediction and teach the classifier new vocabulary. It all runs in your browser.",
};

export const calculator = {
  path: "/tools/automation-time-calculator/", kind: "calculator", name: "Automation time calculator",
  title: "Free Automation Time Savings Calculator | Jonny Porter",
  description: "Estimate hours saved by automating a task, including human review and weekly maintenance. Download a project brief with your numbers. No email required.",
};

export const pages = [home, lab, calculator, ...projects, ...services, photography];
export const missing = {
  path: "/404.html", kind: "missing", name: "Page missing",
  title: "Page not found | Jonny Porter", description: "Find Jonny’s projects and services.",
};
export function pageFor(path) {
  const route = path.replace(/(?:index\.html)?\/?$/, "").replace(/\/$/, "") + "/";
  return pages.find(page => page.path === route) || missing;
}
