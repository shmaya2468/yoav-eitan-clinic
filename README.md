# קליניקת איתן – אתר

פתחו את התיקייה ב-VS Code. להרצה מקומית: התקינו את התוסף **Live Server** ולחצו "Go Live" על index.html (או לחיצה כפולה על index.html).

## מבנה
- `index.html` – כל תוכן האתר (סקשנים: hero, גישה, אודות, תעודות, תהליך, יצירת קשר)
- `css/style.css` – כל העיצוב (צבעים ב-`:root` בראש הקובץ)
- `js/main.js` – תפריט נייד, אנימציות גלילה, לייטבוקס לתעודות
- `assets/images/` – לוגו, תמונה, תעודות
- `assets/videos/` – כאן שמים סרטונים

## הוספת סרטון
1. שמרו את הקובץ ב-`assets/videos/` (עדיף MP4, H.264).
2. הדביקו ב-`index.html` במקום הרצוי:
```html
<video controls playsinline preload="metadata" poster="assets/images/portrait.jpg" style="width:100%;border-radius:18px">
  <source src="assets/videos/my-video.mp4" type="video/mp4">
</video>
```
