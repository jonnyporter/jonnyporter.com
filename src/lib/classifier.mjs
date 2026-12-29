// A small, inspectable nearest-neighbor classifier. All examples are fictional.
const seed = {
  Billing: [
    "My card was charged twice for the subscription.",
    "The invoice total is wrong.",
    "Please issue a refund for the duplicate payment.",
    "I need a copy of my receipt.",
    "How do I update the billing address on my account?",
    "Cancel my subscription and stop the monthly charge.",
    "The amount on my bill has doubled.",
    "Can I pay with a different credit card?",
    "Our renewal payment failed.",
    "I want my money back.",
  ],
  Access: [
    "I forgot my password and cannot log in.",
    "The password reset link has expired.",
    "I am locked out of my account.",
    "I never received a verification code.",
    "My sign in code is not working.",
    "Please help me login to my account.",
    "How do we change user permissions?",
    "The invitation link is invalid.",
    "I need admin access to the team workspace.",
    "My two factor authentication is not working.",
  ],
  Bugs: [
    "The app crashes when I open a file.",
    "The export button is broken.",
    "I get a blank screen every time I upload a photo.",
    "Saving the report shows an error message.",
    "The page freezes on my phone.",
    "The app keeps crashing on startup.",
    "The site is slow and keeps timing out.",
    "Nothing happens when I click save.",
    "The dashboard is stuck loading.",
    "My changes disappeared after the update.",
  ],
  Requests: [
    "Please add dark mode.",
    "I wish there was a mobile app.",
    "Could you add a new feature for exporting reports?",
    "I would love an option to schedule email reminders.",
    "Can you support more file formats?",
    "Please build an integration with our calendar.",
    "I need a way to customize the dashboard.",
    "It would be useful to import data from a spreadsheet.",
    "We would love a search feature.",
    "Could you make a version for tablets?",
  ],
};

export const labels = Object.keys(seed);
export const examples = Object.entries(seed).flatMap(([label, messages]) =>
  messages.map(text => ({ label, text }))
);
const ignore = new Set("a after am an and are as at be can cannot could did do does every for from get have he hello help hey hi how i if in into is it me my not of on or our out please she so that the their them there they this to was we when where will with would you your".split(" "));

function vector(text) {
  const tokens = text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const terms = new Map();
  for (const word of tokens) {
    if (word.length < 2 || ignore.has(word)) continue;
    const term = word.replace(/(charg|crash|freez|sav|load|export|cancel)(?:es|e|ed|ing|s)$/, "$1");
    terms.set(term, (terms.get(term) || 0) + 1);
  }
  return terms;
}

export function train(corrections = []) {
  // Relabel an identical example instead of counting the same note twice.
  const data = new Map();
  for (const row of [...examples, ...corrections]) {
    data.set(row.text.trim().toLowerCase(), { ...row, words: vector(row.text) });
  }
  const frequency = new Map();
  for (const { words } of data.values()) {
    for (const term of words.keys()) frequency.set(term, (frequency.get(term) || 0) + 1);
  }
  function normalize(words) {
    let squared = 0;
    for (const [term, tf] of words) {
      const idf = 1 + Math.log((1 + data.size) / (1 + (frequency.get(term) || 0)));
      const weight = (1 + Math.log(tf)) * idf;
      words.set(term, weight);
      squared += weight * weight;
    }
    for (const [term, weight] of words) words.set(term, weight / Math.sqrt(squared));
    return words;
  }
  for (const row of data.values()) normalize(row.words);

  return function classify(text) {
    const input = normalize(vector(text));
    const best = new Map(labels.map(label => [label, { label, score: 0 }]));
    for (const { words, label, text: match } of data.values()) {
      let score = 0;
      for (const [word, weight] of words) score += weight * (input.get(word) || 0);
      if (score > best.get(label).score) best.set(label, { label, match, score: Math.min(score, 1) });
    }
    const ranked = [...best.values()].sort((a, b) => b.score - a.score);
    const [first, second] = ranked;
    const review = first.score < 0.22 || first.score - second.score < 0.08;
    return { ranked, review, canTeach: input.size > 0 };
  };
}
