HISAABOO WEBSITE (plain HTML, no tools needed)

FILES
  index.html     home page
  privacy.html   privacy policy (this is the link Google Play asks for)
  style.css      design
  app-ads.txt    for AdMob (replace the pub-XXXXXXXXXXXXXXXX number, see below)
  assets/        logo, company logo, favicon, feature picture
  (optional) assets/shot1.png ... shot4.png  your phone screenshots. They appear automatically when you add them.

BEFORE YOU PUBLISH: replace these words everywhere (VS Code: Ctrl+Shift+H, "Replace in files")
  YOUR_EMAIL_HERE        -> your real contact email
  YOUR_PLAY_STORE_LINK   -> your Play Store link (after the app is published; until then you can use  #)
  pub-XXXXXXXXXXXXXXXX   -> in app-ads.txt, your AdMob publisher id.
                            Your ad ids look like  ca-app-pub-1234567890123456~...  -> publisher id is  pub-1234567890123456

HOSTING FREE (pick one)
  Netlify Drop (easiest): open https://app.netlify.com/drop , drag this whole folder onto the page. You get a link.
  GitHub Pages:           create a repository, upload these files, Settings > Pages > deploy from main branch.
  Your own domain:        upload to your hosting; keep app-ads.txt at the ROOT:  https://yourdomain.com/app-ads.txt
