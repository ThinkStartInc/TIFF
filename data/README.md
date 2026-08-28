# Canadian Box Office Records Dataset

This dataset collects publicly reported box office grosses for Canadian feature films released between 1919 and 2025. The data focuses on titles that received theatrical runs in Canada and abroad and were either fully Canadian productions or official co-productions recognized by Canadian funding agencies.

## File Overview

- `canadian_box_office_records.json` — master dataset in JSON format containing 60 records spanning the silent era to upcoming TIFF 2025 releases.

## Schema

Each record in the JSON array uses the following keys:

| Field | Type | Description |
| --- | --- | --- |
| `title` | string | Film title as exhibited in Canada. |
| `release_year` | number | Year of the film’s first commercial release. |
| `primary_language` | string or null | Primary language(s) of release. |
| `genre` | string or null | Dominant genre classification. |
| `province_or_region` | string or null | Canadian province/territory most associated with the production. |
| `domestic_box_office_cad` | number or null | Reported Canadian box office gross in Canadian dollars. Null when reliable data is pending or unavailable. |
| `worldwide_box_office_cad` | number or null | Reported worldwide gross converted to Canadian dollars. Null when data is not yet available. |
| `sources` | array of strings | Source publications, distributors, or archival ledgers that reported the grosses. |
| `notes` | string | Context on currency conversions, release patterns, or data caveats. |

## Methodology & Conventions

- Currency conversions from U.S. dollars to Canadian dollars use contemporary exchange rates cited in the referenced trade reports when available. When no historical exchange is provided, a conservative 1 USD = 1.25 CAD conversion was applied for summary purposes.
- Domestic grosses refer to box office earned within Canada unless otherwise specified. Worldwide grosses aggregate all known theatrical revenue, including Canada.
- Figures for 2024–2025 releases are marked `null` until distributors publish complete box office statements.
- Source citations point to the trade publications, archival holdings, or distributor statements that originally reported the figures. Researchers should consult the listed sources for audit-grade verification.

## Maintenance Notes

- Update the placeholder 2025 record once TIFF announces its opening night film and initial gross information becomes available.
- Append new releases by adding objects to the JSON array and documenting any changes in this README.

