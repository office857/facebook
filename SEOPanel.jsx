import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Icons } from '../components/Icons';

const services = [
  { icon: Icons.target, title: 'קמפיינים ממוקדים', desc: 'טרגוט מדויק לקהל היעד שלכם עם אלגוריתמים מתקדמים ואופטימיזציה שוטפת.', tag: 'Core' },
  { icon: Icons.chart, title: 'אופטימיזציית ROI', desc: 'ניתוח מתמיד של ביצועים והקצאת תקציב חכמה למקסום ההחזר על ההשקעה.', tag: 'Analytics' },
  { icon: Icons.image, title: 'קריאייטיב מנצח', desc: 'עיצוב מודעות שעוצרות את הגלילה. וידאו, קרוסלה, סטורי ועוד.', tag: 'Creative' },
  { icon: Icons.users, title: 'ניהול קהלים', desc: 'בנייה וניהול של קהלים מותאמים, Lookalike ורימרקטינג אפקטיבי.', tag: 'Audiences' },
  { icon: Icons.globe, title: 'קמפיינים גלובליים', desc: 'ניסיון עם קמפיינים בינלאומיים בעברית, אנגלית, ערבית ורוסית.', tag: 'Global' },
  { icon: Icons.chart, title: 'דוחות מקיפים', desc: 'דאשבורד בזמן אמת עם כל המטריקות החשובות ותובנות אסטרטגיות.', tag: 'Reports' },
];

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>פייסבוק מרקטינג פרו | סוכנות פרסום בפייסבוק מובילה</title>
        <meta name="description" content="סוכנות הפרסום המובילה בישראל לפייסבוק ואינסטגרם. ROI מוכח, קמפיינים ממוקדים, תוצאות אמיתיות." />
        <meta property="og:title" content="פייסבוק מרקטינג פרו | סוכנות פרסום בפייסבוק מובילה" />
        <link rel="canonical" href="https://fbpro.co.il/" />
      </Helmet>

      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="hero-badge">{Icons.facebook} סוכנות פרסום #1 בישראל</div>
          <h1>
            פרסום בפייסבוק<br />
            שמביא <span className="highlight">תוצאות אמיתיות</span>
          </h1>
          <p>
            אנחנו הופכים כל שקל שלכם בפייסבוק להחזר מוכח. עם למעלה מ-500 קמפיינים
            מוצלחים, אנחנו יודעים בדיוק איך להביא את הלקוחות שלכם.
          </p>
          <div className="hero-btns">
            <Link to="/contact" className="btn-primary">{Icons.arrow} ייעוץ חינם</Link>
            <Link to="/cases" className="btn-outline">ראו את ההצלחות שלנו</Link>
          </div>
          <div className="hero-stats">
            <div className="stat"><div className="stat-num">500+</div><div className="stat-label">קמפיינים מוצלחים</div></div>
            <div className="stat"><div className="stat-num">₪12M+</div><div className="stat-label">תקציב מנוהל</div></div>
            <div className="stat"><div className="stat-num">340%</div><div className="stat-label">ROI ממוצע</div></div>
            <div className="stat"><div className="stat-num">98%</div><div className="stat-label">שביעות רצון</div></div>
          </div>
        </div>
      </section>

      <div className="section-dark">
        <div className="section">
          <h2 className="section-title">למה לבחור בנו?</h2>
          <p className="section-subtitle">
            אנחנו לא סתם עוד סוכנות. אנחנו מומחים אמיתיים לפרסום בפייסבוק עם שיטת עבודה מוכחת.
          </p>
          <div className="services-grid">
            {services.map((s, i) => (
              <div className="service-card" key={i}>
                <div className="service-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <span className="service-tag">{s.tag}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
