export const fields = [
  ["tasks", "Repetitions per week", 100000],
  ["before", "Minutes per task today", 10080],
  ["after", "Minutes to review each result", 10080],
  ["upkeep", "Weekly upkeep in minutes", 10080],
];
export const example = { tasks: 30, before: 12, after: 4, upkeep: 30 };

export function estimate(values) {
  if (fields.some(([id, , max]) =>
    !/^\d+$/.test(String(values[id])) || values[id] > max)) return null;
  const before = values.tasks * values.before;
  const after = values.tasks * values.after + Number(values.upkeep);
  return { before, after, weekly: before - after, monthly: (before - after) * 52 / 12 };
}

export function duration(minutes) {
  const total = Math.round(Math.abs(minutes));
  return [total >= 60 && Math.floor(total/60) + " hr", (total % 60 || !total) && total % 60 + " min"].filter(Boolean).join(" ");
}

export function brief(values, result) {
  return [
    "Automation project brief", "",
    ...fields.map(([id, label]) => label + "  " + values[id]),
    "",
    "Current weekly effort  " + duration(result.before),
    "Estimated weekly effort with automation  " + duration(result.after),
    "Estimated time " + (result.monthly >= 0 ? "saved" : "added") + " per month  " + duration(result.monthly),
    "Assumes 52 weeks per year. Excludes setup and one-off training.", "",
    "What does someone do now? Include a fictional example.", "",
    "Which tools are involved?", "",
    "What should the output look like?", "",
    "Which decisions always need a person?", "",
    "How will you recognize an error and undo it?", "",
    "Who will own the workflow and measure the result?", "",
    "Discuss this project with Jonny Porter at jonny@porteridaho.com",
    "https://www.jonnyporter.com/tools/automation-time-calculator/",
  ].join("\n");
}
