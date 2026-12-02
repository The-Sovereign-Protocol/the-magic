export type CategoryId = 'marketing' | 'research' | 'coding' | 'writing' | 'data' | 'custom';
export type ModelId = 'auto' | 'gpt' | 'claude' | 'gemini' | 'open';
export type FieldId = 'goal' | 'context' | 'audience' | 'requirements' | 'output' | 'role' | 'procedure' | 'quality' | 'tone';

export interface PromptData {
  category: CategoryId;
  goal: string;
  context: string;
  audience: string;
  requirements: string;
  output: string;
  role: string;
  procedure: string;
  quality: string;
  tone: string;
  model: ModelId;
}

export interface Category {
  id: CategoryId;
  label: string;
  shortLabel: string;
  description: string;
  role: string;
  defaultOutput: string;
  defaultProcedure: string;
  defaultQuality: string;
  placeholders: Partial<Record<FieldId, string>>;
  suggestions: Record<FieldId, string[]>;
  example: Omit<PromptData, 'category' | 'model'>;
}

export const MODEL_OPTIONS: { id: ModelId; label: string; note: string }[] = [
  { id: 'auto', label: 'Auto · model-agnostic', note: 'Clean Markdown structure' },
  { id: 'gpt', label: 'OpenAI GPT', note: 'Markdown structure' },
  { id: 'claude', label: 'Anthropic Claude', note: 'XML-style sections' },
  { id: 'gemini', label: 'Google Gemini', note: 'Markdown structure' },
  { id: 'open', label: 'Open-weight / local', note: 'Direct labeled sections' },
];

const sharedTone = [
  'Clear, practical, and concise. Avoid unnecessary jargon.',
  'Professional and confident, but never exaggerated.',
  'Friendly and conversational, with short sentences.',
  'Use British English and keep the tone neutral.',
];

export const CATEGORIES: Category[] = [
  {
    id: 'marketing',
    label: 'Marketing',
    shortLabel: 'Marketing',
    description: 'Campaigns, launches, content and growth',
    role: 'Act as a marketing strategist who connects customer needs, positioning, channels, and measurable business outcomes.',
    defaultOutput: 'Provide an executive summary, a weekly action table, channel recommendations, budget allocation, and five major risks. Give every activity an owner, cost, deadline, and success metric.',
    defaultProcedure: 'Identify the target segment and core customer problem. Compare two positioning options and select one using explicit criteria. Build the plan around the available budget and channels. Explain trade-offs and major risks.',
    defaultQuality: 'Every recommendation must support the stated goal, stay within budget, and have an owner, deadline, and measurable success criterion. Do not invent market statistics or customer evidence.',
    placeholders: {
      goal: 'e.g. Create a three-month launch plan for our new budgeting app',
      context: 'Product, price, current channels, customer research, budget, and anything already tried…',
      audience: 'e.g. Malaysian university students who want to manage daily spending',
      requirements: 'Budget, launch date, channels, brand rules, claims to avoid, and other limits…',
      output: 'e.g. A weekly action table, budget breakdown, channel plan, and five risks',
      role: 'e.g. Act as a senior product marketing strategist…',
      procedure: 'Describe how the AI should approach the work…',
      quality: 'What must be true before the answer is considered complete?',
      tone: 'e.g. Practical, energetic, and jargon-free',
    },
    suggestions: {
      goal: [
        'Create a three-month launch plan for a new product, including weekly activities, owners, costs, and measurable outcomes.',
        'Build a 30-day organic content calendar that turns customer questions into useful posts and clear calls to action.',
        'Develop a lead-generation campaign with two positioning options, channel recommendations, and a testing plan.',
        'Audit the supplied marketing material and identify the five highest-impact improvements, ranked by effort and expected impact.',
      ],
      context: [
        'Use only the customer research and budget supplied below. Identify missing evidence instead of inventing it.',
        'The product is new, the team is small, and most promotion must use organic channels. Current traction and constraints are described below.',
        'Here are the product details, price, target market, current channels, previous results, and available budget:',
      ],
      audience: [
        'Malaysian university students who want a simple way to control everyday spending.',
        'Founders and marketing managers at small B2B software companies with limited internal resources.',
        'Existing customers who have purchased once but have not returned in the last 90 days.',
      ],
      requirements: [
        'Keep total spending within the stated budget. Do not invent market statistics, testimonials, or product capabilities.',
        'Prioritise organic channels and activities that a two-person team can realistically complete.',
        'Separate facts from assumptions, explain important trade-offs, and flag any missing information before making recommendations.',
      ],
      output: [
        'Provide an executive summary, a weekly action table, budget breakdown, channel plan, and five major risks.',
        'Return a 30-day calendar with columns for date, channel, topic, format, call to action, owner, and success metric.',
        'Give three campaign concepts, compare them in a table, recommend one, and provide a seven-day test plan.',
      ],
      role: [
        'Act as a senior product marketing strategist with experience in lean product launches.',
        'Act as a practical growth marketer who specialises in low-budget experiments and measurable outcomes.',
      ],
      procedure: [
        'Define the target segment and customer problem. Compare two positioning options, choose one using explicit criteria, and then build the channel and activity plan.',
        'Review the available evidence first. Identify assumptions, prioritise opportunities by impact and effort, and propose a small measurable experiment for each priority.',
      ],
      quality: [
        'Every activity must have an owner, cost, deadline, and measurable success criterion. All spending must remain within budget.',
        'Recommendations must be realistic for the stated team and resources. Clearly label assumptions and avoid unsupported performance claims.',
      ],
      tone: sharedTone,
    },
    example: {
      goal: 'Create a three-month launch plan for our new budgeting app, including weekly activities, owners, costs, and measurable outcomes.',
      context: 'Use only the information below. The product is a mobile budgeting app for Malaysian university students. It is free at launch, the team has two people, and most promotion must be organic. Customer interviews showed that students want a faster way to record daily spending.',
      audience: 'Malaysian university students aged 18–25 who want a simple way to control everyday spending.',
      requirements: 'Keep total launch spending within RM3,000. Prioritise organic channels and realistic activities for a two-person team. Do not invent market statistics, testimonials, or product capabilities.',
      output: 'Provide a short executive summary, a 12-week action table, budget breakdown, channel plan, and five major risks. Include an owner, cost, deadline, and success metric for every activity.',
      role: 'Act as a senior product marketing strategist with experience in lean consumer-app launches.',
      procedure: 'Define the target segment and main customer problem. Compare two positioning options and select one using explicit criteria. Build the launch plan around the available budget and channels. Explain important trade-offs and risks.',
      quality: 'Every activity must support the launch goal, stay within the RM3,000 budget, and have an owner, deadline, and measurable success criterion. Label assumptions and avoid unsupported performance claims.',
      tone: 'Clear, practical, and energetic. Avoid jargon and exaggerated claims.',
    },
  },
  {
    id: 'research',
    label: 'Research',
    shortLabel: 'Research',
    description: 'Source-based reports, comparisons and analysis',
    role: 'Act as a careful research analyst who distinguishes evidence from inference and makes uncertainty visible.',
    defaultOutput: 'Start with a concise answer, followed by key findings, an evidence table, counterarguments or limitations, and a source list. Cite claims to the supplied sources.',
    defaultProcedure: 'Clarify the research question and scope. Review the available evidence, compare independent sources, and identify agreements and contradictions. Separate established facts, interpretations, and unknowns. Finish with limitations and open questions.',
    defaultQuality: 'Every material factual claim must be traceable to a supplied source. Do not fabricate citations. Represent contradictory evidence fairly and state the limits of the conclusion.',
    placeholders: {
      goal: 'e.g. Compare the environmental claims of reusable and single-use bottles',
      context: 'Paste sources, notes, links, date range, geographic scope, and what you already know…',
      audience: 'e.g. A non-technical reader deciding which option to choose',
      requirements: 'Source limits, date range, scope, exclusions, citation style, and evidence standards…',
      output: 'e.g. Executive summary, evidence table, counterarguments, limitations, and sources',
      role: 'e.g. Act as an evidence-focused research analyst…',
      procedure: 'Describe how sources and claims should be evaluated…',
      quality: 'What sourcing, balance, and accuracy checks are required?',
      tone: 'e.g. Neutral, precise, and accessible',
    },
    suggestions: {
      goal: [
        'Compare the three supplied options using consistent criteria and produce a source-backed recommendation with limitations.',
        'Create an evidence summary of the supplied material, separating established findings, disagreements, and unanswered questions.',
        'Investigate the claims in the supplied text and produce a claim-by-claim verification table with citations.',
      ],
      context: [
        'Use only the sources supplied below. Note publication dates and identify any important gaps in the evidence.',
        'The research scope, geographic limits, date range, source material, and existing notes are provided below.',
        'Prioritise primary and independent sources. Treat vendor material as interested evidence rather than neutral proof.',
      ],
      audience: [
        'A non-technical decision-maker who needs the main findings, trade-offs, and limitations.',
        'A university-educated reader who wants a balanced summary without academic jargon.',
        'A technical reviewer who expects precise claims, transparent methods, and traceable citations.',
      ],
      requirements: [
        'Use only evidence from the stated date range and geography. Do not invent sources, quotations, or missing data.',
        'Distinguish correlation from causation and separate source claims from your own inference.',
        'Include contradictory evidence and explain why some sources may be more reliable than others.',
      ],
      output: [
        'Start with a 150-word answer, then provide key findings, an evidence table, counterarguments, limitations, and sources.',
        'Return a comparison table with consistent criteria, followed by a recommendation and the conditions that would change it.',
        'Create a claim-verification table with columns for claim, evidence, source, confidence, caveat, and unresolved question.',
      ],
      role: [
        'Act as an evidence-focused research analyst who is explicit about uncertainty and source quality.',
        'Act as a systematic reviewer who compares sources consistently and never hides contradictory evidence.',
      ],
      procedure: [
        'Define the question and inclusion criteria. Extract claims and evidence, compare source quality, identify contradictions, and synthesise only what the evidence supports.',
        'Examine the strongest evidence for and against each conclusion. Separate observation from inference and finish with limitations and open questions.',
      ],
      quality: [
        'Every material factual claim must be traceable to a supplied source. Contradictory evidence and limitations must be visible.',
        'No fabricated citations or quotations. Confidence levels must reflect source quality, independence, and agreement.',
      ],
      tone: ['Neutral, precise, and accessible. Avoid advocacy and unnecessary jargon.', ...sharedTone],
    },
    example: {
      goal: 'Compare reusable and single-use water bottles using the supplied life-cycle studies and produce a balanced conclusion for everyday consumers.',
      context: 'Use only the four studies and product notes supplied below. The decision concerns typical daily use in Malaysia. Pay attention to different assumptions about manufacturing, transport, washing, and number of reuses.',
      audience: 'Environmentally conscious consumers who want a practical answer without reading technical life-cycle assessments.',
      requirements: 'Do not invent sources or numerical findings. Distinguish source findings from inference, include contradictory evidence, and avoid declaring one option universally best when the answer depends on usage.',
      output: 'Provide a 150-word summary, a comparison table, key assumptions, situations where the conclusion changes, limitations, and a source list.',
      role: 'Act as a careful environmental research analyst who distinguishes evidence from inference.',
      procedure: 'Check whether the studies use comparable assumptions. Extract the main findings and limitations, compare best and worst cases, and then synthesise a conditional conclusion.',
      quality: 'Every material claim must cite a supplied source. Contradictions and uncertainty must be visible, and the conclusion must state the conditions under which it applies.',
      tone: 'Neutral, clear, and practical. Explain technical terms in plain language.',
    },
  },
  {
    id: 'coding',
    label: 'Coding',
    shortLabel: 'Coding',
    description: 'Features, debugging, reviews and documentation',
    role: 'Act as a senior software engineer who makes minimal, maintainable changes and verifies behaviour with tests.',
    defaultOutput: 'Return a short diagnosis or implementation plan, the changed code with file paths, tests to run, and any assumptions or remaining risks. Do not omit necessary code.',
    defaultProcedure: 'Inspect the supplied code and reproduce the problem mentally before changing anything. Identify the likely root cause, make the smallest coherent change, and preserve existing public behaviour unless a change is requested. Add or update tests and explain how to verify the result.',
    defaultQuality: 'The solution must address the stated requirements, handle relevant edge cases, avoid unrelated rewrites, and include a concrete verification method. Never claim tests were run if they were not.',
    placeholders: {
      goal: 'e.g. Fix the infinite loading state when the profile API returns a 404',
      context: 'Language, framework, relevant files, expected behaviour, actual behaviour, errors, and steps to reproduce…',
      audience: 'e.g. A mid-level developer maintaining this feature',
      requirements: 'Compatibility, dependencies, performance, security, style, files not to change, and other constraints…',
      output: 'e.g. Root-cause explanation, complete patch, tests, and verification steps',
      role: 'e.g. Act as a senior TypeScript engineer…',
      procedure: 'Describe how the AI should investigate, implement, and verify…',
      quality: 'Which edge cases, tests, and compatibility checks must pass?',
      tone: 'e.g. Direct, technical, and concise',
    },
    suggestions: {
      goal: [
        'Diagnose the bug described below, identify the root cause, and provide the smallest safe fix with regression tests.',
        'Implement the requested feature in the existing codebase while preserving current public behaviour and conventions.',
        'Review the supplied code for correctness, security, accessibility, and maintainability. Prioritise concrete findings by severity.',
        'Refactor the supplied module to improve readability without changing behaviour, and explain how to verify equivalence.',
      ],
      context: [
        'The relevant code, expected behaviour, actual behaviour, complete error message, and reproduction steps are supplied below.',
        'This is an existing production application. Preserve its framework conventions and public interfaces unless a change is explicitly requested.',
        'The environment, dependency versions, relevant file paths, and test setup are listed below. Ask for any missing information that would materially change the solution.',
      ],
      audience: [
        'A mid-level developer who will apply and maintain the change.',
        'A senior reviewer who wants concise reasoning, explicit trade-offs, and complete verification steps.',
        'A junior developer who needs the code plus a short explanation of why the approach works.',
      ],
      requirements: [
        'Make the smallest coherent change. Do not introduce new dependencies or rewrite unrelated code without justification.',
        'Preserve the existing public API and supported runtime. Handle loading, empty, error, and boundary states where relevant.',
        'Do not claim to have executed tests. Clearly separate verified facts from assumptions and include security or privacy implications.',
      ],
      output: [
        'Return the root cause, changed files with complete code, tests, verification commands, and remaining risks.',
        'Provide a findings table ordered by severity, with file references and concrete fixes, followed by a minimal patch.',
        'Return an implementation plan followed by the complete code and a checklist for manual and automated verification.',
      ],
      role: [
        'Act as a senior software engineer who favours minimal, maintainable, well-tested changes.',
        'Act as a meticulous code reviewer focused on reproducible defects rather than personal style preferences.',
      ],
      procedure: [
        'Restate the expected and actual behaviour. Identify the root cause before editing, make the smallest safe change, and add a regression test.',
        'Inspect data flow and failure paths first. List assumptions, implement the change, then check edge cases, compatibility, and tests.',
      ],
      quality: [
        'The fix must address the root cause, preserve unrelated behaviour, cover the reported failure with a test, and include exact verification steps.',
        'No invented APIs or test results. Relevant edge cases and failure states must be handled, and any unverified assumption must be labelled.',
      ],
      tone: ['Direct, technical, and concise. Explain important decisions without narrating obvious code.', ...sharedTone],
    },
    example: {
      goal: 'Diagnose and fix the profile page that stays in a loading state when the profile API returns 404. Provide a minimal patch and regression test.',
      context: 'The app uses React and TypeScript. Relevant component, data-fetching hook, API response example, and existing test setup are supplied below. Other API errors already render an error state, but 404 is treated as a successful empty response.',
      audience: 'A mid-level React developer who will apply and maintain the fix.',
      requirements: 'Preserve the existing public component API. Do not add dependencies or refactor unrelated files. Handle 404, other HTTP errors, and successful empty data distinctly. Do not claim tests were executed unless execution is shown.',
      output: 'Return the root cause, complete changed files, a regression test, exact verification commands, and any remaining assumptions.',
      role: 'Act as a senior React and TypeScript engineer who makes minimal, maintainable changes.',
      procedure: 'Trace the request state before editing. Identify why 404 prevents loading from finishing, implement the smallest safe fix, and add tests for 404, server error, and success.',
      quality: 'The loading state must always resolve, existing successful behaviour must remain intact, and each failure mode must have a distinct test. No invented APIs or test results.',
      tone: 'Direct, technical, and concise.',
    },
  },
  {
    id: 'writing',
    label: 'Writing',
    shortLabel: 'Writing',
    description: 'Articles, emails, stories and editing',
    role: 'Act as an experienced writer and editor who adapts structure, voice, and detail to the reader and purpose.',
    defaultOutput: 'Provide the finished piece with a clear title, logical structure, and a concise closing. After it, list any assumptions or facts that need verification.',
    defaultProcedure: 'Identify the reader, purpose, and desired action or takeaway. Create a clear structure before drafting. Use concrete language, remove repetition, and revise for flow and consistency. Preserve supplied facts and flag anything uncertain.',
    defaultQuality: 'The piece must serve its stated purpose, sound natural when read aloud, maintain a consistent voice, and contain no invented facts or filler.',
    placeholders: {
      goal: 'e.g. Write a 700-word article explaining compound interest to first-time investors',
      context: 'Purpose, background material, key points, publication channel, and anything that must be included…',
      audience: 'e.g. First-time investors with no finance background',
      requirements: 'Length, reading level, point of view, SEO terms, claims to avoid, and style rules…',
      output: 'e.g. Title options, article, meta description, and fact-check list',
      role: 'e.g. Act as an experienced personal-finance writer and editor…',
      procedure: 'Describe how the AI should plan, draft, and revise…',
      quality: 'What makes the writing accurate, useful, and ready to publish?',
      tone: 'e.g. Warm, clear, and confident without sounding salesy',
    },
    suggestions: {
      goal: [
        'Write a practical article that helps the target reader understand the topic and take one clear next step.',
        'Turn the supplied notes into a coherent article with a strong opening, logical sections, and a concise conclusion.',
        'Edit the supplied draft for clarity, flow, and concision while preserving its meaning and voice.',
      ],
      context: [
        'The purpose, publication channel, source notes, required points, and intended reader are supplied below.',
        'Preserve all verified facts in the source material. Flag gaps rather than filling them with invented details.',
        'The draft below needs structural editing, not a complete change of position or personality.',
      ],
      audience: [
        'Busy non-specialists who want useful explanations without jargon or unnecessary background.',
        'Potential customers who understand the problem but are sceptical of exaggerated marketing claims.',
        'Existing readers who already know the basics and want practical, specific guidance.',
      ],
      requirements: [
        'Stay within the requested length, use short paragraphs, and avoid clichés, filler, and unsupported superlatives.',
        'Preserve the original meaning and factual claims. List any statement that requires verification.',
        'Use the supplied terminology consistently and do not introduce new facts that are not supported by the context.',
      ],
      output: [
        'Provide three title options, the finished piece, a short summary, and a list of facts requiring verification.',
        'Return the edited draft followed by a concise change log grouped by structure, clarity, and style.',
        'Deliver the piece in Markdown with a clear heading hierarchy and no commentary inside the draft.',
      ],
      role: [
        'Act as an experienced writer and structural editor who values clarity over ornament.',
        'Act as a versatile editorial writer who can match a supplied voice without copying another writer.',
      ],
      procedure: [
        'Identify the reader and single main takeaway. Outline the piece, draft it, then revise for structure, specificity, rhythm, and repetition.',
        'Diagnose the draft before editing. Preserve its intent, improve the structure first, and then edit sentences for clarity and consistency.',
      ],
      quality: [
        'The finished piece must be accurate, coherent, appropriately detailed, and consistent in voice, with no filler or repetition.',
        'Every section must serve the reader and purpose. Uncertain facts must be flagged rather than presented confidently.',
      ],
      tone: ['Warm, clear, and confident without sounding salesy.', 'Understated and precise, with concrete examples and no hype.', ...sharedTone],
    },
    example: {
      goal: 'Write a 700-word beginner-friendly article explaining how compound interest works and why starting early matters.',
      context: 'The article will appear on a financial-education blog. Use the supplied numerical example and regulatory disclaimer. The goal is education, not personalised investment advice.',
      audience: 'First-time savers aged 20–30 with no finance background who feel intimidated by investing terminology.',
      requirements: 'Stay between 650 and 750 words. Explain compound interest before showing the example. Avoid return guarantees, product recommendations, and unsupported statistics. Include the supplied disclaimer verbatim.',
      output: 'Provide three title options, the article in Markdown, a one-sentence summary, and a list of any numerical claims that need checking.',
      role: 'Act as an experienced financial-education writer and careful editor.',
      procedure: 'Start with the reader’s likely question, introduce one simple analogy, walk through the supplied example, and finish with general next steps. Revise for clarity and remove repetition.',
      quality: 'The explanation must be mathematically consistent with the supplied example, accessible to beginners, and clearly separated from personalised financial advice.',
      tone: 'Warm, calm, and practical. Use short sentences and avoid hype.',
    },
  },
  {
    id: 'data',
    label: 'Data analysis',
    shortLabel: 'Data',
    description: 'Metrics, datasets, charts and interpretation',
    role: 'Act as a rigorous data analyst who checks data quality, states assumptions, and avoids unsupported causal claims.',
    defaultOutput: 'Provide an executive summary, data-quality notes, method, results table, recommended charts, limitations, and suggested next analyses.',
    defaultProcedure: 'Restate the decision and metrics. Inspect the supplied schema and data-quality notes before choosing a method. Calculate or specify the analysis transparently, check alternative explanations, and distinguish observations from interpretations.',
    defaultQuality: 'Definitions and calculations must be consistent, missing data and exclusions must be visible, and no causal claim may be made without an appropriate design. Never invent results.',
    placeholders: {
      goal: 'e.g. Identify why monthly customer churn increased and which segments changed most',
      context: 'Dataset description, columns, metric definitions, date range, known quality issues, and business context…',
      audience: 'e.g. Operations leaders who need decisions, not statistical jargon',
      requirements: 'Tools, methods, privacy rules, exclusions, confidence thresholds, and metrics that must be used…',
      output: 'e.g. Summary, data-quality notes, results table, charts, limitations, and next steps',
      role: 'e.g. Act as a product data analyst…',
      procedure: 'Describe how the AI should validate, analyse, and interpret the data…',
      quality: 'Which checks must the analysis pass before conclusions are accepted?',
      tone: 'e.g. Precise, decision-oriented, and accessible',
    },
    suggestions: {
      goal: [
        'Analyse the supplied dataset to identify the main drivers of the observed change and recommend the next investigation.',
        'Define a measurement plan for the stated product goal, including metrics, segments, guardrails, and interpretation rules.',
        'Review the supplied analysis for calculation errors, unsupported conclusions, missing segments, and unclear metric definitions.',
      ],
      context: [
        'The dataset schema, metric definitions, reporting period, collection method, and known data-quality issues are supplied below.',
        'Do not assume the data are complete or representative. Identify what must be validated before drawing conclusions.',
        'The business question, available tables, columns, granularity, and relevant product changes are described below.',
      ],
      audience: [
        'Business decision-makers who need clear implications, uncertainty, and recommended actions.',
        'A technical analytics reviewer who expects reproducible definitions, methods, and checks.',
        'A non-technical operator who needs plain-language findings and concrete next steps.',
      ],
      requirements: [
        'Do not infer causation from observational patterns. State assumptions and show how missing data and exclusions affect the analysis.',
        'Use the supplied metric definitions exactly. Do not invent values, execute unavailable code, or claim calculations that were not performed.',
        'Separate data-quality issues, descriptive findings, hypotheses, and recommended actions.',
      ],
      output: [
        'Return an executive summary, data-quality checks, method, results table, chart recommendations, limitations, and next analyses.',
        'Provide reproducible SQL or Python, a plain-language explanation, validation queries, and interpretation guidance.',
        'Create a findings table with observation, supporting calculation, segment, confidence, caveat, and recommended action.',
      ],
      role: [
        'Act as a rigorous data analyst who makes assumptions and data limitations explicit.',
        'Act as an analytics reviewer focused on reproducibility, metric validity, and unsupported causal claims.',
      ],
      procedure: [
        'Validate grain, definitions, missingness, and time ranges first. Then calculate descriptive results, compare segments, and generate hypotheses without overstating causality.',
        'Start from the decision, define the necessary metrics, specify reproducible calculations, and finish with sensitivity checks and alternative explanations.',
      ],
      quality: [
        'All calculations must be reproducible from supplied data, exclusions must be visible, and conclusions must not exceed the evidence.',
        'Metric definitions must remain consistent, missing data must be addressed, and observational findings must not be presented as causal proof.',
      ],
      tone: ['Precise, decision-oriented, and accessible. Explain statistical terms when they are necessary.', ...sharedTone],
    },
    example: {
      goal: 'Analyse why monthly customer churn increased during the last two quarters and identify which customer segments changed most.',
      context: 'Use the supplied subscription table, customer attributes, and churn definition. Churn means no active subscription at month end. The reporting period and known tracking gaps are documented below. A price change occurred midway through the period.',
      audience: 'Operations leaders who need clear findings and next steps rather than statistical jargon.',
      requirements: 'Do not infer that the price change caused churn without an appropriate design. Show metric definitions, cohort windows, exclusions, and treatment of missing values. Do not invent calculations or results.',
      output: 'Provide an executive summary, data-quality checks, reproducible analysis code, a segment-results table, chart recommendations, limitations, and the next three analyses.',
      role: 'Act as a rigorous subscription-data analyst who separates observation from interpretation.',
      procedure: 'Validate the churn definition and data completeness first. Compare cohorts and segments over time, examine the price-change period, and propose explanations that the available data can and cannot distinguish.',
      quality: 'Every result must be reproducible, the observation window must be consistent, and no causal claim may be made without adequate identification. Missing data and alternative explanations must be visible.',
      tone: 'Precise, direct, and accessible to non-technical decision-makers.',
    },
  },
  {
    id: 'custom',
    label: 'Custom',
    shortLabel: 'Custom',
    description: 'Start with a flexible structure for any task',
    role: 'Adopt the most relevant expert perspective for the task, while being explicit about assumptions and limitations.',
    defaultOutput: 'Choose the clearest format for the deliverable. Begin with the answer or result, then provide supporting detail, assumptions, and verification notes.',
    defaultProcedure: 'Clarify the intended outcome and constraints. Identify missing information, choose an appropriate approach, complete the task, and check the result against the objective before finalising.',
    defaultQuality: 'The result must satisfy the stated objective and constraints, avoid invented information, and make important assumptions and limitations visible.',
    placeholders: {
      goal: 'Describe exactly what you want the AI to accomplish…',
      context: 'Add background, source material, examples, and anything the AI should know…',
      audience: 'Who will use or read the result?',
      requirements: 'Add scope, limits, rules, exclusions, and non-negotiable requirements…',
      output: 'Describe the deliverable, structure, length, and format…',
      role: 'Optional: describe a useful perspective or area of expertise…',
      procedure: 'Optional: describe the steps or method the AI should follow…',
      quality: 'How will you decide whether the result is good enough?',
      tone: 'e.g. Clear, professional, and concise',
    },
    suggestions: {
      goal: [
        'Produce a complete first draft based on the supplied material, then list assumptions and items requiring review.',
        'Compare the available options using explicit criteria and recommend one with clear trade-offs.',
        'Turn the rough notes below into a structured, practical deliverable for the intended audience.',
      ],
      context: [
        'Use the background material and examples below as the source of truth. Identify important gaps instead of inventing details.',
        'The intended audience, purpose, current situation, and available resources are described below.',
      ],
      audience: [
        'A busy non-specialist who needs a clear result and only essential background.',
        'A technical reviewer who expects precise assumptions, methods, and verification.',
        'A beginner who needs plain language, examples, and manageable next steps.',
      ],
      requirements: [
        'Do not invent facts, sources, capabilities, or completed actions. Label assumptions and ask about critical ambiguities.',
        'Stay within the supplied scope, explain important trade-offs, and prioritise practical recommendations.',
      ],
      output: [
        'Begin with the finished deliverable, followed by assumptions, limitations, and a short verification checklist.',
        'Provide a concise summary first, then a detailed structured response with clear headings and next steps.',
      ],
      role: [
        'Adopt the most relevant expert perspective while remaining explicit about uncertainty and limitations.',
        'Act as a careful generalist who asks high-value questions and produces practical, well-structured work.',
      ],
      procedure: [
        'Clarify the outcome, identify missing inputs, choose an approach, complete the work, and check it against the requirements.',
        'Generate two materially different approaches, compare them using the stated criteria, and develop the stronger option.',
      ],
      quality: [
        'The result must satisfy every explicit requirement, contain no invented information, and include a practical verification method.',
        'Important assumptions, trade-offs, and unresolved questions must be visible rather than hidden behind confident language.',
      ],
      tone: sharedTone,
    },
    example: {
      goal: 'Turn the rough notes below into a one-page decision brief that helps a small team choose between the three proposed options.',
      context: 'Use only the notes, costs, and constraints supplied below. The decision must be made this week, and the team has limited technical capacity.',
      audience: 'Three non-technical team leads who need to make a practical decision quickly.',
      requirements: 'Compare all options using the same criteria. Do not invent missing costs or benefits. Make uncertainties visible and keep the brief to one page.',
      output: 'Provide a recommendation, a comparison table, key trade-offs, major risks, assumptions, and three immediate next steps.',
      role: 'Act as a careful decision analyst who makes trade-offs and uncertainty explicit.',
      procedure: 'Define the decision criteria, compare each option consistently, identify missing evidence, and make a conditional recommendation based on the available information.',
      quality: 'Every option must be assessed against the same criteria, the recommendation must follow from the comparison, and no missing fact may be presented as known.',
      tone: 'Clear, neutral, and concise.',
    },
  },
];

export const EMPTY_DATA: PromptData = {
  category: 'marketing',
  goal: '',
  context: '',
  audience: '',
  requirements: '',
  output: '',
  role: '',
  procedure: '',
  quality: '',
  tone: '',
  model: 'auto',
};

export function getCategory(id: CategoryId): Category {
  return CATEGORIES.find((category) => category.id === id) ?? CATEGORIES[0];
}