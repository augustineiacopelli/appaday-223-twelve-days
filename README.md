# Twelve Days Companion (AppADay 223)

A family companion for the twelve days of Christmas, December 25 to Epiphany. Each day opens one card with the feast or saint of the day, why it matters, an easy family tradition, a short prayer, and that day's verse of the carol with a running gift tally (364 gifts by the twelfth day). Tap **We did it** to fill the ribbon, then print the week or share your progress.

**Live:** https://augustineiacopelli.github.io/appaday-223-twelve-days/

Part of [AppADay](https://augustineiacopelli.github.io/appaday/), one finished app every day.

## How it works

The app uses your device's local date. Before December 25 it shows a countdown and lets you preview the cards. From Christmas Day each card is tied to its date (day 1 is December 25, day 12 is January 5), so the carol stays in step. Epiphany is a thirteenth gold card. After January 6 the app says the season continues until the Baptism of the Lord and gives its date. Checkmarks are saved per season, so next Christmas starts clean.

Calendar rules are computed, not looked up: the Holy Family feast is the Sunday from December 26 to 31 (December 30 if Christmas is a Sunday) and moves the displaced saint to an "Also remembered" line. Settings has a United States or Universal calendar. United States puts Epiphany on the Sunday from January 2 to 8 and adds St. Elizabeth Ann Seton (Jan 4) and St. John Neumann (Jan 5). Universal keeps Epiphany on January 6.

## Tools

Browse lists all 13 days. Print produces a one page checklist of the whole season. Share uses your phone's share sheet, or copies a short message if sharing is not available. Settings has the calendar choice and Reset progress.

## Sources and copyright

The carol text is public domain. The feast notes, traditions and prayers are original to this app. No Scripture or liturgical text is reproduced.

## Privacy

Everything stays in your browser (localStorage keys appaday.223.done and appaday.223.settings). Nothing is sent anywhere, there is no sign-in and no AI.

## Testing

`node app/test.js` runs the pure core (dates, feasts, tally, content) under Node. `node tests/e2e.js` runs the Playwright checks against the app served on port 8223. Add `?date=YYYY-MM-DD` to the URL to test any date, and `?cal=us` or `?cal=universal` to pick a calendar.
