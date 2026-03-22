# FB Marketing Pro — סוכנות פרסום בפייסבוק

אתר פרמיום לסוכנות פרסום בפייסבוק עם מערכת CMS מלאה.

## פיצ'רים

- **6 דפים ציבוריים** — בית, שירותים, אודות, בלוג, קייס סטאדי, צור קשר
- **CMS מלא** — ניהול דפים ופוסטים (CRUD)
- **בונה דפים (דמה לאלמנטור)** — 10 סוגי בלוקים, Drag & Drop
- **עורך קלאסי (דמה לוורדפרס)** — Toolbar מלא עם H1-H3, Bold, Italic, רשימות
- **מנוע SEO (דמה ליוסט)** — ניתוח ציון 0-100, בדיקות אוטומטיות, תצוגה מקדימה בגוגל
- **הזרקת קוד (Head)** — GTM, Facebook Pixel, Schema.org, גלובלי + פר-דף
- **מנהל SEO כללי** — OG, Twitter Cards, robots.txt, Sitemap אוטומטי
- **ניהול הרשאות** — 4 תפקידים (Admin/Editor/Author/Viewer), מטריצת הרשאות
- **Login** — מערכת אימות עם הרשאות מבוססות תפקידים
- **עיצוב פרמיום** — Dark theme, RTL מלא, Frank Ruhl Libre + Heebo

## טכנולוגיות

- React 18 + Vite
- React Router v6
- React Helmet Async (SEO)
- CSS Custom Properties (Dark Theme)
- RTL Hebrew Support

## התקנה

```bash
git clone https://github.com/YOUR_USER/fb-marketing-pro.git
cd fb-marketing-pro
npm install
npm run dev
```

## כניסה למערכת ניהול

| אימייל | תפקיד |
|---|---|
| admin@fbpro.co.il | Admin (גישה מלאה) |
| yossi@fbpro.co.il | Editor |
| dana@fbpro.co.il | Author |
| guest@fbpro.co.il | Viewer |

## מבנה תיקיות

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Router + Layout
├── context/              # Auth + CMS state
├── data/                 # Initial data (pages, posts, users)
├── utils/                # SEO analyzer engine
├── components/           # Shared components
├── pages/                # Public pages
├── admin/                # CMS admin panels
└── styles/               # CSS modules
```

## Build

```bash
npm run build
```

## License

MIT
