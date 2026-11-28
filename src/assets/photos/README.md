# Adding photographs

1. Make a folder here for each category, for example `street/` or `landscape/`.
   The folder name becomes the category name on the site (`night-walks` shows as "Night Walks").
2. Drop your image files into it (`.jpg`, `.png`, `.webp` or `.avif`). Full-size exports are fine;
   the site builds small previews and a large viewing size automatically.
3. Optional: add titles and captions in `captions.json` in this folder:

   ```json
   {
     "street/DSC01234.jpg": {
       "title": "Crosswalk, 6 a.m.",
       "caption": "First light on Main Street.",
       "location": "Seattle, WA"
     }
   }
   ```

Photos are ordered by file name across every category (the folder doesn't matter), so
prefixing names with numbers (`01-`, `02-`) gives you full control. The first six also appear
on the homepage.

Until the first image is added, the gallery shows placeholder frames.
