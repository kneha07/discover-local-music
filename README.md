# WEB103 Project 1 - *Discover Local Music*

Submitted by: **Neha Kumari**

About this web app: **A listicle helping students find upcoming concerts, open mic nights, and music festivals near their campus. Each event card shows the venue, date, genre, and ticket price. Clicking a card opens a full detail page with the complete lineup, address, and all event attributes. A live search bar lets you filter by artist, venue, or genre instantly.**

Time spent: **X** hours

## Required Features

The following **required** functionality is completed:

- [x] **The web app uses only HTML, CSS, and JavaScript without a frontend framework**
- [x] **The web app displays a title**
- [x] **The web app displays at least five unique list items**
- [x] **Each list item includes at least three displayed attributes (event name, venue/date, genre badge, ticket price, description, image)**
- [x] **The user can click on each item in the list to see a detailed view of it, including all database fields**
  - [x] **Each detail view is a unique endpoint, e.g. `localhost:3000/events/boston-calling-2025` and `localhost:3000/events/jazz-night-scullers`**
  - *Note: The video walkthrough shows the unique URL for each detailed view.*
- [x] **The web app serves an appropriate 404 page when no matching route is defined**
- [x] **The webpage is styled with Picocss**

The following **optional** features are implemented:

- [x] List items are displayed in a unique format — responsive card grid with hover animations and color-coded genre badges

The following **additional** features are implemented:

- [x] **Live client-side search** — filters event cards instantly by artist, venue, or genre with no page reload
- [x] **Color-coded genre badges** — jazz/folk (amber), hip-hop/R&B (pink), EDM/house (blue), indie/rock (green)
- [x] **8-attribute meta-data grid** on each detail page (venue, address, date, time, genre, ticket price, venue size, artists)
- [x] **Lineup callout section** on each detail page with pink accent border
- [x] **Site footer** dynamically showing the total event count

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='walkthrough/walkthrough.gif' title='Video Walkthrough' width='1000' alt='Video Walkthrough' />

GIF created with Playwright + ffmpeg

## Notes

The main challenge was structuring the detail pages to display all eight event attributes cleanly using JavaScript template literals — no template engine needed. The live search runs entirely client-side with a single `input` event listener.

## License

Copyright 2026 Neha Kumari

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
