# Jony Goes to Med School: How AI Really Learns

**Format:** Explainer video, about 6:30 (with a ~60 sec vertical short at the end)
**Audience:** Curious developers who haven't trained a model but want to understand what each piece does
**Core idea:** AI training isn't pouring knowledge into a brain. It's behavior training, like going to school.

## Analogy map

| Story | AI concept |
|---|---|
| Jony | The model |
| Jony's brain dials | Weights |
| Middle school and high school | Pretraining |
| Med school classroom (examples and feedback) | Fine-tuning (instruction tuning) |
| Clinical rotations (try, get scored, adjust) | Reinforcement learning (RLHF) |
| Final exam | Evaluation |
| Diploma and locked brain | Released model, frozen weights |
| Post-graduation specialty (cardiology) | LoRA |
| Hospital library | RAG |
| Guessing without a book | Hallucination |
| The hospital's policies and systems | Harness |
| Patient walking in | Prompt |

---

## Scene 1: Hook (0:00-0:20)

**Visual:** A cartoon head being filled with books through a funnel. A red X appears over it. Jony waves from the corner.

> "Most people think training an AI means pouring knowledge into its brain. But that's not what happens. It's much closer to growing up, going to school, and becoming a specialist. Let me introduce you to Jony. He'll show you how it works."

## Scene 2: Meet Jony = Pretraining (0:20-0:55)

**Visual:** Jony, a middle schooler with a backpack. On his wall is a poster of a heart labeled "Future Cardiologist". Floating subject icons: math, English, history, geography, civics. Above his head, a small brain with many tiny dials labeled "weights".

> "Meet little Jony. He's in middle school, and he dreams of becoming a cardiologist one day. But right now, he's just learning the basics. Math, English, history, geography, civics, and more, first in middle school, then in high school. Nobody is teaching him medicine yet. He's learning how to read, write, reason, and understand the world. In AI, we call this pretraining. And inside Jony's head, every lesson turns tiny dials, billions of them. We call them weights. By the end, Jony can talk about almost anything. But he's nowhere near a doctor yet."

*Optional dev line:* "Under the hood, his main exercise is simple: guess the next word, over and over, across millions of pages."

## Scene 3: Med School = Fine-tuning, then Reinforcement Learning (0:55-2:20)

### Part A: The classroom (fine-tuning)

**Visual:** Jony in a white coat in a classroom, red-faced, holding an exam marked "Correct answer, wrong approach". A teacher kneels next to him, showing two sample answers side by side: a thumbs down and a thumbs up. The dials in his head turn.

> "Years later, Jony makes it into med school, and on one of his first exams, something unexpected happens. He gets the answer right, but his teacher still marks it down. Why? Because he rushed. He never asked the patient a single question. 'Jony,' the teacher says, 'knowing the answer isn't enough. A doctor asks, checks, explains, and is careful.'
>
> That's what med school really is. Not just facts. Hundreds of cases, good answers next to bad ones, a teacher saying 'more like this, less like that.' Jony slowly learns how to think, how to speak, and how to behave like a doctor.
>
> In AI, this is fine-tuning. We show the model examples of good behavior, and the dials turn again. And notice what's changing: not a pile of facts, but habits. Facts do get in, but blurry. Jony remembers how diabetes works, not the exact dose of a rare drug. Training shapes behavior. Facts stay fuzzy."

### Part B: Clinical rotations (reinforcement learning)

**Visual:** Night shift. Jony walks beside Dr. Rivera, a senior doctor. He proposes a plan. Thumbs up. He proposes another. The senior shakes her head and points at a chart. A scoreboard floats above Jony. The dials turn toward the higher scores.

> "Then comes the part of med school Jony loves most: clinical rotations. He shadows Dr. Rivera on night shift, and this time nobody hands him the answer. He has to try. 'I'd prescribe this.' 'Good call.' 'I'd send him home.' 'Not without checking his allergies.' Over months, Jony learns what works from the reactions he gets. And something subtle happens: saying 'I'm not sure, let me check' earns more approval than a confident guess that turns out wrong.
>
> In AI, this is reinforcement learning, often with human feedback. The model tries answers, gets scored, and the dials move toward whatever scores higher. First Jony learned from examples. Now he learns from consequences. And it's a big reason today's models are often willing to say 'I don't know'."

## Scene 4: Final Exam and Diploma (2:20-3:05)

**Visual:** Jony in his last year, taking the final exam. The exam shows a score. He walks across the stage and gets his diploma. A padlock clicks on his brain. Then a split frame: "Doctor" badge on the left, an empty slot labeled "Cardiologist?" on the right.

> "Jony finally reaches his last year. He takes the final exams, graduates, and gets his diploma. In AI, the exam is evaluation: tests that check whether the model behaves the way we trained it to. Pass, and the model is released, and its dials are locked. This is the model you actually talk to. Now Jony is a doctor. But for all he studied, he's still not a cardiologist. He knows medicine broadly, and he can handle most things well. But he's a generalist, just like a general-purpose AI model: capable at almost everything, an expert at nothing in particular. And here's a common misconception: when you chat with it, it isn't learning. Every patient walks in, gets seen, and Jony's brain stays exactly the same. So if he wants to be that heart specialist, he still has one more step to go..."

## Scene 5: Post-graduation = LoRA (3:05-4:10)

**Visual:** Jony, now in a white coat, tired but smiling, walks into a hospital's cardiology wing. His brain appears in gray with a padlock (frozen). A small glowing layer, "the specialty layer", sits on top of it like a sticky note on a textbook. Cases of heart patients flow in, and only the small layer's dials turn. On the right, other layers wait in a drawer: "Pediatrics", "Emergency", "Friendly bedside manner".

> "So Jony wants to be a cardiologist. And now he has a choice. Go back to school and start over? A whole new degree, years of his life, and rewriting everything he already knows? That's full fine-tuning. It works, but it's expensive, slow, and a bit silly. Jony already knows how to be a doctor. He knows how to listen, how to examine, how to stay calm when a patient is scared. Why would he relearn all of that?
>
> So instead, he does what real doctors do: post-graduation. A specialty program. For a couple of years, he works beside cardiologists, sees hundreds of heart cases, and learns the things only a heart specialist knows. What to look for in an ECG. What to worry about first. How to explain a scary diagnosis to someone holding their chest.
>
> Notice what's *not* happening. Jony isn't becoming a different person. His foundations stay exactly as they are. He's just adding a thin layer on top: specialized knowledge, specialized habits, a specialized way of thinking.
>
> That's LoRA. In AI, the original dials stay frozen. Instead, we attach a tiny set of new dials, often less than one percent of the model's size, and we train only those. When the model answers, the old dials do their thing, and the small add-on gently nudges the result in one direction. Same brain, a slightly different instinct.
>
> And that's why it's so useful. It's cheap, it's fast, and the add-on is a small file you can keep, share, and swap. Cardiology today. Pediatrics tomorrow. Same Jony, new specialty, all without ever touching his diploma."

## Scene 6: Library = RAG (4:10-5:00)

**Visual:** A hospital at 2 a.m. Dr. Jony stands in front of a patient chart with a drug name he's never seen. A thought bubble shows a fuzzy question mark, then a "guess" with a warning sign. He turns, walks to the library, and a librarian hands him three pages. The pages land on his desk. His brain doesn't change.

> "It's 2 a.m., and Dr. Jony has a patient on a heart drug that was approved just last month. He's never heard of it. He has two options. He could guess, and sound confident doing it. Or he could walk to the hospital library.
>
> A good doctor walks to the library. The librarian finds the right pages, Jony reads them, then he treats the patient. And here's the key part: Jony didn't go back to school, and he didn't earn another certificate. His brain didn't change at all. He just looked something up.
>
> That's RAG, retrieval-augmented generation. A question comes in, a search finds the relevant documents, and they're placed next to the question for the model to read. It's always up to date, easy to correct, and you can point to the source. The catch: if the librarian hands over the wrong book, Jony will confidently use it. And when there's no book at all, a doctor who doesn't know often just guesses. In AI, that's called a hallucination."

## Scene 7: Harness = The Hospital (5:00-5:50)

**Visual:** Jony, pages in hand, heads to the patient's room with a confident stride. He stops at the door. A big "?" appears above his head: "What if I'm wrong?" The camera pulls back to reveal the whole hospital around him. Each safeguard lights up as it's named: pharmacist stamp, interaction alert, checklist, lab calculator, a group of doctors in discussion, a senior doctor's signature. A "retry" arrow loops back to Jony.

> "Jony is eager to go to his patient and confidently talk about the new drug. But there's still one thing. What if Jony is wrong?
>
> That's why the hospital has mandatory policies, where nobody relies on memory or willpower. Every prescription gets a second look from a pharmacist. A system flags dangerous drug combinations. A checklist runs before every surgery. Sometimes, other doctors are even called in to reason through the case together. The lab does the math, not Jony. And for the big calls, a senior doctor signs off. If something doesn't add up, it goes back to Jony to try again.
>
> That's the harness. In AI, it's everything around the model that isn't the model: the tools it can call, the documents it can search, other models, sub-agents, the checks on its output, the limits on what it's allowed to do, and the loop that lets it try, verify, and retry. If you've ever built an agent loop, you've built a harness.
>
> It won't make Jony perfect. But it makes his mistakes catchable. A great doctor in a great hospital beats a great doctor alone."

**Visual mapping (for illustrators):**
- Pharmacist, interaction alert, checklist = output checks and guardrails
- Lab does the math = tool use (calculator, code execution, search)
- Other doctors reasoning together = multiple models or sub-agents
- Senior doctor signs off = human approval for high-risk actions
- "Goes back to Jony to try again" = the retry loop

## Scene 8: Recap (5:50-6:30)

**Visual:** Jony's whole life in one frame: kid, med student, doctor with diploma, doctor with badge, doctor at the library, doctor in the hospital. Four labels light up in turn: Brain, Badge, Library, Hospital. Then the cheat sheet appears.

> "So that's Jony's story. School shaped how he thinks. That's the brain, the weights. His specialty gave him a new instinct without rewriting who he is. That's LoRA. The library gave him this week's facts. That's RAG. And the hospital keeps him honest. That's the harness.
>
> Change how it acts? Train it, with LoRA if you can. Change what it knows? Retrieve. Want to trust it? Build the harness. Jony didn't become a great doctor by memorizing everything. He became one by learning how to think, knowing where to look, and working somewhere that catches his mistakes."

**Cheat sheet (on screen):**

| Piece | Does the brain change? | What it gives Jony |
|---|---|---|
| Pretraining, fine-tuning, RL | Yes | How he thinks and behaves |
| LoRA | A little (small add-on) | A specialty, swappable |
| RAG | No | Facts, looked up on demand |
| Harness | No | Checks, tools, retries |

---

## Short version (about 60 seconds, vertical 9:16)

**Hook on screen (first second):** "AI doesn't learn like you think."

> **[0:00]** "Meet Jony. He's twelve, and he dreams of becoming a cardiologist."
>
> **[0:07]** "First he learns the basics: math, English, history. That's pretraining. Billions of tiny dials, called weights, get nudged."
>
> **[0:17]** "In med school, a teacher marks his right answer wrong. He rushed. Medicine isn't just facts, it's how you behave. That's fine-tuning."
>
> **[0:27]** "Diploma. Dials locked. He's a doctor, but not a cardiologist. Not yet."
>
> **[0:33]** "Does he redo the whole degree? No. He adds a thin layer of heart-specialist instinct. That's LoRA: old dials frozen, tiny add-on, swappable."
>
> **[0:44]** "2 a.m.: a brand-new drug he's never seen. Does he guess? No. He goes to the library. That's RAG: look it up, brain unchanged."
>
> **[0:54]** "Change how it acts? Train. Change what it knows? Retrieve."

*Possible companion short:* the harness scene alone (Scene 7), about 45 seconds, opening with "What if Jony is wrong?"

---

## Production notes

- **One character, one look.** Jony's age progression is the visual spine: kid with backpack, teen, med student, doctor with diploma, doctor with badge, doctor at the library, doctor in the hospital. Only the accessory changes.
- **Always show the dials.** Spinning dials mean the brain changes. A padlock means it's locked. RAG and the harness are the parts where no dial moves.
- **Simplifications made on purpose.** "Under one percent" for LoRA is typical, not a rule. Pretraining is really next-word prediction (optional line in Scene 2). Reinforcement learning is a family of methods; the script uses the human-feedback version for clarity.
- **Runtime.** Total is about 6:30 at a calm pace. If it needs to be shorter, trim in this order: the "Notice what's *not* happening" paragraph in Scene 5, the "easy to correct, point to the source" sentence in Scene 6, then shorten the Scene 8 recap to its last paragraph.
- **Possible follow-ups:** prompts and context windows (the doctor's desk), and when RAG beats fine-tuning.
