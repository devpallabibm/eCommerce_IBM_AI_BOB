# BookHaven Walkthrough: Narration Script

Record each line as its own clip, in a calm, steady voice, and save it as `voice\seg01.m4a`, `voice\seg02.m4a`, and so on.
WAV, MP3, M4A and similar formats all work. Windows "Sound Recorder" saves `.m4a`.

**Time limit:** the clip should be no longer than the limit shown. If a clip runs over, the sync script speeds it up slightly (up to 1.35x) and warns you.
Silence at the start and end of each clip is trimmed automatically by the sync script.

| File | Starts at | Limit | Line to read | What's on screen |
|------|-----------|-------|--------------|------------------|
| seg01 | 0:01 | 10 s | Welcome to BookHaven, a modern e-commerce bookstore. The homepage opens with a hero showcase and a clean navigation bar. | Homepage hero |
| seg02 | 0:11 | 10 s | Scrolling down, we see featured books and browsable categories. | Categories, featured books |
| seg03 | 0:21 | 19 s | Further down are the bestsellers and customer testimonials, followed by the newsletter signup and footer. | Testimonials, newsletter, footer |
| seg04 | 0:40 | 10 s | In the catalog, live search in the top bar finds books as you type. | Catalog, search |
| seg05 | 0:50 | 8 s | The sidebar filters by category, such as Technology and Coding. | Category filter |
| seg06 | 0:58 | 10 s | The sort menu orders results by highest rated or by price, low to high. | Sorting |
| seg07 | 1:08 | 11 s | Hovering a book card reveals Quick View, a modal where readers can compare formats without leaving the catalog. | Quick View modal |
| seg08 | 1:19 | 10 s | The details page shows the book's formats, pricing, and specifications. | Book details |
| seg09 | 1:29 | 13 s | Further down are the rating breakdown and verified customer reviews. | Reviews |
| seg10 | 1:42 | 9 s | Readers can save a book to the wishlist, then add it to the shopping bag. | Wishlist, add to bag |
| seg11 | 1:51 | 5 s | The cart drawer slides in with a live order summary. | Cart drawer |
| seg12 | 1:56 | 10 s | On the full cart page, customers review their items and can enter a promo code. Invalid codes are rejected with a clear message. | Cart page, promo error |
| seg13 | 2:06 | 10 s | Checkout collects contact details and the shipping address. | Checkout form |
| seg14 | 2:16 | 9 s | Customers choose a shipping method, then enter their payment details. | Shipping, payment |
| seg15 | 2:25 | 8 s | Placing the order brings up a confirmation message. | Order confirmed modal |
| seg16 | 2:33 | 7 s | The profile page asks guests to sign in to see their orders and saved addresses. | Profile (signed out) |
| seg17 | 2:40 | 7 s | The wishlist collects every saved book in one place. | Wishlist |
| seg18 | 2:47 | 12 s | And back at the homepage, that is the BookHaven shopping experience, from browsing to checkout. Thanks for watching. | Homepage |

## Build the video

```powershell
powershell -NoProfile -File add_my_voice.ps1 `
  -Video "videos\page@249a0c14f1b214c9c026f1e8dfb3e045.webm" `
  -Ffmpeg "$env:TEMP\ffm\node_modules\ffmpeg-static\ffmpeg.exe"
```

The result is saved as `videos\BookHaven_3Min_Walkthrough_MyVoice.mp4`.
You can re-record any single clip and run the command again. Only the clips you replaced change.
