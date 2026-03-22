import { Helmet } from 'react-helmet-async';

const services = [
  { icon: '🎯', title: 'ניהול קמפיינים', desc: 'ניהול מקצה לקצה של קמפיינים בפייסבוק. מאסטרטגיה, דרך הקמה, אופטימיזציה ועד דיווח.', price: 'החל מ-₪3,000/חודש' },
  { icon: '🎨', title: 'עיצוב מודעות', desc: 'עיצוב מודעות פרמיום שעוצרות את הגלילה. וידאו, תמונות, קרוסלות ופורמטים מתקדמים.', price: 'החל מ-₪500/מודעה' },
  { icon: '📊', title: 'אנליטיקה ודוחות', desc: 'דאשבורדים מותאמים אישית, ניתוח מעמיק של ביצועים ותובנות אסטרטגיות שוטפות.', price: 'כלול בכל חבילה' },
  { icon: '🔄', title: 'ריטרגטינג מתקדם', desc: 'מערכות ריטרגטינג חכמות שמחזירות גולשים והופכות אותם ללקוחות משלמים.', price: 'החל מ-₪2,000/חודש' },
  { icon: '🧪', title: 'בדיקות A/B', desc: 'בדיקות מתמידות של מודעות, קהלים ודפי נחיתה לשיפור ביצועים מתמיד.', price: 'כלול בכל חבילה' },
  { icon: '📱', title: 'קמפיינים לאפליקציות', desc: 'התקנות אפליקציה, אירועי in-app ואסטרטגיית גדילה לאפליקציות ניידות.', price: 'החל מ-₪4,000/חודש' },
  { icon: '🛒', title: 'קמפיינים ל-eCommerce', desc: 'קטלוגים דינמיים, Dynamic Product Ads ואופטימיזציית ROAS לחנויות אונליין.', price: 'החל מ-₪3,500/חודש' },
  { icon: '💼', title: 'ייעוץ אסטרטגי', desc: 'ייעוץ אסטרטגי מקיף לנוכחות דיגיטלית מנצחת בפייסבוק ואינסטגרם.', price: '₪800/שעה' },
];

export default function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>שירותי פרסום בפייסבוק | קמפיינים, ניהול מודעות, אסטרטגיה</title>
        <meta name="description" content="שירותי פרסום מתקדמים בפייסבוק: ניהול קמפיינים, יצירת מודעות, אופטימיזציה, ריטרגטינג ועוד." />
        <link rel="canonical" href="https://fbpro.co.il/services" />
      </Helmet>
      <div style={{ paddingTop: 72 }}>
        <div className="section">
          <h1 className="section-title" style={{ fontSize: 48 }}>השירותים שלנו</h1>
          <p className="section-subtitle">פתרונות פרסום מקצה לקצה בפייסבוק ואינסטגרם. הכל תחת קורת גג אחת.</p>
          <div className="services-grid">
            {services.map((s, i) => (
              <div className="service-card" key={i}>
                <div style={{ fontSize: 36, marginBottom: 16 }}>{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div style={{ marginTop: 16, color: 'var(--gold)', fontWeight: 700, fontSize: 14 }}>{s.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
