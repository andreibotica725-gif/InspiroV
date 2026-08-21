INSPIRO DIGITAL — STATIC SITE + REVIEW ANNOTATION LAYER
=======================================================

FILES
-----
index.html         Home
services.html      Services
portfolio.html     Portfolio
case-study.html    Portfolio -> case study detail
about.html         About Us

inspiro.css        Design system (colors, type, spacing, radius, grid,
                   buttons, forms, cards, nav, backgrounds, motion)
inspiro.js         Scroll reveals, carousels, FAQ, filters, dropdowns
i18n.js            RO / EN language switch
annotate.css       Review annotation layer styling
annotate.js        Review annotation engine
notes-server.js    Optional Node server (serves site + writes notes.json)
notes.json         Reviewer notes (starts empty)
sample-notes.json  Example review file, for testing the import feature

LANGUAGE
--------
The site is written in Romanian. English lives in data-en attributes on
each element, so translations sit next to the text they replace:

    <h2 data-en="We love to create">Ne place sa cream</h2>
    <input data-en-placeholder="e.g. Andrei Popescu" placeholder="ex. ...">
    <h2 data-en-html="...&lt;span class=&quot;circled&quot;&gt;result&lt;/span&gt;...">

To edit a Romanian string, edit the element text. To edit the English,
edit its data-en. The RO | EN switch in the header swaps them and
remembers the choice for the next visit.

CONTENT STILL TO COME FROM THE CLIENT
-------------------------------------
  - Real client reviews. The six testimonials currently in the
    carousel are FICTIONAL placeholders with invented names and
    companies - replace them before the site goes live.
  - Metrics for the five case studies other than Seminee Expert.
    Only Seminee Expert has real numbers (+450%, 100 leads/month)
    because those were the only ones in notes.json; the other pages
    deliberately describe outcomes in words rather than invented
    figures.
  - Videos for the Seminee Expert case study, from
    instagram.com/seminee_expert - the grey play-button blocks are
    placeholders waiting for them
  - The logo file Inspiro-logo-dark.png

BEFORE YOU OPEN IT
------------------
Drop Inspiro-logo-dark.png into this same folder. It is referenced by
the header of every page.

RUNNING IT
----------
Option A — with note saving to notes.json (recommended for client review)
    node notes-server.js
    open http://localhost:4000
  Every note a visitor saves is written into notes.json.
  Custom port: node notes-server.js 8080

Option B — plain static
  Double-click index.html, or host the folder anywhere.
  Notes are kept in the visitor's browser; they use the panel's
  "Download notes.json" button to send them to you.

REVIEW MODE
-----------
Hover any heading, paragraph, card, button, image or section -> a blue
pencil appears in its top-right corner -> click it -> side panel opens
with the selected element and a note box.

  - "Select the parent block instead" moves the target up a level
  - Saved notes outline the element; hovering it shows the note instantly
  - The panel lists all notes on the page; click one to jump to it
  - Ctrl/Cmd+Enter saves, Esc closes
  - The "Review mode" pill (bottom right) turns the whole layer off
  - The "All notes" pill opens the panel without selecting anything

READING SOMEONE ELSE'S NOTES
----------------------------
Open the panel ("All notes" pill) and use "Import notes.json", or just
drag the file anywhere onto the panel. You are then asked to:

    Merge with mine   - keeps your notes and adds theirs (duplicate
                        ids are skipped)
    Replace everything - discards what is loaded and uses their file

Imported notes show a purple "Imported from <filename>" badge so you can
tell them apart from your own. Notes belonging to other pages appear
under "Notes on other pages" - click a row to jump to that page and see
them in place.

Try it now with sample-notes.json, which contains seven example client
notes spread across four pages.

Caution: if the notes server is running, importing also writes the
merged result into notes.json. Take a copy first if you want to keep
the original.

Each note stores: page, CSS selector, element label, element text,
the note, author and timestamp.
