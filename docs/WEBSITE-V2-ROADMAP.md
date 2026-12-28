# Website v2 — release log and roadmap

Target: 2026-12-09, conditional on validation.

## 2026-12-02 — Initial audit
- GitHub read/write permissions confirmed; website-v2 is nine commits ahead of main, zero behind at audit.
- React 18 / Vite 4; Vercel Node 22.
- Existing preview a64d9cbb2ac236ece9b4718eae83c536e6325620 reported READY; browser validation pending.
- Vercel project edm-tech-site_2; www.edm-tech.ca verified by domain lookup. Project summary domain list differs; reconcile production mapping before release. No domain changes made.
- Preserve hero, charcoal/copper identity and existing history.
- App.jsx contains bilingual content, three capability cards (two incomplete), placeholder portfolio, mailto inquiry and basic responsive CSS. Static index lacks localized SEO. No test script in package.json.
- Image filenames suggest possible AI processing; provenance unverified. Do not represent unverified images or third-party work as EDM-TECH projects.
- Public repository: never commit credentials or confidential customer material.

## Next milestones
1. Complete capability content in fr-CA and en-CA; no unsupported tolerances or certifications.
2. Replace placeholder portfolio with verified examples or clearly labeled application possibilities; future samples not launch blockers.
3. Add structured inquiry workflow to info@edm-tech.ca; verify delivery before claiming it works.
4. Localized metadata, crawlable language URLs, mobile accessibility and image optimization.
5. Build and regression tests; validate protected preview using authorized access.
6. Verify production domain mapping and rollback target; release only validated build.

## Release gates
Passing build and regression tests, mobile/desktop review, both languages, image provenance, inquiry delivery, SEO, production mapping and rollback verification. Preserve current production until replacement is validated.

## 2026-12-02 — Release candidate
- Completed the three capability cards and added bilingual application examples by industry. Removed the unverified spring example from the page. Add documented EDM-TECH work as it becomes available.
- Retained the custom sensor composition and served two smaller WebP sizes from the existing image.
- Published French and English HTML at build time with canonical links, language alternates and a sitemap. The root serves French and points its canonical to /fr/.
- Kept inquiries email-based. Visitors can copy the business address or open their mail app with a localized subject. The page lists the information and drawings to include. Inbox receipt remains a release check.
- Added a lockfile and GitHub Actions to build and test the localized output.
- Vercel's domain-specific lookup confirmed www.edm-tech.ca is verified and attached to edm-tech-site_2. Before launch, confirm the current production deployment and rollback target, and run the browser and inquiry checks on the exact candidate.

## 2026-12-03 — Browser validation infrastructure
- Confirmed candidate 0db41cd Vercel READY and GitHub Actions run 47006111452 successful.
- Added Chromium browser checks for both languages at 320, 390, 768, 1024 and 1440 px: image decoding, horizontal overflow, capability count, inquiry link, anchor navigation, language switching and runtime errors. Full-page screenshots are captured as CI artifacts.
- Browser workflow introduced in 99c597a; execution and visual review pending. Local built-output checks do not substitute for protected deployed preview checks or email receipt.

## 2026-12-03 — Browser CI troubleshooting
- Run 47040008237: npm ci, build and Playwright package installation passed; Chromium installation with system dependencies failed before browser assertions ran. No screenshots produced.
- Removed redundant --with-deps installation on hosted Ubuntu runner as a targeted retry; exact underlying installation error not available from job metadata. Browser validation remains pending until the replacement workflow succeeds.

## 2026-12-03 — Browser CI root cause
- Run 47047391213 logs confirm Playwright 1.51.1 rejects ubuntu26.04-x64; removing --with-deps did not resolve it. Regression run 47047391216 passed.
- Pinned browser runner to Ubuntu 24.04 and restored system dependency installation in 7e0fab47. Await actual browser assertions and screenshots before marking validation passed.
- npm audit summaries also report two vulnerabilities before Playwright installation and three afterward; investigate advisory details and scope before release. No production changes.

## 2026-12-03 — Browser matrix passed
- Run 47054865144, commit 7e0fab47: job 144075596915 completed successfully on Ubuntu 24.04. Logs confirm PASS for fr and en at 320, 390, 768, 1024 and 1440 px (10/10). Build and Chromium installation passed.
- Screenshot artifact 15693902465 contains 10 files (6,051,143 bytes); visual review remains pending. https://github.com/dude471sebas/edm-tech-site/actions/runs/47054865144/artifacts/15693902465
- This validates locally served build output, not protected preview browser rendering or actual inquiry receipt. Dependency advisory investigation and production routing checks remain open. No production changes.

## 2026-12-03 — Domain mapping and audit diagnostics
- Vercel domain listing confirms verified edm-tech.ca redirects to www.edm-tech.ca; www.edm-tech.ca and edm-tech-site2.vercel.app are attached to project prj_36aC0DxJNMir4iqQbwKImagyrpMD with no branch override. Project summary omits custom domains; explicit domain listing resolves that discrepancy at configuration level. Public HTTP routing still needs verification.
- Production deployment dpl_CqKY6Qo2gs2cfcM24d9HMCJD1zcZ remains READY, main dfccd561ebc276fad1659af33db4c683798223a6, marked rollback candidate. Preview SSO protection remains enabled. No production changes.
- Commit 80a18295 adds a diagnostic npm audit JSON artifact to regression CI. Advisory details and remediation remain pending; diagnostic is non-blocking so build results remain distinguishable from audit findings. Future sample photography is not a release blocker; existing hero provenance and actual inquiry receipt remain open.

## 2026-12-03 — Ownership, candidate evidence and dependency remediation
- This Work session owns implementation, testing, preview, production release and rollback. The hourly independent QA task has read-only access and reports evidence and findings. Development and release decisions are recorded here and in PR #1.
- Commit 5c4a43dcebe0cbbc1812a456d7ade7ddf79fe8b5: regression run 47081065141 and browser run 47081065340 passed. Its READY preview dpl_Eu8uA6Jkchyb1yU7C4RtW9kc59b4 returned HTTP 200 for /fr/, /en/ and /sitemap.xml. The locale pages contained fr-CA and en-CA respectively.
- Public HTTP checks confirmed the apex resolves through www.edm-tech.ca and the final homepage returned HTTP 200. Retain dpl_CqKY6Qo2gs2cfcM24d9HMCJD1zcZ as the rollback candidate and reverify live mapping immediately before release.
- npm audit identified advisories in Vite and esbuild. Updated Vite to 6.4.6 and resolved esbuild to 0.25.12. Installed Playwright 1.65.2 from the lockfile in browser CI. Local build and both regression tests passed, and npm audit reported zero vulnerabilities. Verify the new commit's CI and protected Vercel preview before promotion.
- Open gates: confirm business inbox receipt and the published sensor image's provenance, review CI screenshots, and validate the exact release candidate. Launch remains December 9 subject to these gates.

## 2026-12-03 — Patched candidate validation
- Candidate aa512c6c19189ede7671a57526ce1a33560ee781: [regression CI](https://github.com/dude471sebas/edm-tech-site/actions/runs/47110706801) and [browser CI](https://github.com/dude471sebas/edm-tech-site/actions/runs/47110706960) completed successfully.
- Protected [preview dpl_E4SD6tuYMhWZrLugy41q6umAo52R](https://vercel.com/sebastien-ouellets-projects/edm-tech-site_2/E4SD6tuYMhWZrLugy41q6umAo52R): /fr/, /en/ and /sitemap.xml returned HTTP 200. Both localized HTML responses matched the local build byte for byte. Reviewed French and English screenshots from that build at 390 and 1440 px.
- Inquiry link and recipient verified. Actual receipt in the business inbox and source confirmation for the existing sensor image remain open.
- A separate December 9 release run could not be scheduled because all five automation slots are occupied. The hourly QA automation retains its read-only remit. Resume this Work session for launch after the outstanding confirmations.

## 2026-12-28 — Owner clearances and Phase 1 upgrades
- The owner confirmed that the custom-engineered pressure and humidity sensor hero (`/images/custom-sensor-640.webp` and `/images/custom-sensor-1200.webp`) is authentic EDM-TECH work and cleared for publication. The image remains central to the hero.
- The owner confirmed that `info@edm-tech.ca` is active and receives incoming mail.
- Phase 1 of the bilingual site is implemented in `fr-CA` and `en-CA`: brand palette and local technical sans/monospace stack, sharper capability copy with supporting grinding and engineering services, P1 industry application areas, the six-step engineering approach, Why EDM-TECH, and a structured RFQ/contact section with a localized mailto action and an accessible copy-email control.
- Header navigation now includes the new section anchors and the FR/EN switcher. Regression tests and the Chromium matrix cover the new sections, palette tokens and horizontal overflow at 320, 390, 768, 1024 and 1440 px in both languages.
