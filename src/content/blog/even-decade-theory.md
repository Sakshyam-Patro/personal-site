---
title: 'I tested my "Even-Decade Theory" of greatness. It died twice.'
description: 'A pre-registered test of whether the GOATs of every field are born in even decades, across 165,000 records of famous people. The answer surprised me twice before it settled.'
pubDate: 2026-07-11T12:00:00
tags: ['statistics', 'data', 'research']
---

For years I noticed a pattern. Jordan, born 1963. LeBron, 1984. Bolt, 1986. Messi,
1987. Pele, 1940. Napoleon, 1769. Newton, 1643. All born in even decades: the 40s,
the 60s, the 80s. My theory was that all-time greats cluster there, and that the
effect gets stronger as you go from top-100 to top-10 to top-1.

So I built a real test. Pre-registered hypotheses before touching data. 67,198
famous people from MIT's Pantheon dataset, ranked by their Historical Popularity
Index. Two replication datasets (Pantheon's 2025 update and Wikidata) plus every
Nobel laureate (990 prize wins). A birth-rate baseline so population booms could not fake the
result. The decision rule was locked in advance.

The theory is false. But the way it died is the interesting part. It produced two
convincing wrong answers before it produced the right one.

<div class="year-check">
  <label for="yr-input">Check any birth year</label>
  <input id="yr-input" type="number" inputmode="numeric" min="1000" max="2030" placeholder="1987" />
  <p id="yr-out">Type a year. 1987 → the 80s → even decade, same as Messi and LeBron.</p>
</div>

## Wrong answer #1: the theory is backwards

First test: are the top-1000 greats more even-decade than the other 66,000 famous
people? No. They are less. 51.4% versus 56.0%, and the gap is "significant" at
p = 0.003. For a day the data said greatness avoids even decades.

That was an artifact. All-time greats skew old (mean birth year 1870). The famous
pool skews young (mean 1931), because Wikipedia is full of athletes and actors born
in the 1980s. The 1980s is an even decade. So the pool looks even-heavy and the
greats look even-light, purely because of when they were born, not what decade digit
they were born under.

The tell is the offset test. There are ten ways to slice years into alternating
decades, and only one of them is the real 0-to-9 decade. If the theory were real,
the real slicing should stand out. Instead the effect slides smoothly across all ten
offsets. That smooth slide is the fingerprint of a trend, not a decade effect.

![The offset test: the naive effect slides smoothly across all ten decade boundaries, and vanishes under trend control](/images/even-decade/fig2_offset_test.png)

## Wrong answer #2: the theory is confirmed

So I controlled for era. I compared the greats only against famous people born in
the same 20-year window. The result flipped hard: z = +2.63, p = 0.005. The theory
looked alive and significant.

Also an artifact, and a nastier one. My 20-year windows started on even decades, so
the even decade was always the older half of each window. Older within the window
means more canonized. I re-ran the identical test with windows starting on odd
decades. The result flipped again: z = -2.74. Same data. Same method. One arbitrary
alignment choice, two opposite discoveries.

![The mirror artifact: the same test yields z = +2.63 with even-aligned windows and z = -2.74 with odd-aligned windows](/images/even-decade/fig4_mirror_artifact.png)

## The real answer: nothing

The honest test is a regression that soaks up the birth-year trend with a smooth
curve and then asks whether an alternating even-odd signal remains on top of it.

It does not. Odds ratio 0.990, confidence interval 0.87 to 1.12. Being born in an
even decade does nothing to your odds of all-time greatness. The same null holds in
the 2025 dataset (OR 1.04), in Wikidata (OR 1.06), in every field from sports to
science, at every fame cutoff, in every century, and among Nobel laureates (52.4%
even-decade, expected 53.4%).

## "But the theory is about the GOAT, not the top-1000"

That was my own objection, so I tested it. I took the #1 most eminent person in
each of 93 fields, picked by the data, not by me. Jordan for basketball. Pele for
soccer. Ali for boxing. Einstein for physics. Beethoven for composers. Kant for
philosophy. Result: 49 of 93 GOATs born in even decades. That is 52.7% against an
expected 51.4%. A coin flip.

I also tested my sharpest claim, that the effect grows as you climb from top-10
toward top-1 of each field. The observed curve across tiers 10, 5, 4, 3, 2, 1:
51.0%, 49.9%, 50.8%, 49.5%, 50.0%, 52.7%. Flat. The replication dataset wiggles the
other way and is also flat. Full disclosure: one tier in one dataset (top-4 in the
2025 data) touches p = 0.046. That is 1 of 12 uncorrected tests, so one such blip
is expected by pure chance. It does not appear in the primary data, and it fades at
top-1, exactly where the theory needs it to peak. And this whole test is immune to
the era problem, because each GOAT is compared only against their own field's
elite. Jordan gets compared to LeBron and Kareem, not to Kant.

![The GOAT test: the escalation curve is flat, and the 93 field GOATs split 49 even to 44 odd](/images/even-decade/fig9_apex_goats.png)

One more trap worth knowing about. I extended the test to the ancients, because
Newton (1643) and the great religious teachers were part of my original hunch. It
turns out 60% of recorded birth years before 500 CE end in 0, versus 9% in modern
data. Ancient birth years are estimates rounded to round numbers, and a year ending
in 0 always lands in an even decade. So ancient data fakes evidence FOR the theory
mechanically. Where the years are reliable, the apex ancients split like coin flips
too: Muhammad, Jesus, Aristotle, Plato, and the Buddha are all odd-decade.
Confucius, Moses, and Luther are even.

## The scorecard

| Where the theory could have shown up | Result |
| --- | --- |
| Top-1000 of all humanity, trend-controlled | OR 0.99, null |
| Every one of 10 decade boundaries | offset 0 unremarkable |
| Six fields, from sports to science | all CIs cross 1 |
| 990 Nobel laureates | 52.4% vs 53.4% expected |
| The #1 GOAT of 93 fields | 49 even, 44 odd |
| Escalation toward the top | flat |

## What I actually learned

Half of everyone is born in an even decade. Memory keeps the hits and drops Einstein
(1879), Babe Ruth (1895), Kobe (1978), and Brady (1977). Greats do cluster in time,
but they cluster by era, not by decade digit: whole generations get over-canonized
together, in long waves with no alternating rhythm.

And the bigger lesson: I got a publishable-looking p-value in one direction, then a
publishable-looking p-value in the other direction, from the same dataset, before
getting the truth. Both artifacts came from one confound wearing two disguises. If I
had stopped at either point I would have written a confident and wrong blog post.
The pre-registered offset test is what saved me both times.

The theory was fun. The autopsy was better.

Everything is reproducible, from raw downloads to every figure, with one command:
[github.com/Sakshyam-Patro/even-decade-theory](https://github.com/Sakshyam-Patro/even-decade-theory).

<script>
  (function () {
    var input = document.getElementById('yr-input');
    var out = document.getElementById('yr-out');
    if (!input || !out) return;
    var mates = {
      0: ['Lincoln 1809', 'Darwin 1809', 'Walt Disney 1901'],
      1: ['Turing 1912', 'Jesse Owens 1913'],
      2: ['Che Guevara 1928', 'Pasteur 1822'],
      3: ['Elvis 1935', 'Gagarin 1934', 'Washington 1732'],
      4: ['Pele 1940', 'Ali 1942', 'Marley 1945'],
      5: ['Mozart 1756', 'Freud 1856', 'Gates 1955'],
      6: ['Jordan 1963', 'Napoleon 1769', 'Gandhi 1869'],
      7: ['Beethoven 1770', 'Einstein 1879', 'Brady 1977'],
      8: ['LeBron 1984', 'Messi 1987', 'Bolt 1986'],
      9: ['Babe Ruth 1895', 'de Gaulle 1890'],
    };
    input.addEventListener('input', function () {
      var y = parseInt(input.value, 10);
      if (!y || y < 1000 || y > 2030) {
        out.textContent = 'Type a 4-digit year.';
        return;
      }
      var tens = Math.floor(y / 10) % 10;
      var even = tens % 2 === 0;
      out.innerHTML =
        y + ' → the ' + tens + '0s → <strong>' + (even ? 'EVEN' : 'odd') +
        ' decade</strong>. Same parity as ' + mates[tens].join(', ') +
        '. Effect on your odds of greatness: none (OR 0.99).';
    });
  })();
</script>
