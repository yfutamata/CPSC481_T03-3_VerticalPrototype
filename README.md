# CPSC481_T03-3_VerticalPrototype

## Run

Serve this directory with `python3 -m http.server 8000`, then open http://localhost:8000.

## Schedule prototype

- Select any displayed day (July 13–16) to see its itinerary. Use the back arrow to return to the overview.
- Select a coloured event for its details, **Get Directions**, or **Delete event**.
- Select **+** in an hour to browse showings available then, or **Add Event** to browse the whole day. Events keep their advertised times; selecting a slot does not move a show.
- Preview an event, then choose **Add to Schedule**. If times overlap, choose **Replace**, **Keep both**, or close the dialog to cancel. Overlapping events have separate clickable columns.
- Search events or select **Kid-friendly only** in either catalogue. The Great FUNtier is open 9am–5pm and offers one-hour scheduling choices.
- Example itineraries replace the original decorative boxes. New visitors start with Magic Show, Motorcycle Performance, and Concert on July 15. Delete these to repeat John's walkthrough from scratch, add Dog Bowl to test the conflict, or add Dino Stomp Showdown at noon and The Great FUNtier at 2pm for Marsha's walkthrough.

Schedules persist in this browser's local storage, including an intentionally empty itinerary. Existing saved selections are preserved rather than overwritten with samples. Times and recurring showings are prototype data, not a live Stampede programme. Day labels follow the supplied prototype; no calendar year is assumed.

## Regression tests

Run `node --test tests/schedule.test.cjs` (no dependencies required).
