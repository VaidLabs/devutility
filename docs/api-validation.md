# API Validation

Phase 1 uses no runtime APIs. All calculator and formatter behavior is implemented with browser JavaScript, Web Crypto, static reference data, and local React state.

## Deferred API Ideas

| Tool | Provider | Required | Benefit |
| --- | --- | --- | --- |
| npm package analyzer | npm Registry API | No | Live package metadata, versions, dependencies, license, and download popularity. |
| GitHub repository checker | GitHub REST API | No | Stars, forks, license, open issue counts, and recent activity. |
| CVE lookup | NIST NVD API | No | Official CVE records, CVSS scores, affected products, and published dates. |
| Page speed checker | Google PageSpeed Insights API | No | Lighthouse performance data and optimization suggestions for a URL. |
| HTML validator | W3C Nu HTML Checker | No | Validation results for pasted HTML or live pages. |

These integrations should be added only after the API-free tool suite has indexed and earned baseline traffic.
