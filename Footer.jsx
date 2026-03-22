import { Helmet } from 'react-helmet-async';

const cases = [
  { title: 'חנות אופנה אונליין', desc: 'הגדלת ROAS מ-2x ל-7x תוך 3 חודשים עם Dynamic Product Ads מותאמים.', roas: '7x', leads: '2,400', cost: '-58%' },
  { title: 'סטארטאפ B2B SaaS', desc: 'הורדת עלות ליד מ-₪180 ל-₪45 עם אסטרטגיית Lookalike מתקדמת.', roas: '4.2x', leads: '890', cost: '-75%' },
  { title: 'רשת מסעדות', desc: 'גיוס 15,000 לקוחות חדשים בחודש עם קמפיין מקומי ממוקד.', roas: '5.5x', leads: '15K', cost: '-40%' },
  { title: 'אפליקציית פיטנס', desc: '50,000 התקנות בחודש הראשון עם עלות ממוצעת של ₪3.20 להתקנה.', roas: '6x', leads: '50K', cost: '-62%' },
];

export default function CasesPage() {
  return (
    <>
      <Helmet>
        <title>קייס סטאדי | הצלחות הפרסום שלנו בפייסבוק</title>
        <meta name="description" content="תוצאות אמיתיות מקמפיינים אמיתיים. ראו איך הפכנו תקציבי פרסום להכנסות מוכחות." />
        <link rel="canonical" href="https://fbpro.co.il/cases" />
      </Helmet>
      <div style={{ paddingTop: 72 }}>
        <div className="section">
          <h1 className="section-title" style={{ fontSize: 48 }}>קייס סטאדי</h1>
          <p className="section-subtitle">תוצאות אמיתיות מקמפיינים אמיתיים</p>
          <div className="cases-grid">
            {cases.map((c, i) => (
              <div className="case-card" key={i}>
                <div className="case-img">📊</div>
                <div className="case-body">
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  <div className="case-metrics">
                    <div className="case-metric"><div className="case-metric-val">{c.roas}</div><div className="case-metric-label">ROAS</div></div>
                    <div className="case-metric"><div className="case-metric-val">{c.leads}</div><div className="case-metric-label">לידים</div></div>
                    <div className="case-metric"><div className="case-metric-val">{c.cost}</div><div className="case-metric-label">עלות ליד</div></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
