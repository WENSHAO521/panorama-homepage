# Journal and imprint data audit — current programme

Updated 31 December 2026 for the English corporate-site review. Source of truth: `web/src/data/journals.json` and `web/src/data/imprints.json`. Counts below reflect the repository data and the Group's confirmed operational rule, not an independent certification of ISSN registration or indexing.

## Current catalogue

| Publishing imprint | Active | In preparation | Total |
|---|---:|---:|---:|
| Ridgeline | 2 | 1 | 3 |
| Health Nexus | 2 | 1 | 3 |
| Verdant Science | 2 | 2 | 4 |
| Charter | 4 | 4 | 8 |
| Threnody | 4 | 2 | 6 |
| Total | 14 | 10 | 24 |

- An assigned ISSN or eISSN indicates an active title; an absent identifier indicates a title in preparation. Machine labels are `active` and `forthcoming`, respectively.
- Current preparation records: PFR, HNCBT, FSSS, SES, CSSR, IRELS, JPOII, GGSR, CPRT and JDES.
- All 14 recorded ISSNs pass the format/check-digit calculation. This is a syntactic check, not an independent registry verification.
- No archived or retired records are retained in the public catalogue; current-programme helpers and the search index exclude those statuses.
- The English homepage, publishing overview, journal directory and imprint pages present both classifications. Localised active-only views currently use the active subset until the corresponding preparation labels and catalogue presentation are reviewed.

## Metadata and remaining checks

- IDs, slugs and titles are unique in the current dataset; all 24 records reference one of the five recognised imprints.
- Preserve official titles, identifiers and the existing journal URLs. Do not fabricate missing identifiers, dates, publication frequencies, editorial credentials or indexing coverage.
- The PEMR cover filename is REMR.png and the GRHAS cover filename is GRAHS.png. Existing paths are retained; identifier/filename alignment is a separate asset housekeeping task.
- Health Nexus denotes both a journal and an imprint. Maintain the distinction in navigation and explanatory copy.
- HNCBT, JPOII and GGSR lack confirmed descriptive copy in the historical data harvest. Their status is shown as in preparation; do not invent a detailed scope or claim publication activity.
- Existing submission URLs are retained in the data. Display direct submission actions on active titles only; this is not an independent validation of each destination.
- Existing licence metadata and cover permissions are not expanded or independently certified by this audit. The English catalogue avoids presenting publication rights metadata for preparation titles as if they were already publishing.
- Preserve public article and announcement records as the scholarly record; status classifications for journal catalogue entries do not themselves authorise deletion of published research.

## Regression guard

The browser QA verifies consistency of the ISSN rule, catalogue totals, imprint status counts, active submission links, search index status and the legal name in English site chrome. Exact counts are derived from source data so legitimate future journal launches do not require hard-coded test totals.
