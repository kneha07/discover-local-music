# WEB103 Project 1 - *Top Hiking Trails*

Submitted by: **Neha Kumari**

About this web app: **A listicle showcasing eight of the world's most iconic hiking trails across six continents. Each trail has a card on the home page with key stats and a live search bar. Clicking a card leads to a full detail page with all attributes — location, difficulty, length, duration, best season, elevation, highlights, and practical hiker tips.**

Time spent: **X** hours

## Required Features

The following **required** functionality is completed:

- [x] **The web app uses only HTML, CSS, and JavaScript without a frontend framework**
- [x] **The web app displays a title**
- [x] **The web app displays at least five unique list items, each with at least three displayed attributes (such as title, text, and image)**
- [x] **The user can click on each item in the list to see a detailed view of it, including all database fields**
  - [x] **Each detail view is a unique endpoint, e.g. `localhost:3000/trails/appalachian-trail` and `localhost:3000/trails/milford-track`**
  - *Note: The video walkthrough shows the unique URL for each detailed view.*
- [x] **The web app serves an appropriate 404 page when no matching route is defined**
- [x] **The web app is styled using Picocss**

The following **optional** features are implemented:

- [x] The web app displays items in a unique format — responsive card grid with hover animations and difficulty badge coloring

The following **additional** features are implemented:

- [x] **Live client-side search** — the search bar on the home page instantly filters trail cards by name, location, or difficulty with no page reload
- [x] **Color-coded difficulty badges** — green = easy, yellow = moderate, red = strenuous
- [x] **8-attribute meta-data grid** on each detail page (location, country, difficulty, length, duration, best season, category, max elevation)
- [x] **Hiker Tips section** on each detail page — practical, trail-specific advice about permits, altitude, gear, and local rules
- [x] **Site footer** — dynamically shows the total trail count and photo credit attribution
- [x] **Lazy-loaded hero images** for better performance

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='http://i.imgur.com/link/to/your/gif/file.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace the src above with the actual GIF path/URL after recording -->
<!-- Recommended tools: Kap (macOS), LICEcap (Windows/macOS), ScreenToGif (Windows) -->
GIF created with [Kap](https://getkap.co/) for macOS

### What to show in the walkthrough
1. Home page loading with all 8 trail cards
2. Typing in the search bar to filter cards live
3. Clicking a trail card to reach its unique detail URL
4. Scrolling the detail page to show meta-grid, highlights, and hiker tips
5. Navigating to a non-existent URL to show the custom 404 page

## Notes

The main challenge was structuring the detail pages to serve all trail attributes cleanly without a template engine — JavaScript template literals for the HTML layout kept the server concise. Client-side search was implemented with a single `input` event listener that toggles card visibility in O(n) time.

## License

Copyright 2026 Neha Kumari

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
