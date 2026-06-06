# WEB103 Project 1 - *Top Hiking Trails*

Submitted by: **Neha Kumari**

About this web app: **A listicle showcasing seven of the world's most iconic hiking trails. Each trail has a card on the home page with key stats, and clicking it leads to a full detail page with all attributes — location, difficulty, length, duration, best season, elevation, highlights, and more.**

Time spent: **X** hours

## Required Features

The following **required** functionality is completed:

- [x] **The web app uses only HTML, CSS, and JavaScript without a frontend framework**
- [x] **The web app displays a title**
- [x] **The web app displays at least five unique list items, each with at least three displayed attributes (such as title, text, and image)**
- [x] **The user can click on each item in the list to see a detailed view of it, including all database fields**
  - [x] **Each detail view should be a unique endpoint, such as `localhost:3000/trails/appalachian-trail` and `localhost:3000/trails/milford-track`**
  - *Note: When showing this feature in the video walkthrough, please show the unique URL for each detailed view. We will not be able to give points if we cannot see the implementation*
- [x] **The web app serves an appropriate 404 page when no matching route is defined**
- [x] **The web app is styled using Picocss**

The following **optional** features are implemented:

- [x] The web app displays items in a unique format — responsive card grid with hover animations and difficulty badge coloring

The following **additional** features are implemented:

- [x] Color-coded difficulty badges (green = easy, yellow = moderate, red = strenuous)
- [x] Responsive meta-data grid on each detail page (8 attributes per trail)
- [x] Lazy-loaded hero images for better performance

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='http://i.imgur.com/link/to/your/gif/file.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace this with whatever GIF tool you used! -->
GIF created with [Kap](https://getkap.co/) for macOS

## Notes

The main challenge was structuring the detail pages to serve all eight trail attributes cleanly without a template engine — using JavaScript template literals for the HTML layout worked well and kept the server concise.

## License

Copyright 2026 Neha Kumari

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
