import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Clipboard,
  Code2,
  Database,
  Download,
  Eye,
  FileJson,
  FileText,
  Lightbulb,
  LoaderCircle,
  Megaphone,
  PenLine,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Upload,
  WandSparkles,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import {
  CATEGORIES,
  EMPTY_DATA,
  FieldId,
  getCategory,
  MODEL_OPTIONS,
  PromptData,
} from './data';
import { buildPrompt, copyText, downloadFile, getQualityChecks } from './prompt';

const STORAGE_KEY = 'magic-prompt:draft:v1';
const MODE_KEY = 'magic-prompt:mode:v1';

type Mode = 'quick' | 'advanced';
type PreviewMode = 'full' | 'concise';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  marketing: Megaphone,
  research: Search,
  coding: Code2,
  writing: PenLine,
  data: Database,
  custom: SlidersHorizontal,
};

function loadDraft(): PromptData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return EMPTY_DATA;
    const parsed = JSON.parse(saved);
    return { ...EMPTY_DATA, ...(parsed.data ?? parsed) };
  } catch {
    return EMPTY_DATA;
  }
}

function loadMode(): Mode {
  try {
    return localStorage.getItem(MODE_KEY) === 'advanced' ? 'advanced' : 'quick';
  } catch {
    return 'quick';
  }
}

interface SuggestFieldProps {
  id: FieldId;
  label: string;
  hint?: string;
  value: string;
  placeholder?: string;
  suggestions: string[];
  required?: boolean;
  multiline?: boolean;
  rows?: number;
  onChange: (value: string) => void;
}

function SuggestField({ id, label, hint, value, placeholder, suggestions, required, multiline = true, rows = 3, onChange }: SuggestFieldProps) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const addSuggestion = (suggestion: string) => {
    const separator = value.trim() ? (multiline ? '\n' : '; ') : '';
    onChange(`${value.trimEnd()}${separator}${suggestion}`);
    setOpen(false);
  };

  return (
    <div className={`field ${open ? 'field-open' : ''}`} ref={wrapperRef}>
      <div className="field-label-row">
        <label htmlFor={`field-${id}`}>
          {label}
          {required && <span className="required" aria-label="required">*</span>}
        </label>
        {hint && <span className="field-hint">{hint}</span>}
      </div>
      <div className="input-shell">
        {multiline ? (
          <textarea
            id={`field-${id}`}
            value={value}
            rows={rows}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
            aria-describedby={hint ? `hint-${id}` : undefined}
          />
        ) : (
          <input
            id={`field-${id}`}
            value={value}
            placeholder={placeholder}
            onChange={(event) => onChange(event.target.value)}
          />
        )}
        <button
          type="button"
          className="suggest-button"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls={`suggestions-${id}`}
          aria-label={`Suggest ${label.toLowerCase()}`}
        >
          <WandSparkles size={14} />
          <span>Suggest</span>
        </button>
      </div>
      {open && (
        <div className="suggestions" id={`suggestions-${id}`} role="dialog" aria-label={`${label} suggestions`}>
          <div className="suggestions-header">
            <div>
              <Lightbulb size={15} />
              <strong>Quick suggestions</strong>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close suggestions">
              <X size={15} />
            </button>
          </div>
          <div className="suggestion-list">
            {suggestions.map((suggestion, index) => (
              <button type="button" key={`${id}-${index}`} onClick={() => addSuggestion(suggestion)}>
                <span>{suggestion}</span>
                <span className="suggestion-add">Add <ArrowRight size={13} /></span>
              </button>
            ))}
          </div>
          <p>Suggestions add to your answer—they never overwrite it.</p>
        </div>
      )}
    </div>
  );
}

function SectionTitle({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="section-title">
      <span>{number}</span>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 2800);
    return () => window.clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="toast" role="status">
      <CheckCircle2 size={18} />
      <span>{message}</span>
      <button type="button" onClick={onClose} aria-label="Dismiss notification"><X size={15} /></button>
    </div>
  );
}

export default function App() {
  const [data, setData] = useState<PromptData>(loadDraft);
  const [mode, setMode] = useState<Mode>(loadMode);
  const [previewMode, setPreviewMode] = useState<PreviewMode>('full');
  const [toast, setToast] = useState('');
  const [saving, setSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const category = getCategory(data.category);

  useEffect(() => {
    setSaving(true);
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        localStorage.setItem(MODE_KEY, mode);
      } catch {
        // The app remains usable when storage is unavailable.
      }
      setSaving(false);
    }, 450);
    return () => window.clearTimeout(timer);
  }, [data, mode]);

  const prompt = useMemo(
    () => data.goal.trim() ? buildPrompt(data, previewMode === 'concise') : '',
    [data, previewMode],
  );
  const checks = useMemo(() => getQualityChecks(data), [data]);
  const passedChecks = checks.filter((check) => check.passed).length;
  const wordCount = prompt ? prompt.trim().split(/\s+/).length : 0;
  const selectedModel = MODEL_OPTIONS.find((model) => model.id === data.model) ?? MODEL_OPTIONS[0];

  const updateField = (field: keyof PromptData, value: string) => {
    setData((current) => ({ ...current, [field]: value }));
  };

  const notify = (message: string) => setToast(message);

  const loadExample = () => {
    setData((current) => ({
      ...current,
      ...category.example,
      category: current.category,
    }));
    notify(`${category.label} example loaded`);
  };

  const resetAll = () => {
    if (!window.confirm('Clear this prompt and start again? Your current draft will be removed.')) return;
    setData({ ...EMPTY_DATA, category: data.category, model: data.model });
    notify('Started a fresh prompt');
  };

  const handleCopy = async () => {
    if (!prompt) return;
    try {
      await copyText(prompt);
      notify('Prompt copied to clipboard');
    } catch {
      notify('Copy failed — select the prompt and copy it manually');
    }
  };

  const downloadPrompt = () => {
    if (!prompt) return;
    downloadFile(`magic-prompt-${data.category}.md`, prompt, 'text/markdown;charset=utf-8');
    notify('Prompt downloaded');
  };

  const exportJson = () => {
    const payload = {
      app: 'Magic Prompt',
      version: 1,
      exportedAt: new Date().toISOString(),
      data,
    };
    downloadFile('magic-prompt-draft.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
    notify('Editable draft exported');
  };

  const importJson = async (file?: File) => {
    if (!file) return;
    if (file.size > 1024 * 1024) {
      notify('That file is too large to be a Magic Prompt draft');
      return;
    }
    try {
      const parsed = JSON.parse(await file.text());
      const imported = parsed.data ?? parsed;
      if (!CATEGORIES.some((item) => item.id === imported.category)) throw new Error('Invalid category');
      setData({ ...EMPTY_DATA, ...imported });
      notify('Draft imported successfully');
    } catch {
      notify('This does not look like a valid Magic Prompt draft');
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const focusField = (field: keyof PromptData, advanced?: boolean) => {
    if (advanced) setMode('advanced');
    window.setTimeout(() => {
      const element = document.getElementById(`field-${field}`);
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => element?.focus(), 300);
    }, advanced ? 80 : 0);
  };

  const fieldProps = (field: FieldId) => ({
    id: field,
    value: data[field],
    placeholder: category.placeholders[field],
    suggestions: category.suggestions[field],
    onChange: (value: string) => updateField(field, value),
  });

  return (
    <div className="app">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#" aria-label="Magic Prompt home">
            <span className="brand-mark"><Sparkles size={20} strokeWidth={2.2} /></span>
            <span>magic prompt</span>
            <span className="beta-badge">BETA</span>
          </a>
          <div className="header-meta">
            <span className="local-pill"><ShieldCheck size={15} /> Private by default</span>
            <span className="free-pill"><Zap size={14} /> 100% free</span>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="eyebrow"><Sparkles size={14} /> NO API KEY · NO SIGN-UP · NO COST</div>
          <h1>Turn a rough idea into a<br className="desktop-break" /> <span>remarkable prompt.</span></h1>
          <p>Answer a few smart questions. Get a structured, model-ready prompt in seconds—without sending your ideas to a server.</p>
          <div className="hero-proof">
            <span><Check size={14} /> No account needed</span>
            <span><Check size={14} /> Saved in your browser</span>
            <span><Check size={14} /> Works with any AI</span>
          </div>
        </section>

        <section className="builder" aria-label="Prompt builder">
          <div className="builder-toolbar">
            <div className="builder-title">
              <span className="builder-icon"><WandSparkles size={19} /></span>
              <div>
                <strong>Prompt builder</strong>
                <span className="save-state">
                  {saving ? <><LoaderCircle className="spin" size={12} /> Saving…</> : <><Check size={12} /> Saved locally</>}
                </span>
              </div>
            </div>
            <div className="toolbar-actions">
              <div className="mode-switch" aria-label="Builder mode">
                <button type="button" className={mode === 'quick' ? 'active' : ''} onClick={() => setMode('quick')}>Quick</button>
                <button type="button" className={mode === 'advanced' ? 'active' : ''} onClick={() => setMode('advanced')}>
                  Advanced <SlidersHorizontal size={13} />
                </button>
              </div>
              <button type="button" className="button button-ghost example-button" onClick={loadExample}>
                <Lightbulb size={15} /> Load example
              </button>
              <button type="button" className="icon-button" onClick={resetAll} aria-label="Reset prompt" title="Reset prompt">
                <RotateCcw size={16} />
              </button>
            </div>
          </div>

          <div className="builder-grid">
            <div className="form-panel">
              <section className="form-section">
                <SectionTitle number="01" title="What are we making?" description="Choose a starting point. Your answers stay put if you switch." />
                <div className="category-grid">
                  {CATEGORIES.map((item) => {
                    const Icon = CATEGORY_ICONS[item.id];
                    return (
                      <button
                        type="button"
                        key={item.id}
                        className={`category-card ${data.category === item.id ? 'selected' : ''}`}
                        onClick={() => updateField('category', item.id)}
                        aria-pressed={data.category === item.id}
                        title={item.description}
                      >
                        <span className="category-icon"><Icon size={18} /></span>
                        <span>{item.label}</span>
                        {data.category === item.id && <span className="category-check"><Check size={12} /></span>}
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="form-section">
                <SectionTitle number="02" title="Give it direction" description="Use Suggest whenever you are unsure what to write." />
                <div className="fields-stack">
                  <SuggestField {...fieldProps('goal')} label="Goal" hint="Required" required rows={3} />
                  <SuggestField {...fieldProps('context')} label="Context & source material" hint="Facts, notes, links, examples" rows={4} />
                  <SuggestField {...fieldProps('requirements')} label="Requirements & constraints" hint="Scope, limits, rules" rows={3} />
                  <SuggestField {...fieldProps('output')} label="Desired output" hint="Format, sections, length" rows={3} />
                </div>
              </section>

              {mode === 'advanced' && (
                <section className="form-section advanced-section">
                  <SectionTitle number="03" title="Fine-tune the instructions" description="Optional controls for a more tailored result." />
                  <div className="fields-stack">
                    <SuggestField {...fieldProps('role')} label="Role" hint="A perspective, not magic" multiline={false} />
                    <SuggestField {...fieldProps('audience')} label="Audience" hint="Who will use the result?" multiline={false} />
                    <SuggestField {...fieldProps('procedure')} label="Procedure" hint="One step per line" rows={4} />
                    <SuggestField {...fieldProps('tone')} label="Tone & language" multiline={false} />
                    <SuggestField {...fieldProps('quality')} label="Quality criteria" hint="Your acceptance test" rows={3} />
                  </div>
                </section>
              )}

              <section className="form-section model-section">
                <SectionTitle number={mode === 'advanced' ? '04' : '03'} title="Choose a format" description="Formatting only—Magic Prompt never contacts a model." />
                <div className="model-select-wrap">
                  <select
                    aria-label="Target AI model"
                    value={data.model}
                    onChange={(event) => updateField('model', event.target.value)}
                  >
                    {MODEL_OPTIONS.map((model) => <option key={model.id} value={model.id}>{model.label}</option>)}
                  </select>
                  <ChevronDown size={17} />
                </div>
                <p className="model-note"><Sparkles size={13} /> {selectedModel.note}. Model names describe formatting, not tested performance.</p>
              </section>
            </div>

            <div className="preview-column">
              <div className="preview-sticky">
                <section className="preview-card">
                  <div className="preview-topline">
                    <div className="preview-status"><span className="status-dot" /> Live prompt</div>
                    <div className="preview-tabs" aria-label="Prompt length">
                      <button type="button" className={previewMode === 'full' ? 'active' : ''} onClick={() => setPreviewMode('full')}>Full</button>
                      <button type="button" className={previewMode === 'concise' ? 'active' : ''} onClick={() => setPreviewMode('concise')}>Concise</button>
                    </div>
                  </div>
                  <div className="preview-heading">
                    <div>
                      <span className="preview-kicker">YOUR {category.shortLabel.toUpperCase()} PROMPT</span>
                      <h2>{data.goal.trim() ? 'Ready to make some magic.' : 'Your prompt will appear here.'}</h2>
                    </div>
                    <span className="preview-icon"><FileText size={20} /></span>
                  </div>

                  {prompt ? (
                    <div className="prompt-output" tabIndex={0} aria-label="Generated prompt">
                      <pre>{prompt}</pre>
                    </div>
                  ) : (
                    <div className="empty-preview">
                      <div className="empty-orbit"><WandSparkles size={27} /></div>
                      <h3>Start with your goal</h3>
                      <p>Write a rough idea or load the {category.label.toLowerCase()} example. We’ll turn it into a structured prompt as you type.</p>
                      <button type="button" onClick={loadExample}>Try the example <ArrowRight size={15} /></button>
                      <div className="empty-skeleton" aria-hidden="true">
                        <span /><span /><span /><span />
                      </div>
                    </div>
                  )}

                  <div className="preview-actions">
                    <button type="button" className="copy-button" onClick={handleCopy} disabled={!prompt}>
                      <Clipboard size={16} /> Copy prompt
                    </button>
                    <button type="button" className="download-button" onClick={downloadPrompt} disabled={!prompt} aria-label="Download prompt as Markdown" title="Download Markdown">
                      <Download size={17} />
                    </button>
                  </div>
                  <div className="preview-meta">
                    <span>{wordCount} words · {prompt.length} characters</span>
                    <span><Eye size={12} /> {previewMode === 'full' ? 'Detailed' : 'Condensed'}</span>
                  </div>
                </section>

                <section className="quality-card">
                  <div className="quality-header">
                    <div>
                      <span className="quality-kicker">TRANSPARENT CHECKLIST</span>
                      <h3>Prompt essentials</h3>
                    </div>
                    <div className="quality-count" aria-label={`${passedChecks} of ${checks.length} essentials complete`}>
                      <strong>{passedChecks}</strong><span>/{checks.length}</span>
                    </div>
                  </div>
                  <div className="quality-progress"><span style={{ width: `${(passedChecks / checks.length) * 100}%` }} /></div>
                  <div className="quality-list">
                    {checks.map((check) => (
                      <button type="button" key={check.id} onClick={() => focusField(check.field, check.advanced)} className={check.passed ? 'passed' : ''}>
                        {check.passed ? <CheckCircle2 size={17} /> : <CircleAlert size={17} />}
                        <span><strong>{check.label}</strong><small>{check.detail}</small></span>
                        {!check.passed && <ArrowRight size={14} />}
                      </button>
                    ))}
                  </div>
                  <p className="quality-footnote">A checklist, not a scientific score. Testing the prompt is still the best quality check.</p>
                </section>

                <div className="draft-actions">
                  <button type="button" onClick={exportJson}><FileJson size={15} /> Export draft</button>
                  <button type="button" onClick={() => fileInputRef.current?.click()}><Upload size={15} /> Import</button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={(event) => importJson(event.target.files?.[0])}
                    hidden
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="benefits">
          <div><span><ShieldCheck size={20} /></span><div><h3>Private by design</h3><p>Your draft never leaves this browser unless you export it.</p></div></div>
          <div><span><Zap size={20} /></span><div><h3>No API. No bill.</h3><p>Smart templates and checks run locally, so the core tool stays free.</p></div></div>
          <div><span><Sparkles size={20} /></span><div><h3>Structure that travels</h3><p>Copy your prompt into the AI tool you already use.</p></div></div>
        </section>
      </main>

      <footer>
        <div className="footer-brand"><Sparkles size={15} /> magic prompt</div>
        <p>Better input. Better starting points. Still worth testing.</p>
        <span>Built for humans with ideas.</span>
      </footer>

      {toast && <Toast message={toast} onClose={() => setToast('')} />}
    </div>
  );
}