# Testing report (local, Playwright + Chrome)
- Build: `tsc --noEmit` + `vite build` pass; JS 359 kB (115 kB gzip), CSS 45 kB (12 kB gzip).
- Layout: no horizontal overflow at 1440px and 390px.
- Console: no JS errors. Only a GitHub 403 (rate limit) in the sandbox, handled by the error state.
- Nav anchors + scroll-spy, project filter (4 -> 1 for Mobile), modal open/Escape close, 20 skill nodes + hover, roadmap tab select, contact validation (3 errors on empty submit), theme toggle, mobile menu open/close/navigate: pass.
- GitHub section with mocked success: renders repos, heatmap, activity.
- Reduced motion: loader skipped, content visible.
- Privacy: page HTML contains no phone number and no nsu025@gmail.com; public CV PDF served (200).
- Not tested: real GitHub data (sandbox rate-limited), real devices, Lighthouse.
