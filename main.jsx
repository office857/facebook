:root {
  --bg-primary: #0a0a0f;
  --bg-secondary: #12121a;
  --bg-card: #1a1a28;
  --bg-elevated: #222236;
  --border: #2a2a3e;
  --border-light: #3a3a52;
  --text-primary: #f0f0f5;
  --text-secondary: #9999aa;
  --text-muted: #666680;
  --accent: #1877F2;
  --accent-hover: #1565d8;
  --accent-light: rgba(24,119,242,0.15);
  --gold: #d4a853;
  --gold-light: rgba(212,168,83,0.15);
  --success: #00c853;
  --warning: #ffa726;
  --error: #ef5350;
  --gradient-hero: linear-gradient(135deg, #0a0a1a 0%, #0f1a3a 50%, #1a0a2e 100%);
  --gradient-card: linear-gradient(145deg, #1a1a28 0%, #15152a 100%);
  --gradient-accent: linear-gradient(135deg, #1877F2 0%, #0a4da8 100%);
  --shadow-lg: 0 20px 60px rgba(0,0,0,0.5);
  --shadow-card: 0 4px 24px rgba(0,0,0,0.3);
  --radius: 12px;
  --radius-sm: 8px;
  --radius-lg: 20px;
}

* { margin: 0; padding: 0; box-sizing: border-box; }

body, #root {
  font-family: 'Heebo', sans-serif;
  background: var(--bg-primary);
  color: var(--text-primary);
  direction: rtl;
  min-height: 100vh;
  overflow-x: hidden;
}

a { color: inherit; text-decoration: none; }

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg-secondary); }
::-webkit-scrollbar-thumb { background: var(--border-light); border-radius: 3px; }

.notification-toast {
  position: fixed; top: 80px; left: 50%; transform: translateX(-50%); z-index: 300;
  background: var(--bg-card); border: 1px solid var(--accent); border-radius: var(--radius-sm);
  padding: 12px 24px; font-size: 14px; font-weight: 600; box-shadow: var(--shadow-lg);
  display: flex; align-items: center; gap: 8px;
}

.btn-primary {
  background: var(--gradient-accent); color: white; border: none;
  padding: 16px 40px; border-radius: var(--radius); font-size: 17px;
  font-weight: 700; cursor: pointer; transition: all 0.3s;
  font-family: 'Heebo', sans-serif; display: inline-flex; align-items: center; gap: 8px;
}
.btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(24,119,242,0.5); }
.btn-outline {
  background: transparent; color: var(--text-primary); border: 2px solid var(--border-light);
  padding: 14px 36px; border-radius: var(--radius); font-size: 17px;
  font-weight: 600; cursor: pointer; transition: all 0.3s; font-family: 'Heebo', sans-serif;
  display: inline-flex; align-items: center; gap: 8px;
}
.btn-outline:hover { border-color: var(--gold); color: var(--gold); }

.status-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 600; }
.status-published { background: rgba(0,200,83,0.15); color: var(--success); }
.status-draft { background: rgba(255,167,38,0.15); color: var(--warning); }

.action-btn { background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 6px; border-radius: 6px; transition: all 0.2s; }
.action-btn:hover { color: var(--text-primary); background: var(--bg-elevated); }

.role-badge { display: inline-block; padding: 3px 10px; border-radius: 12px; font-size: 11px; font-weight: 700; }
.role-admin { background: rgba(239,83,80,0.15); color: var(--error); }
.role-editor { background: rgba(24,119,242,0.15); color: var(--accent); }
.role-author { background: rgba(0,200,83,0.15); color: var(--success); }
.role-viewer { background: rgba(153,153,170,0.15); color: var(--text-muted); }

.login-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.8); display: flex; align-items: center; justify-content: center; z-index: 200; backdrop-filter: blur(10px); }
.login-box { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 48px; width: 420px; max-width: 90vw; text-align: center; }
.login-box h2 { font-size: 28px; font-weight: 800; margin-bottom: 8px; }
.login-box p { color: var(--text-secondary); margin-bottom: 32px; font-size: 14px; }
.login-field { margin-bottom: 16px; text-align: right; }
.login-field input { width: 100%; background: var(--bg-primary); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 14px 16px; color: var(--text-primary); font-size: 15px; font-family: 'Heebo', sans-serif; direction: rtl; }
.login-field input:focus { outline: none; border-color: var(--accent); }
.login-btn { width: 100%; background: var(--gradient-accent); color: white; border: none; padding: 14px; border-radius: var(--radius-sm); font-size: 16px; font-weight: 700; cursor: pointer; font-family: 'Heebo', sans-serif; margin-top: 8px; transition: all 0.2s; }
.login-btn:hover { box-shadow: 0 4px 20px rgba(24,119,242,0.4); }

@media (max-width: 768px) {
  .nav-links { display: none !important; }
  .mobile-menu-btn { display: block !important; }
  .admin-sidebar { display: none !important; }
  .editor-container { grid-template-columns: 1fr !important; }
  .builder-layout { grid-template-columns: 1fr !important; }
  .dash-grid { grid-template-columns: repeat(2, 1fr) !important; }
  .services-grid, .cases-grid, .blog-grid { grid-template-columns: 1fr !important; }
  .contact-grid { grid-template-columns: 1fr !important; }
  .footer-inner { grid-template-columns: 1fr 1fr !important; }
}
