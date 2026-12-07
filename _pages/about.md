---
layout: about
title: About
nav: false
permalink: /
subtitle: AI Safety Researcher · LLM training integrity, backdoors & safety evaluation

profile:
  align: left
  image: new_prof_pic.png
  image_circular: false # ensures the image is a square without shadow
  more_info: >
    <p>CEA LIST</p>
    <p>Université Paris-Saclay</p>
    <p>Palaiseau, France</p>

social: true # show social icons at the bottom of the page

announcements:
  enabled: false
---

<style>
  .profile {
    width: 200px;
    margin-right: 40px !important;
  }
  .more-info p {
    font-size: 0.85rem;
    margin-bottom: 0.2rem;
    line-height: 1.2;
    color: var(--global-text-color);
    opacity: 0.8;
  }
  ul {
    padding-left: 0 !important;
    margin-left: 0 !important;
    list-style-position: inside; /* Puts the bullets in line with the text */
  }
  li {
    margin-bottom: 0.5rem; /* Adds nice vertical space between items */
  }
  .news table th, .news table td {
    padding-left: 0 !important; /* Forces the news table to perfectly align left with the lists above */
  }
</style>

I am a **Ph.D. researcher in AI Safety** at [CEA LIST](https://list.cea.fr/en/) and Université Paris-Saclay (expected 2027).

I study how **hidden behaviors get into LLMs during fine-tuning**, how to detect them, and whether further training removes them. In practice, I build poisoned post-training pipelines, safety evaluations (jailbreak, targeted refusal, toxicity) and training-time monitors on open LLMs (Llama, Qwen, Mistral, Falcon, up to 8B, on H100/H200 clusters), and I back them with theory.

My thesis asks a simple question: **how can you trust a model you did not train yourself?** Some highlights:

- **Why backdoors are easy to plant.** I proved in closed form that feature learning makes networks _more_ poisonable: the trigger strength an attacker needs scales as $$\pi^{-1/4}$$ instead of $$\pi^{-1/2}$$ in the poisoning rate $$\pi$$.
- **PoTS, per-step verification of training.** A verifier that catches an unsafe update at the very step it is injected, by replaying only the LM head. Each check is 3× faster than a training step, and audits are up to 70% cheaper.
- **Sparse audits for community-driven LLM training.** With 10% malicious trainers, auditing only 30% of steps restores clean-baseline attack success with no accuracy loss.

Alongside research, I am **Technical Lead for LLM products at Blockward**, where I lead a team of 5 engineers taking products from prototype to production: **BEE** (attributes and cuts the LLM token spend of teams and AI agents), **Orient** (agent-based brainstorming board) and **LegoLingo** (language learning).

### Research Interests
- **Backdoors and data poisoning** in LLM post-training (SFT, instruction tuning, LoRA)
- **Verifiable and auditable training** for decentralized and community-driven LLMs
- **Safety evaluation and red-teaming**: jailbreak, targeted refusal, toxicity
- **RLHF/DPO and reward-model robustness** to poisoned feedback, scalable oversight, agent safety

### News
<div class="news">
  {% include news.liquid limit=true %}
</div>
