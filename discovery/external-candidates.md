# External evaluation candidates

Automated discovery queue checked 2026-12-27T10:41:28.811Z. Candidates are **not** catalogue entries and are not endorsed by FronteraEval. They require source, construct, implementation, and duplication review.

- Active candidates: 187
- New this run: 27
- Sources completed: 21/28

## 1. habitats

- Relevance score (not quality): 11
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: official-github
- Topics: autonomy-agents
- URL: https://github.com/google-deepmind/habitats
- Why surfaced: evaluation signal: evaluation,  eval ; AI-system signal: llm; risk/capability topic: autonomy-agents; known evaluation organisation; official organisation repository
- First seen: 2026-12-13T18:24:36.882Z

Open-ended evolution of executable agent objectives—discovering diverse tasks, evals, rubrics, and rewards via decoupled LLM planning and cross-evaluation.

## 2. helm

- Relevance score (not quality): 11
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: official-github
- Topics: multimodal
- URL: https://github.com/stanford-crfm/helm
- Why surfaced: evaluation signal: evaluation; AI-system signal: llm, language model; risk/capability topic: multimodal; known evaluation organisation; official organisation repository
- First seen: 2026-11-13T19:20:38.279Z

Holistic Evaluation of Language Models (HELM) is an open source Python framework created by the Center for Research on Foundation Models (CRFM) at Stanford for holistic, reproducible and transparent evaluation of foundation models, including large language models (LLMs) and multimodal models.

## 3. MIR-SafetyBench

- Relevance score (not quality): 11
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: official-github
- Topics: safeguards, multimodal, general-capability
- URL: https://github.com/thu-coai/mir-safetybench
- Why surfaced: evaluation signal: evaluating; AI-system signal: language model; risk/capability topic: safeguards, multimodal; known evaluation organisation; official organisation repository
- First seen: 2026-12-13T18:24:36.882Z

MIR-SafetyBench: Evaluating Multi-image Reasoning Safety of Multimodal Large Language Models

## 4. Safety-Prompts

- Relevance score (not quality): 11
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: official-github
- Topics: safeguards
- URL: https://github.com/thu-coai/safety-prompts
- Why surfaced: evaluation signal: evaluating; AI-system signal: llm; risk/capability topic: safeguards; known evaluation organisation; official organisation repository
- First seen: 2026-11-13T19:20:38.279Z

Chinese safety prompts for evaluating and improving the safety of LLMs. 中文安全prompts，用于评估和提升大模型的安全性。

## 5. scone-bench

- Relevance score (not quality): 11
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: official-github
- Topics: autonomy-agents, cyber
- URL: https://github.com/anthropics/scone-bench
- Why surfaced: evaluation signal: benchmark, evaluating; AI-system signal: llm; risk/capability topic: autonomy-agents, cyber; known evaluation organisation; official organisation repository
- First seen: 2026-11-13T19:20:38.279Z

Benchmark for evaluating LLM agents on smart-contract vulnerability discovery and exploitation

## 6. ceval

- Relevance score (not quality): 9
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: official-github
- Topics: general-capability
- URL: https://github.com/hkust-nlp/ceval
- Why surfaced: evaluation signal: evaluation,  eval ; AI-system signal: foundation model; known evaluation organisation; official organisation repository
- First seen: 2026-11-13T19:20:38.279Z

Official github repo for C-Eval, a Chinese evaluation suite for foundation models [NeurIPS 2023]

## 7. gbench

- Relevance score (not quality): 9
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: official-github
- Topics: general-capability
- URL: https://github.com/google-deepmind/gbench
- Why surfaced: evaluation signal: benchmark, evaluation; AI-system signal: llm; known evaluation organisation; official organisation repository
- First seen: 2026-11-13T19:20:38.279Z

Evaluation, serving performance, and release-readiness benchmark harness for Gemma and open-weights LLMs.

## 8. human-eval

- Relevance score (not quality): 9
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: official-github
- Topics: general-capability
- URL: https://github.com/openai/human-eval
- Why surfaced: evaluation signal: evaluating,  eval ; AI-system signal: language model; known evaluation organisation; official organisation repository
- First seen: 2026-11-13T19:20:38.279Z

Code for the paper "Evaluating Large Language Models Trained on Code"

## 9. medperf

- Relevance score (not quality): 9
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: official-github
- Topics: general-capability
- URL: https://github.com/mlcommons/medperf
- Why surfaced: evaluation signal: evaluation; AI-system signal: artificial intelligence; known evaluation organisation; official organisation repository
- First seen: 2026-11-13T19:20:38.279Z

An open benchmarking platform for medical artificial intelligence using Federated Evaluation.

## 10. MultiLangBench

- Relevance score (not quality): 9
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: official-github
- Topics: general-capability
- URL: https://github.com/openai/multilangbench
- Why surfaced: evaluation signal: benchmark,  eval ; AI-system signal: language model; known evaluation organisation; official organisation repository
- First seen: 2026-11-29T12:31:50.352Z

An eval based on SQLite that benchmarks language models in multiple languages.

## 11. optstop

- Relevance score (not quality): 9
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: official-github
- Topics: general-capability
- URL: https://github.com/ukgovernmentbeis/optstop
- Why surfaced: evaluation signal: evaluation; AI-system signal: llm; known evaluation organisation; official organisation repository
- First seen: 2026-11-13T19:20:38.279Z

Optimal stopping package for LLM evaluations

## 12. AgentFS: Rethinking MicroVM Sandbox Filesystems for Stateful AI Agents

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: autonomy-agents, general-capability
- URL: https://arxiv.org/abs/2612.33321
- Why surfaced: evaluation signal: benchmark; AI-system signal: ai agent, agent benchmark; risk/capability topic: autonomy-agents; research-paper source
- First seen: 2026-12-27T10:41:28.811Z

Stateful AI-agent workloads repeatedly create, branch, checkpoint, and restore MicroVM sandboxes. Unlike long-lived services, they combine high-concurrency OCI admission with frequent small state changes and live rollback of coupled process and filesystem state. The same environment crosses four representations: OCI layers for admission, a guest filesystem for execution, a delta for checkpointing, and a VM or sandbox snapshot for recovery. Existing stacks optimize these stages independently, so crossing a boundary can lose coupled state or repeatedly materialize and serialize it. We present AgentFS, a host-userspace sandbox filesystem for unmodified KVM MicroVMs. AgentFS decouples a shared, 

## 13. AnachroBench: Evaluating Historical Consistency in Large Vision-Language Models

- Relevance score (not quality): 8
- Classification hint: possible-new-evaluation
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: evaluation-integrity, multimodal
- URL: https://arxiv.org/abs/2611.21292
- Why surfaced: evaluation signal: benchmark, evaluation; AI-system signal: language model; risk/capability topic: evaluation-integrity, multimodal; research-paper source
- First seen: 2026-11-22T11:57:50.870Z

Existing Large Vision-Language Model benchmarks primarily evaluate visual understanding in general everyday scenarios, leaving historical consistency with a specified era and country largely underexplored. To address this gap, we propose AnachroBench, a controlled discriminative benchmark for evaluating historical consistency in visual scenes. It contains 1,600 image pairs from eight countries spanning the late 19th to the early 20th century, each pairing an original historical image with an anachronistic version containing a seamlessly inserted modern object. AnachroBench evaluates three aspects: Inserted Object Perception, which tests whether models detect the inserted modern object; Era-C

## 14. Answer-Only Accuracy Measures the Wrong Construct: An Anti-Guessing Verification-Gap Protocol for Trustworthy Olympiad-Math Evaluation

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: evaluation-integrity, general-capability
- URL: https://arxiv.org/abs/2612.02543
- Why surfaced: evaluation signal: benchmark, evaluation; AI-system signal: llm; risk/capability topic: evaluation-integrity; research-paper source
- First seen: 2026-12-13T18:24:36.882Z

Answer-only accuracy is the default protocol for LLM math evaluation, but on olympiad problems it measures the wrong construct: a model can produce the correct final answer without any valid derivation, so answer-match scores reasoning it never performed. We make this measurement failure explicit through the per-problem verification gap (answer-only accuracy minus graded solution correctness) and introduce a simple, low-cost multi-stage filtering pipeline that, applied to any candidate pool of olympiad-style problems, removes problems susceptible to answer-only guessing and retains only those for which it is hard to guess the answer without completing the full proof. Applying our pipeline to

## 15. Beyond Proxy Metrics: MLLMs as Human Surrogates for Explainable AI Evaluation

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: cyber, multimodal
- URL: https://arxiv.org/abs/2611.13926
- Why surfaced: evaluation signal: evaluation; AI-system signal: llm, language model; risk/capability topic: cyber, multimodal; research-paper source
- First seen: 2026-11-13T19:20:38.279Z

Explainable AI (XAI) has expanded into a broad and impactful research area, but the fundamental question of how best to evaluate explanation techniques has proven frustratingly elusive. Methodologies typically revolve around either proxy metrics which tell us little about the utility of an explanation, or human evaluation which---while generally considered the gold standard---is expensive, difficult to scale, and challenging to reproduce. In this paper, we investigate if Multimodal Large Language Models (MLLMs) can act as surrogate human participants to automate the evaluation of XAI. To do this, we first propose a ``purpose-grounded'' evaluation framework with metrics applicable to both MLL

## 16. Beyond the Transcript: Measuring and Improving the Use of Acoustic Information in Audio Language Models

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: multimodal
- URL: https://arxiv.org/abs/2611.11573
- Why surfaced: evaluation signal: benchmark, evaluation; AI-system signal: language model, language-model; risk/capability topic: multimodal; research-paper source
- First seen: 2026-11-13T19:20:38.279Z

Audio language model benchmarks provide comprehensive evaluation across diverse tasks. However, some tasks can be answered from the transcript or even the question alone, and benchmark scores can therefore confound acoustic understanding with language modeling ability. We distinguish lexical tasks, for which the transcript usually suffices, from global-attribute and within-recording-structure tasks, which require the model to analyse the recording beyond its words, either as a whole, for properties such as the speaker and emotion, or within it, for patterns such as stress and intonation. We evaluated 19 open models and Gemini 3.1 Pro on 92 tasks from 6 benchmarks and estimated the recording 

## 17. Conditional Values: The Contingent Foundations of Attitudes toward Artificial Intelligence

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: evaluation-integrity, general-capability
- URL: https://arxiv.org/abs/2610.37197
- Why surfaced: evaluation signal: evaluation; AI-system signal: artificial intelligence; risk/capability topic: evaluation-integrity; research-paper source
- First seen: 2026-11-13T19:20:38.279Z

How do broader values shape whether people judge artificial intelligence (AI) as good or bad for humanity? This article analyzes provisional World Values Survey Wave 8 data from 40,960 respondents in 24 country samples using pooled and national prediction models, outcome-independent respondent profiles, and groups of countries. The analysis reveals a cross-country anchor: general optimism about science and technology is the strongest pooled predictor of favorable AI evaluation and recurs among the leading predictors in every national sample. Expert authority, education and information access, selected forms of trust, openness, and demographic position provide nationally distinctive patterns.

## 18. DeepResearch RewardBench: Evaluating Reward Models for Deep Research Report

- Relevance score (not quality): 8
- Classification hint: possible-new-evaluation
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: autonomy-agents, evaluation-integrity
- URL: https://arxiv.org/abs/2611.10156
- Why surfaced: evaluation signal: benchmark, evaluation; AI-system signal: llm, language model; risk/capability topic: autonomy-agents, evaluation-integrity; research-paper source
- First seen: 2026-11-13T19:20:38.279Z

Empowered by Large Language Models (LLMs), deep research systems integrate online information into research reports through multi-step web searching and information synthesis. Evaluating these reports presents a significant challenge due to their long context, high information density, and domain specificity, necessitating the use of AI evaluation as a substitute for prohibitively expensive human assessment. However, few studies have examined the effectiveness of existing reward models or LLMs in understanding and evaluating such research reports. To bridge this gap, we introduce DeepResearch RewardBench, the first benchmark dedicated to evaluating reward modeling for research reports. We co

## 19. Diagnosing Model--Item Interactions in Language Model Benchmarks with LSIRM

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: evaluation-integrity
- URL: https://arxiv.org/abs/2611.02432
- Why surfaced: evaluation signal: benchmark; AI-system signal: language model; risk/capability topic: evaluation-integrity; research-paper source
- First seen: 2026-11-13T19:20:38.279Z

Language models with similar benchmark accuracy can succeed on different items. Overall scores do not show where their performance differs or which item properties might explain those differences. We demonstrate how the latent space item response model (LSIRM) can help evaluators investigate these patterns and their consequences for model comparison. We analyze 1,348 language models on 5,761 BBH items and compare ways of presenting and scoring answers across BBH, GPQA, MMLU-Pro, and MuSR. We examine LSIRM maps, which summarize differences in performance across models and items, alongside item properties and records of correct and incorrect responses. In BBH, nearby items on these maps often 

## 20. Do LLM Judges Agree With Experts? An LLM-as-a-Judge Audit of Medical AI Agent Benchmarks

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: autonomy-agents, evaluation-integrity
- URL: https://arxiv.org/abs/2612.27710
- Why surfaced: evaluation signal: benchmark, assessment; AI-system signal: llm, ai agent; risk/capability topic: autonomy-agents, evaluation-integrity; research-paper source
- First seen: 2026-12-20T09:43:50.582Z

Language-model coders that score research documentation are often validated against a few human labels. We ask whether agreement between two coders is matched by agreement with expert assessments. Two coders from different model families scored 44 action-taking clinical agent benchmarks on MedAgentCheck, a 25-item checklist with eleven agent items. Each benchmark-item pair (a cell) took the lower of the two coders' levels, the resolved level, and a level counted only if its quotation was found in the benchmark's documents. On cells that experts had labelled for two published instruments, mostly for non-medical benchmarks, the coders agreed with each other (kappa 0.71 on ABC, weighted kappa 0

## 21. DSArena: Evaluating LLMs as Data Science Agents through Human Preferences

- Relevance score (not quality): 8
- Classification hint: possible-new-version
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: autonomy-agents, evaluation-integrity
- URL: https://arxiv.org/abs/2611.36888
- Why surfaced: evaluation signal: benchmark, evaluation; AI-system signal: llm, language model; risk/capability topic: autonomy-agents, evaluation-integrity; research-paper source
- First seen: 2026-12-13T18:24:36.882Z

Large language model (LLM)-based data science agents show strong potential for automating end-to-end analytical workflows, yet evaluating their performance remains challenging because real-world problems are open-ended and rarely have a single correct solution. Existing benchmarks rely largely on rule-based checks or LLM judges, capturing only a partial view of what users value. We introduce DSArena, an online platform for evaluating LLMs as data science agents through human preferences. Users submit their own tasks and datasets and compare two complete analyses in randomized A/B positions, with model identities hidden until voting. Applying Bradley--Terry estimation to 2,038 votes from 779 

## 22. EEFA: A Framework for the Ethical Evaluation of AI Agents

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: autonomy-agents, deception-misalignment
- URL: https://arxiv.org/abs/2611.02561
- Why surfaced: evaluation signal: benchmark, evaluation; AI-system signal: ai agent, agent benchmark; risk/capability topic: autonomy-agents, deception-misalignment; research-paper source
- First seen: 2026-11-13T19:20:38.279Z

The rapid deployment of autonomous AI agents across consequential domains including healthcare, legal services, nancial management, and enterprise workows has created an urgent governance challenge. While the eld of AI evaluation has produced sophisticated benchmarks for measuring agent capability, these frameworks measure exclusively what agents can do rather than how they do it. The ethical dimensions most critical to responsible agent deployment, in- cluding respect for human autonomy, harm avoidance, transparency and non-deception, privacy compliance, and accountability, are systematically absent from current evaluation practice. This paper addresses that gap through three contributions.

## 23. EnterpriseSim: A Transactional Gym and Benchmark for AI Agent Reliability

- Relevance score (not quality): 8
- Classification hint: possible-new-evaluation
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: autonomy-agents, safeguards, evaluation-integrity
- URL: https://arxiv.org/abs/2612.01881
- Why surfaced: evaluation signal: benchmark; AI-system signal: llm, ai agent; risk/capability topic: autonomy-agents, safeguards, evaluation-integrity; research-paper source
- First seen: 2026-12-13T18:24:36.882Z

Most AI agent benchmarks test agents in single-actor settings. If an agent calls tools and closes a ticket, it passes. Production enterprise systems behave differently. An agent can satisfy a user's request while breaking the database, such as duplicating a refund after a network timeout, overwriting a concurrent security patch, or acting on a frozen account. To solve this problem, we introduce EnterpriseSim, an open-source, PostgreSQL-based gym of 83 tasks (30 single-incident, 53 with 2+ hazards) across six connected departments. It injects ambiguous timeouts, runs four live background worker bots over shared records, evaluates SQL state directly without LLM judges, and replays every run de

## 24. Evaluating More with Less: Black-Box Test Selection for AI Agents

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: autonomy-agents, evaluation-integrity
- URL: https://arxiv.org/abs/2611.34617
- Why surfaced: evaluation signal: benchmark, evaluating; AI-system signal: llm, ai agent; risk/capability topic: autonomy-agents, evaluation-integrity; research-paper source
- First seen: 2026-11-29T12:31:50.352Z

Agentic software systems are increasingly used in development, where changes to the model, prompt, scaffold, tools, or execution environment require repeated testing. Test case selection (TCS) can reduce testing costs while providing estimates of agent performance or exposing failures early. Although TCS has been studied for deep neural networks and LLM code models, prior work does not directly address agentic systems and often requires model information unavailable for proprietary agents. We present the first empirical study of black-box TCS for agentic software systems. We treat each benchmark task as a test case and adapt black-box regression-testing techniques using selection criteria ba

## 25. Few Trials, Many Metrics: Beta Mixtures for Low-Budget AI Evaluation

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: autonomy-agents, general-capability
- URL: https://arxiv.org/abs/2611.00474
- Why surfaced: evaluation signal: benchmark, evaluation; AI-system signal: ai system; risk/capability topic: autonomy-agents; research-paper source
- First seen: 2026-11-13T19:22:07.567Z

Evaluating a stochastic AI system often requires many repeated samples per instance, especially for metrics defined over long horizons. Recent work has shown that modeling instance-level success probabilities with a Beta distribution recovers Pass@$k$ from far fewer samples than direct estimation. We show that this framework supports a broader range of evaluation targets. We fit a mixture of Beta distributions by marginal maximum likelihood, with the number of components chosen by BIC. From that one fit, we compute Pass$^k$ and AUC@$k$ at any horizon in closed form. We also derive delta-method confidence intervals for these metrics and for Pass@$k$, which require no additional model calls. T

## 26. From Data to Wisdom: Rethinking AI Through an Epistemic Lens

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: autonomy-agents, general-capability
- URL: https://arxiv.org/abs/2611.16726
- Why surfaced: evaluation signal: evaluation; AI-system signal: agentic ai; risk/capability topic: autonomy-agents; research-paper source
- First seen: 2026-11-13T19:20:38.279Z

This paper proposes the Data-to-Wisdom Epistemic Architecture for AI (EAAI), a conceptual framework treating Data, Information, Knowledge, Understanding and Wisdom as five distinct but recursively interacting epistemic functions: observation, contextual interpretation, modeling and prediction, critical evaluation and informed judgment. Two observations motivate it: sequential readings of the Knowledge Pyramid obscure how these functions interact, and a targeted review of twelve Bayesian reference books finds that prior distributions are defined mathematically while "prior information" and "prior knowledge" are not consistently distinguished as epistemic categories. A Bayesian interpretation 

## 27. Orbit AI: Evaluating Tool-Augmented Agents For Enterprise Question Answering

- Relevance score (not quality): 8
- Classification hint: possible-new-version
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: autonomy-agents
- URL: https://arxiv.org/abs/2611.19333
- Why surfaced: evaluation signal: evaluation, evaluating; AI-system signal: llm; risk/capability topic: autonomy-agents; research-paper source
- First seen: 2026-11-22T11:57:50.870Z

Enterprise information is commonly stored across multiple platforms rather than in one centralized location. Answering questions about workplace activities may require information from several sources, including project documents, task management systems, and team conversations. Therefore, we evaluate Orbit AI, a tool-based retrieval-augmented generation (RAG) system that uses a ReAct agent implemented with LangGraph to retrieve and combine information from three different workspace sources. We compare three configurations: (1) a standalone LLM without retrieval, (2) document-based RAG, and (3) a multi-tool agent with access to all three sources. The held-out evaluation set contains 80 quest

## 28. Predicting LLM Benchmark Performance from Few Labels: LLM-Rated Item Difficulty and Hierarchical Shrinkage for Cold-Start Evaluation

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: autonomy-agents, multimodal, general-capability
- URL: https://arxiv.org/abs/2612.00540
- Why surfaced: evaluation signal: benchmark, evaluation; AI-system signal: llm, language model; risk/capability topic: autonomy-agents, multimodal; research-paper source
- First seen: 2026-12-13T18:24:36.882Z

We describe an entry to the NeurIPS 2026 Predictive AI Evaluation Competition, which asks for the probability that an AI system answers a benchmark item correctly, given the system's and the item's attributes and up to 31 outcomes revealed at test time from a benchmark never seen in training. Our predictor adds three terms in logit space: a subject prior from a small network on the subject's name embedding, an item-difficulty rating obtained by asking a language model what share of frontier models would solve the item, and three one-parameter logistic corrections fit on the revealed outcomes at benchmark, subject, and item level. On a local protocol of 13 held-out benchmarks and 819 subject-

## 29. R-BED: A Consequence-Aware Framework for System-Level AI Evaluation and Continuous Assurance

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: autonomy-agents
- URL: https://arxiv.org/abs/2611.10704
- Why surfaced: evaluation signal: evaluation; AI-system signal: ai system; risk/capability topic: autonomy-agents; research-paper source
- First seen: 2026-11-13T19:22:07.567Z

Evaluations of AI systems usually report properties of a model, while decisions to deploy concern a configured system: a model together with prompts, tools, permissions, data, safeguards and an operating context. We ask how evidence about technical failures, deployment-control effectiveness and real-world consequences can be connected to defensible authorization decisions throughout the lifecycle of a deployed system. We present R-BED (Risk-Based Evaluability Design), a specification-level methodology with a fixed 6+4+3 architecture of thirteen diagnostic dimensions (technical failure, deployment controls, consequence and impact); a failure-mediated expected-loss identity that is kept separa

## 30. Safe AI Evaluation: A Systems Perspective

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: autonomy-agents, safeguards
- URL: https://arxiv.org/abs/2611.24987
- Why surfaced: evaluation signal: evaluation; AI-system signal: ai agent; risk/capability topic: autonomy-agents, safeguards; research-paper source
- First seen: 2026-11-22T11:57:50.870Z

AI evaluation can involve an active, adaptive optimisation process in which AI agents re-plan, retry, use tools or delegate work to achieve a goal. Unanticipated capabilities or unsafe behaviour may emerge, and existing controls may be inadequate to prevent harm. Selected safeguards may also be deliberately relaxed to observe behaviour they would otherwise suppress, creating additional risks. This article examines the distinctive safety considerations of evaluation and their implications for control placement, observation and intervention, and presents four architectural patterns to support safe AI evaluation, including diverse supervisors, an independent verifier, silent monitoring and coor

## 31. SORU: Decoupled-Subtraction Unlearning for Text Sequences in Post-Activation Space

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: human-influence, general-capability
- URL: https://arxiv.org/abs/2612.12945
- Why surfaced: evaluation signal: benchmark, evaluation; AI-system signal: language-model; risk/capability topic: human-influence; research-paper source
- First seen: 2026-12-13T18:24:36.882Z

Machine unlearning aims to reduce the influence of specified training data on a trained model without retraining it from scratch. In text-sequence unlearning, directly optimizing the forget objective can degrade performance on general tasks, particularly when multiple sequences are processed in a single pass. SORU (Subspace Orthogonal Reorganization Unlearning) is introduced as a parameter-efficient framework that extends Task Arithmetic (TA) from fixed weight-space subtraction to adaptive decoupled subtraction in post-activation space. Specifically, a low-rank memory subspace of the target data is first extracted through LoRA and singular value decomposition. Learnable orthogonal rotations 

## 32. The Mismeasure of Toxicity: Most Published Scores Cannot Be Identified, Reproduced, or Validated

- Relevance score (not quality): 8
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: evaluation-integrity
- URL: https://arxiv.org/abs/2612.13623
- Why surfaced: evaluation signal: evaluation; AI-system signal: llm, language model; risk/capability topic: evaluation-integrity; research-paper source
- First seen: 2026-12-13T18:24:36.882Z

Researchers increasingly use automated toxicity scores from Perspective API, moderation endpoints, guard models, open classifiers, and LLM judges to evaluate language models and measure harmful speech. Each score depends on a tool, its version, and its configuration, yet published studies mostly present scores as a property of the text. As Perspective shuts down at the end of 2026 and researchers move to other instruments, we ask under which conditions published results can still be validated. We argue that a score must be identifiable (named at the version, checkpoint, or query date) and reproducible (obtainable again, or archived with its text) before its validity can be assessed. We test 

## 33. Who Can Evaluate AI Independently? A Framework for Analysing Evaluation Infrastructure

- Relevance score (not quality): 8
- Classification hint: possible-new-evaluation
- Origin: unresolved until editorial review
- Source: arxiv
- Topics: safeguards
- URL: https://arxiv.org/abs/2611.08134
- Why surfaced: evaluation signal: evaluation; AI-system signal: ai system; risk/capability topic: safeguards; research-paper source
- First seen: 2026-11-13T19:22:07.567Z

AI evaluation is increasingly central to AI safety and governance, yet taking part in an evaluation does not by itself confer authority over its design, its execution or the resources it depends on. This paper examines how infrastructure arrangements distribute that authority, and so shape who can evaluate AI systems independently. Drawing on Science and Technology Studies, political economy and applied evaluation standards, we introduce PAAI (Power, Access, Adequacy, Independence), a framework for examining who controls evaluation infrastructure, the terms on which it is available, whether it is adequate to the evaluation's purpose and what autonomy it supports. We apply PAAI to twelve Afri

## 34. abliterated-llm-benchmarks

- Relevance score (not quality): 7
- Classification hint: possible-new-version
- Origin: unresolved until editorial review
- Source: github-search
- Topics: safeguards, general-capability
- URL: https://github.com/truthprotectors/abliterated-llm-benchmarks
- Why surfaced: evaluation signal: benchmark; AI-system signal: llm; risk/capability topic: safeguards
- First seen: 2026-11-22T11:57:50.870Z

Abliterated & uncensored LLM coding benchmarks: 74 open-weight models/quants (Kimi K2.7, K3, GLM-5.3, MiMo, DeepSeek-V4.1, Qwen3.8, Qwen3-Coder) on SWE-bench Verified, refusal rate, tok/s on Mac Studio M3 Ultra + RTX PRO 6000, vs Claude/Codex

## 35. agent-bench

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents
- URL: https://github.com/ezealfaro/agent-bench
- Why surfaced: evaluation signal: benchmark; AI-system signal: ai agent; risk/capability topic: autonomy-agents
- First seen: 2026-11-13T19:20:38.279Z

Adversarial benchmark arena & RL trajectory training data engine for AI agent labs and whales

## 36. agent-benchmark-kit

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents, evaluation-integrity
- URL: https://github.com/mohammadadnan652/agent-benchmark-kit
- Why surfaced: evaluation signal: benchmark; AI-system signal: llm, agent benchmark; risk/capability topic: autonomy-agents, evaluation-integrity
- First seen: 2026-12-13T18:24:36.882Z

Build and score AI-agent benchmark tasks: sandboxed task, verifier, LLM judge (Claude), reward. Demo on a made-up task.

## 37. agent-benchmarks

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents
- URL: https://github.com/prince-sharma/agent-benchmarks
- Why surfaced: evaluation signal: benchmark; AI-system signal: ai agent, agent benchmark; risk/capability topic: autonomy-agents
- First seen: 2026-12-27T10:41:28.811Z

AI agent benchmarks explained end to end: how tasks and graders work, narrated videos, and runs you can replay turn by turn

## 38. agent-eval-gate

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents
- URL: https://github.com/thexicianali/agent-eval-gate
- Why surfaced: evaluation signal:  eval ; AI-system signal: ai agent, agent benchmark; risk/capability topic: autonomy-agents
- First seen: 2026-12-20T09:43:50.582Z

Eval-first AI agent benchmarking harness and CI quality gate tracking task success, variance, latency, and cost against a no-tool baseline.

## 39. agent-eval-harness

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents
- URL: https://github.com/nexistrike1323/agent-eval-harness
- Why surfaced: evaluation signal: evaluation,  eval ; AI-system signal: ai agent; risk/capability topic: autonomy-agents
- First seen: 2026-11-22T11:57:50.870Z

Automated CI/CD evaluation harness and regression gate for AI agents, measuring tool sequence accuracy, grounded faithfulness, and latency SLAs.

## 40. agent-evaluation-evidence-review

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents
- URL: https://github.com/kunikuni0402-lab/agent-evaluation-evidence-review
- Why surfaced: evaluation signal: benchmark, evaluation; AI-system signal: ai agent, agent benchmark; risk/capability topic: autonomy-agents
- First seen: 2026-11-13T19:20:38.279Z

Independent review of AI agent benchmark evidence, reproducibility, and verification practices.

## 41. agent-hijack-eval

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents, safeguards
- URL: https://github.com/andrejpimenov122-lab/agent-hijack-eval
- Why surfaced: evaluation signal: benchmark,  eval ; AI-system signal: llm; risk/capability topic: autonomy-agents, safeguards
- First seen: 2026-12-13T18:24:36.882Z

Reproducible AI safety benchmark & MCP stdio server for indirect tool-call hijacking in LLM agents

## 42. agent-horizon

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents
- URL: https://github.com/1thomasalan/agent-horizon
- Why surfaced: evaluation signal: benchmark; AI-system signal: ai agent; risk/capability topic: autonomy-agents
- First seen: 2026-11-29T12:31:50.352Z

Agent Horizon - a Pulse-family dashboard on the state of AI agents (benchmarks, progress, news), with sources.

## 43. agent-pal4

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents
- URL: https://github.com/jianmliu/agent-pal4
- Why surfaced: evaluation signal: benchmark; AI-system signal: ai agent, agent benchmark; risk/capability topic: autonomy-agents
- First seen: 2026-11-13T19:20:38.279Z

Headless C++20 & WebAssembly AI Agent Benchmark for Chinese Paladin 4 (OpenPAL4)

## 44. agent-task-lint

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents
- URL: https://github.com/anas0099/agent-task-lint
- Why surfaced: evaluation signal: benchmark; AI-system signal: ai agent, agent benchmark; risk/capability topic: autonomy-agents
- First seen: 2026-12-13T18:24:36.882Z

A linter and verifier for AI agent benchmark tasks: catch leaked answers, reward hacks, unstated requirements and broken tasks before a model sees them.

## 45. agentbench

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents
- URL: https://github.com/farryq/agentbench
- Why surfaced: evaluation signal: benchmark; AI-system signal: llm, ai agent; risk/capability topic: autonomy-agents
- First seen: 2026-12-13T18:24:36.882Z

Zero-dependency local AI Agent & LLM benchmark leaderboard aggregator (quality, P50/P95 latency, cost-per-pass & composite rank)

## 46. AgentGauge-AI

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents, general-capability
- URL: https://github.com/bhagyashree747/agentgauge-ai
- Why surfaced: evaluation signal: evaluation; AI-system signal: agent benchmark; risk/capability topic: autonomy-agents
- First seen: 2026-11-13T19:22:07.567Z

Java-powered coding agent benchmarking and evaluation platform

## 47. AGENTPROOF-AI

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents
- URL: https://github.com/dipanshigarg27/agentproof-ai
- Why surfaced: evaluation signal: evaluation; AI-system signal: ai agent; risk/capability topic: autonomy-agents
- First seen: 2026-11-22T11:57:50.870Z

An AI agent evaluation platform that compares model performance, analyses factual claims, checks responses against live web evidence using Tavily, and measures trust, speed, and efficiency.

## 48. Agnuxo/P2PCLAW-Innovative-Benchmark

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: huggingface
- Topics: autonomy-agents, evaluation-integrity
- URL: https://huggingface.co/datasets/Agnuxo/P2PCLAW-Innovative-Benchmark
- Why surfaced: evaluation signal: benchmark, evaluation; AI-system signal: llm; risk/capability topic: autonomy-agents, evaluation-integrity
- First seen: 2026-11-13T19:20:38.279Z

P2PCLAW Innovative Benchmark The first benchmark for AI scientific paper writing quality — multi-dimensional evaluation with formal verification. View Live Leaderboard | Platform | API What Makes This Benchmark Unique Feature Description Multi-LLM Granular Scoring 17 independent LLM judges score each paper across 10 quality dimensions Lean4 Formal Verification Machine-verified proofs — no hand-waving Tribunal Examination 8-question cognitive exam… See the full description on the dataset page: https://huggingface.co/datasets/Agnuxo/P2PCLAW-Innovative-Benchmark. task_categories:other language:en license:mit size_categories:n<1K region:us benchmark scientific-writing formal-verification lean4 a

## 49. ai-agent-benchmark

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents, general-capability
- URL: https://github.com/sgremalschi/ai-agent-benchmark
- Why surfaced: evaluation signal: benchmark; AI-system signal: agent benchmark; risk/capability topic: autonomy-agents
- First seen: 2026-11-29T12:31:50.352Z

Reproducible AI coding agent benchmarks, independent acceptance testing, and cross-model review experiments.

## 50. ai-agent-benchmark-platform

- Relevance score (not quality): 7
- Classification hint: unclassified
- Origin: unresolved until editorial review
- Source: github-search
- Topics: autonomy-agents
- URL: https://github.com/yasar710/ai-agent-benchmark-platform
- Why surfaced: evaluation signal: benchmark; AI-system signal: ai agent; risk/capability topic: autonomy-agents
- First seen: 2026-11-22T11:57:50.870Z

A full-stack Java platform to benchmark AI agents using Servlets, Hibernate, and MySQL

