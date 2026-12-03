# About and publication archive review

## About

About opens with the upper-right portrait and a single-column Research interests list. Use `?portrait=profile` to compare the compact profile. The repeated final biography paragraph was removed. The three Education records and their layout were retained.

## Archive decisions

The Papers archive now displays 33 entries from the 38 CV-indexed records. The structured records and individual URLs remain available for all 39 publication bundles, including the older conference abstract that was already outside the archive.

| Record | Treatment |
| --- | --- |
| Millat-Martinez et al., *Author Correction*, Nature Communications (2024) | Excluded from the list. The correction links to the original 2022 Nature Communications article at DOI `10.1038/s41467-022-29911-3`. The original is not separately listed in the CV and has no local page. [Publisher correction](https://www.nature.com/articles/s41467-024-48645-y) |
| Hensley et al., *Erratum*, PLoS Medicine (2023) | Excluded from the list. The 2022 vaccine cohort paper and the erratum have reciprocal local links. [Publisher erratum](https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1004159) |
| Head et al., *Interpretation of results of pooled analysis of individual patient data – Authors’ reply* (2018) | Excluded from the list for review. The original pooled analysis links to the reply, and the reply links back and carries the Lancet correction to the reply. [Indexed study and replies](https://pubmed.ncbi.nlm.nih.gov/29478841/) · [Indexed correction relationship](https://pubmed.ncbi.nlm.nih.gov/30215376/) |
| Knol et al., *What to do with the equipoise?* (2019) | Excluded from the list for review. Oxford classifies it as a Discussion Forum commentary. Its detail page links to the study it discusses. [Journal issue](https://academic.oup.com/eurheartj/issue/40/22) |
| Romeo et al., *The right time-dependent statistics: This is the moment* (2018) | Excluded from the list for review. Oxford lists it under Letters to the Editor. [Journal issue](https://academic.oup.com/ejcts/issue/54/6) |
| Veen et al., *The Clinical Impact and Long-Term Outcome of Tricuspid Regurgitation in Patients with Orthotopic Heart Transplantation* (2020) | Remains outside the list. This CV-external conference abstract and the 2023 journal article have different DOIs and reciprocal links. Review whether to surface the abstract more prominently. |

No duplicate DOI records or separately listed superseded preprints were consolidated. The conference abstract is linked to the related article and retained as its own record. The EPISODE study protocol remains in the archive as a substantive study design publication. The three commentary and letter decisions, plus the abstract's visibility, are available for review.

## Papers filter preview

The archive review retained the 33 eligible entries. The five CV-indexed corrections, replies, commentaries and letters remain outside the list, along with the additional conference abstract. The EPISODE protocol stays in the archive.

The Papers archive uses text links to pre-rendered filter pages and offers All papers (33), First-author papers (6), Methodology (5), and Clinical and applied research (28). Methodology covers papers whose primary contribution is statistical methodology, including the 2024 causal joint-model paper. The Huizing clinical prediction model and the clinical microsimulation studies are classified by their applied research question. [Causal joint-model article](https://journals.sagepub.com/doi/10.1177/09622802241239003)

Four studies list Grigorios first. Two additional studies credit shared first authorship in the published author notes. [Romeo et al. (2020)](https://www.jtcvs.org/article/S0022522319318665/pdf) Â· [Veen et al. (2023)](https://link.springer.com/article/10.1007/s11684-022-0967-5)

## Authorship and citations

The complete ordered author arrays remain in the publication records, on each detail page, and in its machine-readable `citation_author` fields. The archive uses exact matches for the profile name and its recorded bibliographic variants, including `G. Papageorgiou` and the publisher spelling `Grigorius Papageorgiou`. No visible entry required an unresolved authorship match. Future records with no match or multiple matches should be reviewed before assigning an identity.

| Example | Archive display |
| --- | --- |
| Rizopoulos et al. (four authors) | Dimitris Rizopoulos, Jeremy MG Taylor, **Grigorios Papageorgiou**, Todd M Morgan |
| Romeo et al. (12 authors, position 2) | Jamie L. R. Romeo, **Grigorios Papageorgiou**, Francisco F. D. Da Costa et al. |
| Eikenboom et al. (nine authors, position 4) | Ellis L Eikenboom, Sarah Moen, Monique E van Leerdam, **Grigorios Papageorgiou** et al. |
| Colijn et al. (194 authors, position 9) | Johanna M. Colijn, Anneke I. den Hollander, Ayse Demirkan, …, **Grigorios Papageorgiou** et al. |

A plain-text citation is assembled from existing fields and can be copied from each detail page. The BibTeX download appears when a publication bundle contains a verified `.bib` file. No such file was present in the existing bundles.

## Verification

The Hugo production build passed. All 39 previous publication detail paths resolve, and all ordered author metadata tags match the previous build. Homepage markup matched apart from whitespace. The Education markup and CV PDF hash also matched.

Chrome checked both portrait placements and both research-interest treatments at widths of 360, 390, 768 and 1,440 pixels in both themes. The archive and a publication with 194 authors were checked at the same widths. Checks covered overflow, author rendering, local and external correction targets, and both outcomes of the citation copy control. A temporary nine-author record confirmed that a final author gets no trailing “et al.”
