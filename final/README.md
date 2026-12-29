# MME27 final design

Seven pages, plus `design-system.html` for the team (not in the menu). Shapes, colours and controls live in `ds.css`; use its parts and do not style a control anywhere else. Edit `src/*.html`, `site.css` (page layouts), `site.js` or `map.js` (stall data and map), `book.js` (booking) or `exhibitors.js` (list and floor plan), then run `python3 build.py`. Do not edit the built `.html` files.

- `src/`: page text. `build.py` adds the top bar, footer, photos and videos.
- `media/`: client photos and clips from MME 2026, resized for the web. `sea` is the yacht photo from the client media kit, not from the show.
- Motion lives in `site.js`: pieces land on scroll, drift is capped at 60px, and all of it is off when the visitor asks for less motion.
- `exhibitors.html` is read-only, with three views: cards, a list (`#list`) and a floor plan (`#plan`, or `#S5` for one stall). `book.html` is for booking. Both use `map.js`. On phones booking has three layers only: type buttons, map, one panel. Several stalls can be picked. When no stall is free, booking closes by itself; add `?full` to either address to preview that. Then also change the "Book a stall" buttons on the other pages. The park lines (`media/park.svg`) and stall places are traced from `media/floorplan-official.webp`. Exhibitors, stall numbers and availability are sample data (marked SAMPLE). The sample logos are cut from the client's past-expo sheet, so they are small; ask for real files. So are the taken sponsor titles (`src/sponsor.html`).
- Pages have `noindex` until launch.

- Photos come in 800, 1200 and 1600 px. Phones get the smaller clips (`media/*-s.mp4`, 480 px wide). Add all sizes when you add media.
- `sponsors.js` is the one list of sponsors: level, name, title, logo and stall. Home and Exhibitors both read it. The names come from photos of the MME 2026 stage wall and must be checked. To add a logo, put the image in `media/logos` and set `logo`. The stall numbers are sample data.
