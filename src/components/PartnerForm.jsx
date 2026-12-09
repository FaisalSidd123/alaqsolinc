import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import siteConfig from '../content/site.json';
import { trackEvent } from '../utils/analytics';

const WORK_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getUtmParams() {
  if (typeof window === 'undefined') {
    return { utm_source: '', utm_medium: '', utm_campaign: '' };
  }
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || ''
  };
}

export function PartnerForm({ variant = 'full', prefillMessage = '' }) {
  const navigate = useNavigate();
  const isFull = variant === 'full';

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState(() => ({
    companyName: '',
    contactName: '',
    title: '',
    workEmail: '',
    phone: '',
    website: '',
    brands: '',
    roleType: 'Brand owner',
    hasMap: 'Yes',
    onAmazon: 'Yes',
    message: prefillMessage || '',
    honeypot: '',
    ...getUtmParams()
  }));

  const step1Done = Boolean(form.companyName.trim() && form.contactName.trim() && WORK_EMAIL_REGEX.test(form.workEmail.trim()));
  const step2Done = Boolean(form.brands.trim());
  const step3Started = Boolean(form.message.trim() || step2Done);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validate = () => {
    const next = {};
    if (!form.companyName.trim()) {
      next.companyName = 'Enter your company name.';
    }
    if (!form.contactName.trim()) {
      next.contactName = 'Enter your full name.';
    }
    if (!WORK_EMAIL_REGEX.test(form.workEmail.trim())) {
      next.workEmail = 'Enter a work email, like name@company.com.';
    }
    if (!form.brands.trim()) {
      next.brands = isFull
        ? 'Enter your brand names or product categories.'
        : 'Enter the brand or product lines you represent.';
    }
    if (isFull && form.website.trim() && !/^https?:\/\/|^[\w.-]+\.[a-z]{2,}/i.test(form.website.trim())) {
      next.website = 'Enter a valid website address, like company.com.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (form.honeypot) {
      navigate('/thank-you');
      return;
    }

    if (!validate()) {
      return;
    }

    setSubmitting(true);
    const source = isFull ? 'partner' : 'suppliers';
    const fields = { ...form };
    delete fields.honeypot;
    const { formEndpoint, web3formsAccessKey } = siteConfig.company.integrations;
    const payload = {
      access_key: web3formsAccessKey,
      subject: `${isFull ? 'New brand partner inquiry' : 'New supplier inquiry'}: ${form.companyName.trim()}`,
      from_name: 'alaqsolutioninc.com website',
      replyto: form.workEmail.trim(),
      form: isFull ? 'Become a Brand Partner (/partner)' : 'Wholesale Partner Information (/suppliers)',
      ...fields,
      submittedAt: new Date().toISOString()
    };

    try {
      const res = await fetch(formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok || result.success === false) {
        throw new Error(result.message || 'Form endpoint returned an error.');
      }

      if (isFull) {
        trackEvent('partner_inquiry_submitted', { role_type: form.roleType });
      } else {
        trackEvent('supplier_inquiry_submitted', {
          utm_source: form.utm_source || '(direct)',
          utm_campaign: form.utm_campaign || '(none)'
        });
      }

      navigate('/thank-you', { state: { source, company: form.companyName } });
    } catch {
      setSubmitError(
        `Submission failed. Email ${siteConfig.company.email} directly and our team will reply promptly.`
      );
      setSubmitting(false);
    }
  };

  if (!isFull) {
    return (
      <form onSubmit={handleSubmit} noValidate>
        <input
          type="text"
          name="company_website_fax"
          tabIndex={-1}
          autoComplete="off"
          className="honeypot"
          aria-hidden="true"
          value={form.honeypot}
          onChange={(e) => updateField('honeypot', e.target.value)}
        />
        <input type="hidden" name="source" value="suppliers" />
        <input type="hidden" name="utm_source" value={form.utm_source} />
        <input type="hidden" name="utm_medium" value={form.utm_medium} />
        <input type="hidden" name="utm_campaign" value={form.utm_campaign} />

        <div className="form-grid-2">
          <div className="field">
            <label htmlFor="sup-name" className="field__label">
              Your name*
            </label>
            <input
              id="sup-name"
              type="text"
              className="field__input"
              value={form.contactName}
              onChange={(e) => updateField('contactName', e.target.value)}
              aria-invalid={Boolean(errors.contactName)}
              required
            />
            {errors.contactName && <span className="field__error">{errors.contactName}</span>}
          </div>

          <div className="field">
            <label htmlFor="sup-company" className="field__label">
              Company*
            </label>
            <input
              id="sup-company"
              type="text"
              className="field__input"
              value={form.companyName}
              onChange={(e) => updateField('companyName', e.target.value)}
              aria-invalid={Boolean(errors.companyName)}
              required
            />
            {errors.companyName && <span className="field__error">{errors.companyName}</span>}
          </div>

          <div className="field">
            <label htmlFor="sup-email" className="field__label">
              Work email*
            </label>
            <input
              id="sup-email"
              type="email"
              className="field__input"
              value={form.workEmail}
              onChange={(e) => updateField('workEmail', e.target.value)}
              aria-invalid={Boolean(errors.workEmail)}
              required
            />
            {errors.workEmail && <span className="field__error">{errors.workEmail}</span>}
          </div>

          <div className="field">
            <label htmlFor="sup-brands" className="field__label">
              Brands / product lines*
            </label>
            <input
              id="sup-brands"
              type="text"
              className="field__input"
              value={form.brands}
              onChange={(e) => updateField('brands', e.target.value)}
              aria-invalid={Boolean(errors.brands)}
              required
            />
            {errors.brands && <span className="field__error">{errors.brands}</span>}
          </div>

          <div className="field field--full">
            <label htmlFor="sup-message" className="field__label">
              Message
            </label>
            <textarea
              id="sup-message"
              rows={3}
              className="field__textarea"
              value={form.message}
              onChange={(e) => updateField('message', e.target.value)}
            />
          </div>
        </div>

        {submitError && (
          <p className="field__error" role="alert" style={{ marginTop: '16px' }}>
            {submitError}
          </p>
        )}

        <div style={{ marginTop: '28px' }}>
          <button type="submit" className="btn btn--primary" disabled={submitting}>
            {submitting && <span className="btn-spinner" aria-hidden="true" />}
            <span>{submitting ? 'Sending inquiry...' : 'Send inquiry'}</span>
          </button>
        </div>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="partner-progress-rail" aria-label="Form progress">
        <div className={`partner-progress-step ${step1Done ? 'is-complete' : 'is-active'}`}>
          1. About you
        </div>
        <div className={`partner-progress-step ${step2Done ? 'is-complete' : step1Done ? 'is-active' : ''}`}>
          2. Your brand
        </div>
        <div className={`partner-progress-step ${step3Started && step2Done ? 'is-active' : ''}`}>
          3. Amazon and pricing
        </div>
      </div>

      <input
        type="text"
        name="company_website_fax"
        tabIndex={-1}
        autoComplete="off"
        className="honeypot"
        aria-hidden="true"
        value={form.honeypot}
        onChange={(e) => updateField('honeypot', e.target.value)}
      />

      <input type="hidden" name="utm_source" value={form.utm_source} />
      <input type="hidden" name="utm_medium" value={form.utm_medium} />
      <input type="hidden" name="utm_campaign" value={form.utm_campaign} />

      <fieldset className="form-fieldset">
        <legend className="form-fieldset__legend">About you</legend>
        <div className="form-grid-2">
          <div className="field">
            <label htmlFor="p-company" className="field__label">
              Company name*
            </label>
            <input
              id="p-company"
              type="text"
              autoComplete="organization"
              className="field__input"
              value={form.companyName}
              onChange={(e) => updateField('companyName', e.target.value)}
              aria-invalid={Boolean(errors.companyName)}
              required
            />
            {errors.companyName && <span className="field__error">{errors.companyName}</span>}
          </div>

          <div className="field">
            <label htmlFor="p-contact" className="field__label">
              Contact name*
            </label>
            <input
              id="p-contact"
              type="text"
              autoComplete="name"
              className="field__input"
              value={form.contactName}
              onChange={(e) => updateField('contactName', e.target.value)}
              aria-invalid={Boolean(errors.contactName)}
              required
            />
            {errors.contactName && <span className="field__error">{errors.contactName}</span>}
          </div>

          <div className="field">
            <label htmlFor="p-title" className="field__label">
              Title
            </label>
            <input
              id="p-title"
              type="text"
              autoComplete="organization-title"
              className="field__input"
              value={form.title}
              onChange={(e) => updateField('title', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="p-email" className="field__label">
              Work email*
            </label>
            <input
              id="p-email"
              type="email"
              autoComplete="email"
              className="field__input"
              value={form.workEmail}
              onChange={(e) => updateField('workEmail', e.target.value)}
              aria-invalid={Boolean(errors.workEmail)}
              required
            />
            {errors.workEmail && <span className="field__error">{errors.workEmail}</span>}
          </div>

          <div className="field">
            <label htmlFor="p-phone" className="field__label">
              Phone
            </label>
            <input
              id="p-phone"
              type="tel"
              autoComplete="tel"
              className="field__input"
              value={form.phone}
              onChange={(e) => updateField('phone', e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="p-website" className="field__label">
              Website
            </label>
            <input
              id="p-website"
              type="url"
              autoComplete="url"
              className="field__input"
              placeholder="https://"
              value={form.website}
              onChange={(e) => updateField('website', e.target.value)}
              aria-invalid={Boolean(errors.website)}
            />
            {errors.website && <span className="field__error">{errors.website}</span>}
          </div>
        </div>
      </fieldset>

      <fieldset className="form-fieldset">
        <legend className="form-fieldset__legend">Your brand</legend>
        <div className="form-grid-2">
          <div className="field field--full">
            <label htmlFor="p-brands" className="field__label">
              Brand(s) / product categories*
            </label>
            <input
              id="p-brands"
              type="text"
              className="field__input"
              value={form.brands}
              onChange={(e) => updateField('brands', e.target.value)}
              aria-invalid={Boolean(errors.brands)}
              required
            />
            {errors.brands && <span className="field__error">{errors.brands}</span>}
          </div>

          <div className="field field--full">
            <span className="field__label" id="role-group-label">
              You are a*
            </span>
            <div className="segmented-control" role="group" aria-labelledby="role-group-label">
              {['Brand owner', 'Distributor', 'Manufacturer'].map((role) => (
                <button
                  key={role}
                  type="button"
                  className="segmented-control__btn"
                  aria-pressed={form.roleType === role}
                  onClick={() => updateField('roleType', role)}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>
      </fieldset>

      <fieldset className="form-fieldset">
        <legend className="form-fieldset__legend">Amazon and pricing</legend>
        <div className="form-grid-2">
          <div className="field">
            <span className="field__label" id="map-toggle-label">
              Do you have a MAP policy?
            </span>
            <div className="segmented-control" role="group" aria-labelledby="map-toggle-label">
              {['Yes', 'No'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className="segmented-control__btn"
                  aria-pressed={form.hasMap === opt}
                  onClick={() => updateField('hasMap', opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <span className="field__label" id="amazon-toggle-label">
              Currently sold on Amazon?
            </span>
            <div className="segmented-control" role="group" aria-labelledby="amazon-toggle-label">
              {['Yes', 'No'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className="segmented-control__btn"
                  aria-pressed={form.onAmazon === opt}
                  onClick={() => updateField('onAmazon', opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="field field--full">
            <label htmlFor="p-message" className="field__label">
              Message
            </label>
            <textarea
              id="p-message"
              rows={4}
              className="field__textarea"
              value={form.message}
              onChange={(e) => updateField('message', e.target.value)}
            />
          </div>
        </div>
      </fieldset>

      {submitError && (
        <p className="field__error" role="alert" style={{ marginBottom: '20px' }}>
          {submitError}
        </p>
      )}

      <button type="submit" className="btn btn--primary" disabled={submitting}>
        {submitting && <span className="btn-spinner" aria-hidden="true" />}
        <span>{submitting ? 'Sending partner inquiry...' : 'Send partner inquiry'}</span>
      </button>
    </form>
  );
}
