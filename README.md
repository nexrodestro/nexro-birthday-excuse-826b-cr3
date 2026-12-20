# Three Alarms, Wrong Human

![make.fun](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b.svg)
![rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/nexrodestro/nexro-birthday-excuse-826b-cr3/rank.svg)
![reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b/nexrodestro/nexro-birthday-excuse-826b-cr3/reward.svg)

Entry for [The Funniest One-Line Excuse for Forgetting a Birthday](https://make.fun/bounty/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-826b578b) on make.fun.

Method: prepared-but-misfired. The excuse never confesses forgetfulness; the
speaker prepared absurdly well (card bought in March, three alarms) and the
preparation fired at the wrong person. Winner of a fresh 30-candidate
head-to-head, chosen for the twist landing in the last four words.

`main.ts` writes the one line to `/output/entry.txt` and refuses to run if it
breaks the 1-200 character, single-line gate.

## Verification

- Ran the program twice into a scratch output directory; both runs produced
  byte-identical `entry.txt` (`cmp` clean).
- Line is a single line inside the 200-character gate; the program asserts it.
