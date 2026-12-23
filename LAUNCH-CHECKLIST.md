# Before launch

## Files needed

1. **Logo as vector** (SVG or PDF), full lockup and icon. The current one was enlarged from the splash screen.
2. **App screens at 3x** (1179 x 2556). The current ones were enlarged from 393 x 852 exports.
3. **Brand guidelines**, if any. Colors were sampled from the screens and Inter was matched by eye.
4. **Setup step 3 for professionals** (B03). It was not supplied, so "Services and prices" is inferred from the other screens.

## Photos

Photos are licensed stock photography and videos are the files you supplied, all listed in `public/media/CREDITS.md`. Confirm the licence for each video before launch. Line ups, kids' cuts, braids and hair designs still use photos, because no supplied video shows them. When you have your own shoot of real Fadeplex professionals, with signed releases, swap the files there.

## Details needed

Set these in `src/lib/site.ts` unless noted.

- [ ] App Store and Google Play links, then set `appIsLive` to `true`
- [ ] Customer, professional and press email addresses
- [ ] Legal entity name
- [ ] Domain (`NEXT_PUBLIC_SITE_URL`)
- [ ] Plans, in `src/lib/content.ts`. Barber Pro at $35 comes from screen B05. **Starter ($19), Salon ($99, up to 5 stylists) and Salon Plus ($199, up to 15) are proposals.** Their names, limits and prices are drafts and are tagged Proposed on the site
- [ ] Privacy policy and terms of use, written by your legal adviser. Both pages hold sample text, marked as a placeholder
- [ ] Launch cities, if you want them mentioned
- [ ] Salon accounts with several stylists. Confirm whether the app build supports them. The site describes them as planned, on `/for-pros` and in the FAQ

## App screens to correct

The Women pros page uses `public/screens/women_*.webp`: copies of five screens with women's photos, names and services as sample data. Match them in the app design file, or replace them with your own exports.


These appear on the site as sample content, so fixing them in the app design fixes them here too.

- Screen 18 says "usually responds within 2 hours", while professionals are given 24 hours. The site only says 24.
- Screen 12 is titled Marcus Johnson but shows Harper. It is used on `/for-pros` as a sample profile.
- Screen 20 is labeled silk press but shows a clipper cut on a straight bob, so it is not used.
- The barber dashboard (iPhone 16 - 4) has stray marks beside "rating" and "views", so it is not used.
- Several screen titles are hard to read over the light arc.
