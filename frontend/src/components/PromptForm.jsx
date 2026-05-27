import { useMemo, useState } from 'react';
import { z } from 'zod';

const PromptSchema = z.object({
  prompt: z.string().min(5, 'Prompt must have at least 5 characters.'),
  targetLanguage: z.enum(['en', 'es', 'fr', 'de']),
});

const defaultForm = {
  prompt: '',
  targetLanguage: 'en',
};

const EXAMPLE_PROMPTS = [
  {
    prompt: 'Summarize the latest campaign results and provide recommendations for next quarter.',
    language: 'en',
    label: 'Campaign Analysis (EN)',
  },
  {
    prompt: 'Analiza el rendimiento del producto y proporciona sugerencias de mejora.',
    language: 'es',
    label: 'Product Performance (ES)',
  },
  {
    prompt: 'Décrivez les tendances du marché et les opportunités de croissance.',
    language: 'fr',
    label: 'Market Trends (FR)',
  },
  {
    prompt: 'Erklären Sie die Kundenabwanderungsraten und mögliche Lösungen.',
    language: 'de',
    label: 'Customer Churn (DE)',
  },
  {
    prompt: 'What are the key metrics to monitor for business growth this year?',
    language: 'en',
    label: 'Key Metrics (EN)',
  },
  {
    prompt: 'Hi',
    language: 'en',
    label: 'Too Short (triggers clarification)',
  },
];

function PromptForm({ onSubmit, loading }) {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  const validation = useMemo(() => {
    const result = PromptSchema.safeParse(form);
    return {
      valid: result.success,
      issues: result.success ? {} : result.error.flatten().fieldErrors,
    };
  }, [form]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function loadExample(example) {
    setForm({
      prompt: example.prompt,
      targetLanguage: example.language,
    });
    setErrors({});
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const result = PromptSchema.safeParse(form);
    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
      return;
    }
    setErrors({});
    await onSubmit(result.data);
  }

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <h2>Prompt Submission</h2>
      
      <div style={{ marginBottom: 16 }}>
        <label style={{ display: 'block', marginBottom: 8, fontSize: '0.9rem', fontWeight: 600 }}>
          Try an example:
        </label>
        <div style={{ display: 'grid', gap: 6, gridTemplateColumns: '1fr' }}>
          {EXAMPLE_PROMPTS.map((example) => (
            <button
              key={example.label}
              type="button"
              onClick={() => loadExample(example)}
              style={{
                padding: '8px 12px',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
                background: '#f9fafb',
                cursor: 'pointer',
                fontSize: '0.85rem',
                textAlign: 'left',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#e5e7eb';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#f9fafb';
              }}
            >
              {example.label}
            </button>
          ))}
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="prompt">Prompt</label>
        <textarea
          id="prompt"
          name="prompt"
          rows="4"
          className="input-field"
          value={form.prompt}
          onChange={handleChange}
          placeholder="Summarize the latest campaign results..."
        />
        {errors.prompt && <div className="small-text">{errors.prompt[0]}</div>}
      </div>

      <div className="form-row">
        <label htmlFor="targetLanguage">Target Language</label>
        <select
          id="targetLanguage"
          name="targetLanguage"
          className="select-field"
          value={form.targetLanguage}
          onChange={handleChange}
        >
          <option value="en">English</option>
          <option value="es">Spanish</option>
          <option value="fr">French</option>
          <option value="de">German</option>
        </select>
      </div>

      <button className="button-primary" type="submit" disabled={!validation.valid || loading}>
        {loading ? 'Sending…' : 'Send Prompt'}
      </button>

      {errors.targetLanguage && <div className="small-text">{errors.targetLanguage[0]}</div>}
    </form>
  );
}

export default PromptForm;
