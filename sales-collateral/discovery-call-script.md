# Discovery Call Script

## Overview

Duration: 35 minutes (hard stop — respect their time)
Goal: Understand their vision deeply enough to write a proposal, identify their budget range, and establish yourself as the expert guide they need.

Pre-call preparation (15 minutes):
- Review their prototype and your notes
- Check their LinkedIn, company website, and any press
- Review their Crunchbase profile and funding history
- Prepare 2–3 specific observations about their prototype to reference
- Have their comparison document open for the technical teardown section

---

## Phase 1: Opening — Build Rapport and Set Agenda (2 minutes)

### Opening Statement

"{{name}}, thanks for making the time. Before we jump in, I want to make sure this call is useful for you regardless of whether we end up working together. So here is what I am thinking for the next 30 minutes:

First, I want to hear about your vision for {{company}} — where you are, where you are headed, and what is driving the timeline. Then I will walk you through some observations from the prototype we built, specifically around what it would take to go from concept to production. And if it feels like a good fit on both sides, we can talk about what working together would look like.

Sound good? Anything you want to make sure we cover?"

### Rapport Builders (pick one that is genuine)

- "By the way, I saw your post about {{recent_post_topic}} — that really resonated with something we have been seeing with our clients."
- "I noticed you came from {{previous_company}} — how has that experience shaped what you are building at {{company}}?"
- "Congrats on the {{recent_milestone}}. That is a serious signal that the market is paying attention."

**Key principle:** Keep rapport to 60–90 seconds maximum. Founders are busy and respect people who get to the point.

---

## Phase 2: Understanding Their Vision (10 minutes)

### Core Vision Questions

Ask these in a conversational flow, not as a checklist. Listen for the underlying motivations behind their answers.

**1. The Origin Story**
"Tell me the story behind {{company}}. What made you decide this needed to exist?"

*Listen for:* Personal pain point vs. market opportunity. Passion level. How long they have been thinking about this.

**2. The User**
"Walk me through your ideal user. Who is the first person who opens your app, and what problem are they trying to solve in that moment?"

*Listen for:* Specificity. "Everyone" is a red flag. A named persona is a green flag.

**3. The Core Loop**
"What is the one thing a user does in your product that makes them come back tomorrow?"

*Listen for:* Whether they have thought about retention or only acquisition. This reveals product maturity.

**4. The Business Model**
"How does {{company}} make money? And at what point in the user journey does that happen?"

*Listen for:* Clarity on monetization. Are they building a business or a project?

**5. Current State**
"Where are you today? Do you have anything live, or is the prototype we built the furthest visualization of the product so far?"

*Listen for:* Existing code, previous dev attempts, technical debt you might inherit.

**6. The Timeline**
"What is driving the timeline? Is there a launch date, a funding milestone, or a competitive window you are working against?"

*Listen for:* Urgency level. Funded founders usually have board-driven timelines. Bootstrapped founders are more flexible.

**7. The Budget Frame**
"Have you set aside a specific budget for the development phase, or are you still figuring out what this should cost?"

*Listen for:* Do not push for an exact number. You want to know if they have a range, have done research on costs, or have no idea. All are fine — but your proposal will differ for each.

**If they deflect on budget:**
"Totally fair. Here is why I ask — we offer three tiers of engagement, and I want to make sure the proposal I send you is actually relevant rather than a number that is way off from what you are thinking. Even a rough range helps me calibrate. Are we talking tens of thousands, or hundreds of thousands?"

### Active Listening Techniques

- **Mirror:** Repeat the last 2–3 words of their sentence as a question. ("...cross-border payments?" — this encourages them to elaborate)
- **Label:** Name the emotion or motivation. ("It sounds like speed to market is the real priority here.")
- **Summarize:** Every 3–4 minutes, briefly summarize what you have heard. ("So if I am hearing you right, the core bet is that {{summary}}. Is that accurate?")

---

## Phase 3: Technical Teardown (10 minutes)

### Transition Statement

"This is really helpful, {{name}}. I have a much clearer picture now. Let me share some observations from when we built the prototype — because there are a few things that jumped out that I want to flag."

### Prototype Observations

Walk through these with the comparison document visible (share screen if on video call):

**1. Architecture Gaps**
"The prototype gives you a great sense of the user experience, but underneath the hood, it is running on {{prototype_tech}} with no real backend. For a production version of {{company}}, you would need {{production_requirements}} — things like proper authentication, a database architecture that can handle {{data_type}}, and API integrations with {{integration_examples}}."

**2. Security Requirements**
"One thing that is easy to overlook at the concept stage is security. Depending on your user data — and especially because you are handling {{data_sensitivity}} — you will need {{security_requirements}}. This is not optional; it is table stakes for {{industry}} products."

**3. Scalability Considerations**
"The prototype works beautifully for one user clicking through a flow. But what happens when you have 100 concurrent users? 1,000? 10,000? The architecture decisions you make now determine whether you hit a wall at {{scaling_point}} or sail past it."

**4. The Integration Layer**
"I noticed that {{company}} will need to connect with {{integration_1}}, {{integration_2}}, and likely {{integration_3}}. Each of those is a non-trivial integration — they have their own APIs, rate limits, authentication flows, and edge cases. This is typically where 30–40% of real development time goes."

**5. What the Prototype Got Right**
"Now, here is what is great about the prototype — the user flow from {{flow_start}} to {{flow_end}} is solid. The information architecture makes sense. And the core concept is validated — you can see it working. That is exactly the point of the concept preview. The question now is how to take that validated concept and build it for real."

### Key Talking Points

- Frame gaps as "things to plan for," not as flaws
- Always connect technical requirements back to their business goals
- Use the comparison document as a visual anchor
- Make it clear that ALL prototypes have these gaps — it is not a failing of the concept

---

## Phase 4: Presentation — Your Process (8 minutes)

### Transition Statement

"So here is the good news — everything I just described is completely solvable. This is what we do every day. Let me walk you through how we would approach this."

### Process Overview

"Our process has four phases, and it maps really well to what {{company}} needs:

**Phase 1: Product Strategy Sprint (Week 1–2)**
We take everything from this conversation, your prototype, and our own research, and we produce a detailed product roadmap. User stories, technical architecture, database design, API mapping. You will know exactly what is being built before a single line of production code is written.

**Phase 2: Foundation Build (Week 3–6)**
This is where we build the core infrastructure — authentication, database, API layer, CI/CD pipeline. It is the least sexy phase but the most important. Without a solid foundation, everything built on top is fragile.

**Phase 3: Feature Development (Week 7–12+)**
This is where the product starts to look like your prototype — but real. Every feature is built with proper error handling, edge cases, loading states, and responsive design. We do weekly demo calls so you see progress every 7 days. No disappearing for a month.

**Phase 4: Launch Preparation (Final 2 weeks)**
QA testing, security audit, performance optimization, app store submission (if mobile), monitoring and alerting setup, and a documented deployment pipeline. You launch with confidence, not anxiety."

### Portfolio Highlight

"To give you a concrete example — we built something similar for {{portfolio_client}}. They came to us with {{portfolio_starting_point}}, and we delivered {{portfolio_outcome}} in {{portfolio_timeline}}. They are now {{portfolio_current_status}}. Happy to connect you with their founder if you want a reference."

### Tier Overview

"In terms of investment, we work in three tiers:

**Starter — $15,000–$30,000:** Core MVP. One platform (web or mobile), essential features only, 6–8 week timeline. Best for validating your core hypothesis with real users.

**Growth — $30,000–$75,000:** Full-featured MVP. Web and mobile, integrations, admin dashboard, analytics. 8–14 week timeline. Best for founders who have validated the concept and are ready to go to market.

**Scale — $75,000–$150,000+:** Production-grade platform. Multi-platform, advanced integrations, custom infrastructure, compliance, ongoing support. 14–24 week timeline. Best for funded startups building for scale from day one.

I will put together a detailed proposal with the specific scope for {{company}} — but wanted to give you the landscape so we are calibrated."

---

## Phase 5: Close — Next Steps (5 minutes)

### The Check-In

"{{name}}, I want to check in. Based on everything we have discussed — does this feel like the right kind of partnership for what you are trying to build?"

*If positive:*
"Great. Here is what happens next."

*If hesitant:*
"I appreciate the honesty. What is the biggest concern on your mind right now?"
(Address the concern, then proceed if appropriate. See the Objection Handling Guide for responses.)

### Next Steps Statement

"Here is what I will do on my end:

1. **This week:** I will send over a detailed proposal tailored to {{company}}. It will include the full scope, timeline, investment breakdown, and the team I would assign to this project.

2. **With the proposal:** I will include a milestone-based payment schedule so you can see exactly what you are paying for at each stage.

3. **After you review:** We will jump on a 20-minute call to walk through any questions, adjust the scope if needed, and decide whether to move forward.

Does that work? And what is the best timeline for you to review a proposal — would later this week work, or do you need more time?"

### Calendar the Follow-Up

"Let me grab a time for our proposal review call right now so we are locked in."

*Book the call before hanging up. Do not leave it to email.*

### Closing

"{{name}}, really enjoyed this conversation. I can tell you have thought deeply about {{company}}, and I am genuinely excited about the product potential. I will have that proposal in your inbox by {{proposal_delivery_date}}. If anything comes up between now and then, you have my email and my number.

Talk to you on {{follow_up_date}}."

---

## Post-Call Checklist (Complete Within 1 Hour)

- [ ] Send a thank-you email summarizing key discussion points
- [ ] Update CRM with call notes, budget range, timeline, and next steps
- [ ] Tag prospect as `discovery-completed`
- [ ] Begin drafting proposal using `proposal-template.md`
- [ ] Schedule internal team review of proposal before sending
- [ ] Prepare portfolio examples and references mentioned on the call
- [ ] Set reminder for proposal delivery date
- [ ] Set reminder for follow-up call

## Common Mistakes to Avoid

1. **Talking more than 40% of the time.** This call is about listening. If you are talking more than the prospect, you are doing it wrong.
2. **Jumping to solutions too fast.** Let them fully explain the problem before you start solving it.
3. **Quoting an exact price on the call.** Always say "I will put together a detailed proposal." A number on a call gets misremembered and is hard to change.
4. **Forgetting to book the follow-up call.** If you leave it to "I will email you to schedule," you will lose 40% of these deals.
5. **Underselling the complexity.** It is tempting to say "oh, that is easy" to make them feel good. But if you understate difficulty now, scope creep and disappointment come later.
