'use client';

import { useEffect, useId, useRef, useState } from 'react';

export const RECAPTCHA_SITE_KEY = '6LfKYD0uAAAAALs-RY1-V3Xyj2abDTqilS2V3fEH';

let scriptPromise = null;

function loadRecaptcha() {
  if (typeof window === 'undefined') {
    return Promise.resolve();
  }

  if (window.grecaptcha && window.grecaptcha.render) {
    return Promise.resolve();
  }

  if (scriptPromise) {
    return scriptPromise;
  }

  scriptPromise = new Promise((resolve, reject) => {
    const finish = () => {
      const wait = () => {
        if (window.grecaptcha && window.grecaptcha.render) {
          resolve();
          return;
        }
        setTimeout(wait, 50);
      };
      wait();
    };

    if (document.getElementById('recaptcha-script')) {
      finish();
      return;
    }

    window.onRecaptchaApiLoad = finish;
    const script = document.createElement('script');
    script.id = 'recaptcha-script';
    script.src = 'https://www.google.com/recaptcha/api.js?onload=onRecaptchaApiLoad&render=explicit';
    script.async = true;
    script.defer = true;
    script.onerror = () => reject(new Error('Failed to load reCAPTCHA'));
    document.body.appendChild(script);
  });

  return scriptPromise;
}

export function useSpamProtection() {
  const captchaRef = useRef(null);
  const widgetId = useRef(null);
  const [honeypot, setHoneypot] = useState('');

  useEffect(() => {
    let cancelled = false;

    loadRecaptcha()
      .then(() => {
        if (cancelled || !captchaRef.current || widgetId.current !== null) {
          return;
        }
        widgetId.current = window.grecaptcha.render(captchaRef.current, {
          sitekey: RECAPTCHA_SITE_KEY,
        });
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  const getCaptchaToken = () => {
    if (typeof window === 'undefined' || !window.grecaptcha || widgetId.current === null) {
      return '';
    }
    return window.grecaptcha.getResponse(widgetId.current) || '';
  };

  const resetCaptcha = () => {
    if (typeof window !== 'undefined' && window.grecaptcha && widgetId.current !== null) {
      window.grecaptcha.reset(widgetId.current);
    }
  };

  return { captchaRef, honeypot, setHoneypot, getCaptchaToken, resetCaptcha };
}

export function SpamFields({ captchaRef, honeypot, setHoneypot, error }) {
  const fieldId = useId();

  return (
    <div className="col-lg-12 col-md-12" style={{ marginBottom: '15px' }}>
      <div
        style={{
          position: 'absolute',
          left: '-10000px',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
        }}
        aria-hidden="true"
      >
        <label htmlFor={fieldId}>Company website</label>
        <input
          id={fieldId}
          type="text"
          name="honeypot"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>
      <div ref={captchaRef} />
      {error ? <div className="error">{error}</div> : null}
    </div>
  );
}
