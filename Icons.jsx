.editor-container { display: grid; grid-template-columns: 1fr 340px; gap: 24px; }
.editor-main { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px; }
.editor-sidebar-panel { display: flex; flex-direction: column; gap: 16px; }
.panel-box { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; }
.panel-header {
  padding: 14px 18px; font-size: 14px; font-weight: 700;
  background: var(--bg-elevated); border-bottom: 1px solid var(--border);
  display: flex; align-items: center; gap: 8px;
}
.panel-body { padding: 18px; }
.panel-field { margin-bottom: 16px; }
.panel-field label { display: block; font-size: 12px; font-weight: 600; color: var(--text-muted); margin-bottom: 6px; }
.panel-input {
  width: 100%; background: var(--bg-primary); border: 1px solid var(--border);
  border-radius: var(--radius-sm); padding: 10px 12px; color: var(--text-primary);
  font-size: 13px; font-family: 'Heebo', sans-serif; direction: rtl;
}
.panel-input:focus { outline: none; border-color: var(--accent); }
textarea.panel-input { min-height: 80px; resize: vertical; }

.seo-score {
  width: 60px; height: 60px; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  font-size: 20px; font-weight: 800; margin: 0 auto 16px;
}
.seo-score.good { background: rgba(0,200,83,0.15); color: var(--success); border: 3px solid var(--success); }
.seo-score.ok { background: rgba(255,167,38,0.15); color: var(--warning); border: 3px solid var(--warning); }
.seo-score.bad { background: rgba(239,83,80,0.15); color: var(--error); border: 3px solid var(--error); }
.seo-check { display: flex; align-items: flex-start; gap: 10px; padding: 8px 0; font-size: 13px; line-height: 1.5; }
.seo-check-icon { flex-shrink: 0; margin-top: 2px; }
.seo-check-icon.success { color: var(--success); }
.seo-check-icon.warning { color: var(--warning); }
.seo-check-icon.error { color: var(--error); }

.snippet-preview {
  background: var(--bg-primary); border: 1px solid var(--border);
  border-radius: var(--radius-sm); padding: 16px; margin-top: 12px;
}
.snippet-url { font-size: 12px; color: var(--success); margin-bottom: 4px; direction: ltr; text-align: left; }
.snippet-title { font-size: 16px; color: #8ab4f8; margin-bottom: 4px; font-weight: 600; }
.snippet-desc { font-size: 13px; color: var(--text-secondary); line-height: 1.5; }

.classic-toolbar {
  display: flex; flex-wrap: wrap; gap: 4px; padding: 12px;
  background: var(--bg-elevated); border: 1px solid var(--border);
  border-radius: var(--radius-sm) var(--radius-sm) 0 0;
}
.classic-toolbar button {
  background: none; border: 1px solid transparent; color: var(--text-secondary);
  padding: 6px 10px; border-radius: 4px; cursor: pointer; font-size: 13px;
  font-weight: 600; font-family: 'Heebo', sans-serif; transition: all 0.2s;
}
.classic-toolbar button:hover { background: var(--bg-card); color: var(--text-primary); border-color: var(--border); }
.classic-editor-body {
  background: var(--bg-card); border: 1px solid var(--border);
  border-top: none; border-radius: 0 0 var(--radius-sm) var(--radius-sm);
  padding: 24px; min-height: 400px; font-size: 15px; line-height: 1.8;
  color: var(--text-primary); direction: rtl;
}
.classic-editor-body:focus { outline: none; }
.classic-editor-body h1 { font-size: 32px; margin: 16px 0; font-weight: 800; }
.classic-editor-body h2 { font-size: 26px; margin: 14px 0; font-weight: 700; }
.classic-editor-body h3 { font-size: 22px; margin: 12px 0; font-weight: 700; }

.code-editor {
  background: #0d1117; border: 1px solid var(--border); border-radius: var(--radius);
  padding: 20px; font-family: 'Courier New', monospace; font-size: 13px;
  color: #e6edf3; min-height: 400px; direction: ltr; text-align: left;
  line-height: 1.6; white-space: pre-wrap; word-break: break-all; width: 100%;
  resize: vertical;
}
.code-editor:focus { outline: none; border-color: var(--accent); }
.code-tabs { display: flex; gap: 0; margin-bottom: 0; flex-wrap: wrap; }
.code-tab {
  padding: 10px 20px; background: var(--bg-elevated); border: 1px solid var(--border);
  border-bottom: none; border-radius: var(--radius-sm) var(--radius-sm) 0 0;
  color: var(--text-muted); cursor: pointer; font-size: 13px; font-weight: 600;
  font-family: 'Heebo', sans-serif;
}
.code-tab.active { background: #0d1117; color: var(--accent); }
