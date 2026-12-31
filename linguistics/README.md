# Words in context

Shaurya Sareen · Computational linguistics · December 2026

Run `python3 analyze.py` with Python 3.10+ in the extracted directory. It checks partition counts, averages, quantiles and headline results and rebuilds figures.json from the five CSV files. To redraw the poster, run `python3 poster.py` with ReportLab and DejaVu fonts installed (adjust the font path on other platforms). The HTML page embeds the same JSON for offline use.

## What the numbers mean

* partitions.csv averages the two directions of each of 200 splits per encoder and language. Both banks contain four examples per sense. The candidate pairs are ranked within part of speech using the training reference. The selected quarter is fixed before evaluation in the opposite bank. Rows share examples across partitions.
* cohorts.csv gives group averages. cohort defines eligibility, b the examples per sense in each bank. Compare b values inside one cohort. Pool is mean absolute error in percentage points between artificial and natural task accuracies. Same, fresh and closest are selected minus pool error. The site negates these changes to display reductions. Closest is a centroid baseline. Lo and hi delimit the middle 95% of fresh changes across splits. These are descriptive ranges. SE is a delete-one-target jackknife estimate where available.
* choice.csv summarises encoder choice by language. A denotes artificial and N natural. Disagreement is a fraction. The multilingual settings share targets with other models in each language.
* geometry.csv gives means per fit for one, two, four and eight sources in the English context experiment. Slopes use log base two of source count, scaled by baseline SD. Far minus near compares less with more similar sources. Prediction.csv (lowercase filename) reports mean held-out R² as fractions.

The pseudoword study uses SemCor as a training reference and Senseval-3 for the repeated comparison. A separate FEWS transfer check is discussed on the site. The context study uses one modified English Wikipedia corpus. These are computational experiments. No causal inference about people follows.

The source folder contains the original statistical routines for inspection. They require separate study inputs. export.py reads the two study output directories from the working directory. The public archive supports recomputing summaries from aggregates only. It omits texts, item-level records, weights and review materials.

Original code under MIT (LICENSE-MIT.txt). Original aggregate results and poster under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Third-party resources retain their own terms. AI tools assisted with design, implementation, analysis, verification and writing. Results have not been peer reviewed.
