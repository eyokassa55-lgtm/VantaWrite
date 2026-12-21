export const articles = [
  {
    slug: "how-to-humanize-ai-text",
    title: "How to humanize AI text without changing the facts",
    description: "Revise a stiff project update in three passes. Find the action, remove filler and check the deadline against the original.",
    published: "2026-12-21",
    sections: [
      ["Find the actual request", "Consider this draft. “It is important to note that all participants are kindly requested to submit their travel receipts by noon on Thursday to ensure timely reimbursement.” Before rewriting, underline what someone has to do, what they need to send and when. If you strip away the courtesy phrases, the message still has a purpose. People want their expenses paid on time."],
      ["Put the action first", "Try “Please send your travel receipts by noon on Thursday so we can reimburse you on time.” The new opening gets straight to the request. The second half keeps the reason, which helps the reader understand why the deadline matters."],
      ["Check what could go wrong", "Compare that line with “Send receipts on Thursday and we’ll pay you by Friday.” It sounds conversational, but it drops the noon cutoff and invents a payment date. In the editor, open Changes and look for numbers, names and promises that appeared or disappeared. Restore the original detail whenever the draft gives you no reason to change it."],
    ],
  },
  {
    slug: "choose-a-writing-tone",
    title: "How to choose a tone for a difficult email",
    description: "Compare friendly, professional and formal versions of a delayed delivery notice. See which details should stay the same in every version.",
    published: "2026-12-21",
    sections: [
      ["Decide what the reader needs", "Suppose a shipment will arrive Wednesday instead of Monday. Your customer needs the new date and a way to change the delivery. Write those details first. Your relationship with the reader can guide the rest."],
      ["Try three openings", "Friendly works for a regular customer. “I’m sorry your order is running late. It’ll arrive Wednesday instead of Monday.” Professional works for a new client. “Your delivery has moved from Monday to Wednesday. I apologize for the delay.” A formal notice might begin “We regret that your order, originally scheduled for Monday, will arrive on Wednesday.”"],
      ["Keep the next step clear", "Close each version with the same instruction. “Reply to this email if Wednesday doesn’t work for you.” Read the whole message aloud. An apology can sound sincere in any register, but a long explanation before the delivery date makes the reader hunt for the news."],
    ],
  },
  {
    slug: "cut-filler-keep-meaning",
    title: "Cut filler without cutting meaning",
    description: "Learn which introductory phrases to delete and which qualifiers to keep when revising an AI-assisted report.",
    published: "2026-12-21",
    sections: [
      ["Separate filler from evidence", "Start with “It is worth mentioning that, in our small pilot, participants generally finished the exercise in less time.” Delete “It is worth mentioning that.” Nothing about the pilot changes. Delete “small” or “generally” and the claim begins to sound stronger than the evidence."],
      ["Give the sentence a subject", "“Participants in our small pilot usually finished the exercise faster” keeps the limits of the observation. If the report explains what participants were compared with, name that comparison here. Otherwise, flag the gap for the author instead of guessing."],
      ["Read the surrounding paragraph", "Two short sentences can hide a missing connection. If a paragraph jumps from faster completion to a recommendation, ask whether the research also measured accuracy. A useful revision might be a question for the team rather than another polished sentence."],
    ],
  },
] as const;
