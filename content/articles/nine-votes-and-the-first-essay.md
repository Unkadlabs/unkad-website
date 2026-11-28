---
title: "We asked if Qor helps Claude write Somali. Nine votes could not say."
date: "2026-11-28"
description: "Claude Opus 5.5 and Sonnet 5.5 wrote 240 Somali essays, some after reading our community corpus, some after reading the same amount of Somali Wikipedia, some after reading nothing. We opened a public blind vote on Qor. It drew nine votes, and those nine votes mostly picked whichever essay was on top. This is a null result, and here is everything it does tell us."
hook: "8 / 9"
hookLabel: "Votes that picked the essay shown first as the best one."
topics:
  - Evaluation
  - Frontier models
  - Null results
keywords:
  - Claude Opus 5.5
  - Claude Sonnet 5.5
  - Somali NLP
  - in-context learning
  - low-resource languages
  - human evaluation
  - position bias
  - pre-registration
  - null result
---

Last week we asked a simple question. If a frontier model reads a large
sample of real Somali before it writes, does it write better Somali? And if
it does, does it matter whose Somali it read?

We pre-registered the study, ran it, opened a blind public vote on
[Qor](https://qor.unkad.com), and closed the vote on Thursday night. The
answer is that we do not know. Nine people voted. Those nine votes lean
against our prediction, and they also show a habit strong enough to explain
that lean on its own. We are publishing it anyway, because a lab that only
publishes wins is not telling you how often it is wrong.

## The study

Claude Opus 5.5 and Claude Sonnet 5.5 each wrote short Somali essays, about
250 words, on 20 everyday topics: afternoon tea, the rainy season, a market
day, a Somali wedding, drought. Each topic was written three ways.

- **Nothing first.** The model saw only the instruction.
- **Qor first.** The model first read the released Qor corpus: 63,198 words
  of Somali that our contributors wrote by hand, consented to share, and
  validated for each other. This is the consent layer.
- **Wikipedia first.** The model first read the same number of words of
  Somali Wikipedia. This is the web layer, and it is the control. Without it,
  a gain from Qor could just mean "any Somali in context helps".

Two samples per cell made 240 essays. Every one finished normally, with no
refusals. The whole run cost $16.32.

We fixed four predictions before any essay was ranked. The two that matter:
essays written after reading Qor would be judged better than essays written
after reading nothing (P1), and better than essays written after reading
Wikipedia (P2). P2 is the real claim. It says community Somali carries
something web Somali does not.

## The machines could not tell them apart

Before any person read an essay, we measured them automatically. Every
condition was fluent at the word level. Around 96 percent of words in every
condition were known Somali words, around 1 percent looked foreign, and no
essay copied even one 8-word run from what it had read. On these measures
the three conditions are indistinguishable. Whatever difference exists, only
a native reader can find it.

One thing did change, and it was not quality. With any Somali text in
context, Sonnet stopped giving its essays a title: 28 of 40 essays had one
when it read nothing, 0 of 40 when it read Qor or Wikipedia. It took its
format from what it had just read. We stripped titles and formatting from
every essay before anyone voted, so this could not give the game away.

## The vote

We grouped the essays into 40 sets: one model, one topic, three essays, one
per condition. On a public page on Qor, a visitor saw one set, read the
three essays, and picked the best and the worst. Nobody was told which model
or condition wrote what. No login was needed. To stop the first essay from
winning by habit, each visitor saw the three in their own shuffled order,
and we stored that order with the vote.

We emailed about 300 Qor contributors and posted the vote on Facebook. It
ran for six days.

It drew **nine votes from eight people**, on 9 of the 40 sets. All nine said
Somali is their mother tongue. They read carefully: the median time on a set
was over four minutes, and nobody voted in under 30 seconds.

## What the nine votes say

| Prediction | Result |
|---|---|
| P1: Qor beats nothing | 4 of 9. No difference. |
| P2: Qor beats Wikipedia | 1 of 9. **Reversed.** |
| P3: Sonnet gains more than Opus | Too few votes to test. |
| P4: no copying from context | Holds. |

Read at face value, P2 failed, and failed badly. The Wikipedia essay beat
the Qor essay in 8 of 9 sets. No voter picked a Qor essay as the best one.

## Why we do not read it at face value

Because of the shuffle, we can check where on the screen each pick sat. The
essay shown first was picked as the best in **8 of 9 votes**. If position did
not matter, that would happen about once in a thousand tries.

The shuffle itself worked: voters saw five different orders. But with only
nine votes, chance put the Wikipedia essay on top five times and the Qor
essay on top once. So "voters preferred Wikipedia" and "voters preferred
whatever they read first" are the same nine data points. We cannot separate
them.

There is a second reason. P2 was one of four planned tests, and its
p-value, 0.04, would not survive even the simplest correction for four.

One vote points the other way, and we report it for completeness. In the
only set where the Qor essay was shown first, the voter passed it over and
picked it as the worst, the only time the first essay did not win. One vote
cannot settle anything, in either direction.

## What it does tell us

This study cannot say whether the Qor corpus helps or hurts Claude's
Somali. It does tell us two things we did not know a week ago.

**Recruitment is the bottleneck, not design.** About 300 personal emails to
people who already write Somali for Qor, plus a Facebook post, produced nine
votes. The emails were delivered; people did not come. Reading three essays
of 250 words is real work, and an open link does not get that work done.

**Readers favour the first essay, even when they read slowly.** These were
careful votes, minutes per set, from native speakers. They still mostly
chose the top essay. Any future human evaluation of Somali writing has to
plan for this, and the per-voter shuffle is what let us see it at all.

## What we will do differently

- **Pairs, not triples.** Two essays side by side, one choice. Half the
  reading per vote, so more votes, and position is easier to balance.
- **A recruited panel, not an open link.** Ten to twenty native readers who
  each judge every set, rather than hundreds of strangers who each judge
  one.
- **Position in the analysis.** Keep the shuffle, and model position as a
  factor from the start rather than checking it at the end.

## What this is, and what it is not

It is a pre-registered pilot that did not reach enough people to answer its
question. The design, the predictions, and every change we made along the
way were written down before we saw a single vote, including the decision
to open the vote to the public. The essays and contexts were matched in
word count; Wikipedia ends up about 8 percent larger in tokens, which if
anything favours it, and we said so before running. Qor and Wikipedia also
differ in register, everyday against encyclopedic, as well as in source.

It is not evidence that community Somali makes models write worse. Nine
votes, a first-position habit, and an unlucky shuffle do not add up to that
claim, and we will not make it. A null result here says "this much Qor, read
this way, judged by this few people, showed nothing reliable". It does not
say community data never helps.

---

*The pre-registration, the deviations log, the analysis code, and the
aggregate results are in our study repository. Votes are stored without
names; only aggregates are published. The released Qor corpus is on
[Hugging Face](https://huggingface.co/datasets/unkadlabs/qor-af-soomaali)
under CC BY-SA 4.0. Thank you to the nine people who read and voted.
Correspondence to research@unkad.com.*
