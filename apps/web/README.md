# apps/web

The Bloom interface for the 800 x 1280 portrait fridge screen and for phones, 0.1.0.

Plain HTML, CSS and JavaScript in `public/`, served by `apps/server`. Tap-only (single-point touch), no scrolling: long lists use pages.

- Home: clock, weather, faces, today, countdown, dog meals, apps.
- Apps: Calendar, Chores, Dinner, Shopping, To-dos, Notes, Weather, Recipes, Timers, Photos, Countdowns, Dog, Meds, Settings, Scan.
- Scan (0.1.2): a scan at the fridge opens "Add Cheerios?" from any screen, also from the screensaver, and one tap on a name adds it to Shopping. Phones get no pop-up, but their Scan page lists the same items to add or rename. **Test the scanner** waits 15 seconds for a scan, then says what to check. A card closes after 20 seconds.
- Screensaver: after 2 minutes without a tap (Settings), family photos with the time and lock-screen style cards for dinner, chores, next event, dog and weather. Dim clock-only night mode.

Font: Nunito (SIL Open Font License), in `public/fonts/`.
