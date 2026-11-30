# Where images go
| Slot | Set it in | Suggested size |
|---|---|---|
| Hero portrait | js/config/images.js `portraitHero` | 4:5, 1200x1500+ |
| About portrait | js/config/images.js `portraitAbout` | 4:5, 1200x1500+ |
| Hero / quote backdrops | js/config/images.js | wide, 2400px |
| Story cover | js/config/stories.js `cover` | 4:5, 1200x1500 |
| Reading page image | stories.js `wide` | 16:9, 1920x1080 |
| Artwork on reading page | stories.js `gallery` | any ratio |
| Publication logos | js/config/content.js, 3rd item of each `pubs` row | transparent PNG or SVG |
| Testimonial photos | content.js, 3rd item of each `quotes` row | square, 200px+ |
Use JPG/WebP for photos, keep each under about 300 KB. Empty path keeps the placeholder.
Open index.html in a browser (or run `python3 -m http.server`) to see changes.
