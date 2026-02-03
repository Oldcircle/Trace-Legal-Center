import React, { useEffect } from 'react';
import { APP_NAME, COMPANY_NAME, SUPPORT_EMAIL, LAST_UPDATED, COUNTRY } from '../constants';

const TermsOfService: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <article className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-600 prose-li:marker:text-slate-400">
      <h1 className="text-3xl sm:text-4xl mb-2">Terms of Service</h1>
      <div className="text-sm text-slate-500 mb-8 font-mono">
        Last updated: {LAST_UPDATED}
      </div>

      <p className="lead text-lg text-slate-600 mb-6">
        These Terms of Service ("Terms") govern your use of {APP_NAME} (the "App") and related services (collectively, the "Services") provided by {COMPANY_NAME} ("we", "us", "our"). By using the Services, you agree to these Terms.
      </p>

      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-6 text-amber-900">
        <p className="font-bold">If you do not agree, do not use the Services.</p>
      </div>

      <h2 className="text-2xl mt-8 mb-4">1. Eligibility</h2>
      <p>
        You must be at least 13 years old (or the minimum legal age in your jurisdiction) to use the Services.
      </p>

      <h2 className="text-2xl mt-8 mb-4">2. Your Account</h2>
      <p>
        You are responsible for maintaining the confidentiality of your account and for all activities that occur under your account.
      </p>

      <h2 className="text-2xl mt-8 mb-4">3. User Content</h2>
      <p>
        You retain ownership of content you submit to the App ("User Content"). You grant us a limited license to host, store, and display your User Content solely to operate and provide the Services.
      </p>
      <p>
        You are responsible for your User Content and you agree not to upload or create content that is illegal, harmful, or violates others’ rights.
      </p>

      <h2 className="text-2xl mt-8 mb-4">4. Subscriptions, Trials, and Payments</h2>
      
      <h3 className="text-xl mt-6 mb-3 font-semibold">4.1 In-App Purchases</h3>
      <p>
        Subscriptions are offered through Apple’s In-App Purchase system. Prices may vary by country and are shown in the App before purchase.
      </p>

      <h3 className="text-xl mt-6 mb-3 font-semibold">4.2 Auto-Renewal</h3>
      <p>
        Subscriptions automatically renew unless you cancel at least 24 hours before the end of the current billing period. Your Apple ID account will be charged for renewal within 24 hours prior to the end of the current period.
      </p>

      <h3 className="text-xl mt-6 mb-3 font-semibold">4.3 Free Trials (if offered)</h3>
      <p>
        If a free trial is offered, it will automatically convert to a paid subscription unless canceled at least 24 hours before the trial ends. Any unused portion of a free trial may be forfeited when you purchase a subscription, if applicable.
      </p>

      <h3 className="text-xl mt-6 mb-3 font-semibold">4.4 Manage and Cancel</h3>
      <p>You can manage or cancel your subscription in your Apple ID account settings:</p>
      <p className="bg-slate-100 p-2 rounded inline-block font-mono text-sm">Settings → Apple ID → Subscriptions (iOS)</p>

      <h3 className="text-xl mt-6 mb-3 font-semibold">4.5 Refunds</h3>
      <p>
        Refund requests are handled by Apple, not {APP_NAME}. You can request a refund through Apple’s support channels.
      </p>

      <h2 className="text-2xl mt-8 mb-4">5. Pro Features and Feature Gating</h2>
      <p>
        Certain features may require an active subscription ("Pro Features"). We may change the features included in subscription tiers from time to time.
      </p>

      <h2 className="text-2xl mt-8 mb-4">6. Acceptable Use</h2>
      <p>You agree not to:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Use the Services for illegal purposes</li>
        <li>Interfere with the operation of the Services</li>
        <li>Attempt to access non-public areas or systems</li>
        <li>Reverse engineer or misuse the Services except as permitted by law</li>
      </ul>

      <h2 className="text-2xl mt-8 mb-4">7. Intellectual Property</h2>
      <p>
        The App, including its design, trademarks, and software, is owned by us and protected by intellectual property laws. You may not copy, modify, distribute, sell, or lease any part of the Services unless we give you written permission.
      </p>

      <h2 className="text-2xl mt-8 mb-4">8. Health / Wellness Disclaimer</h2>
      <div className="bg-red-50 border-l-4 border-red-400 p-4 text-red-900">
        <p>
          The App provides tools for personal reflection and wellness tracking. It is <strong>not</strong> a medical device and does <strong>not</strong> provide medical advice, diagnosis, or treatment. If you have concerns about your physical or mental health, please consult a qualified healthcare professional.
        </p>
      </div>

      <h2 className="text-2xl mt-8 mb-4">9. User Responsibility</h2>
      <p>
        You are responsible for the accuracy of the information you enter and for how you interpret any insights, summaries, or reports generated by the App.
      </p>

      <h2 className="text-2xl mt-8 mb-4">10. Disclaimer</h2>
      <p className="uppercase font-semibold text-slate-700 text-sm tracking-wide">
        The Services are provided "AS IS" and "AS AVAILABLE" without warranties of any kind. We do not guarantee that the Services will be uninterrupted or error-free.
      </p>

      <h2 className="text-2xl mt-8 mb-4">11. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by law, we are not liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or data, arising from your use of the Services.
      </p>
      <p>
        In any case, our total liability for all claims relating to the Services will not exceed the amount you paid to us for the subscription in the 12 months prior to the event giving rise to the claim, or USD $50 if you have not paid anything, whichever is greater.
      </p>

      <h2 className="text-2xl mt-8 mb-4">12. Termination</h2>
      <p>
        We may suspend or terminate your access to the Services if you violate these Terms. You may stop using the Services at any time.
      </p>

      <h2 className="text-2xl mt-8 mb-4">13. Changes to These Terms</h2>
      <p>
        We may update these Terms from time to time. We will update the "Last updated" date above and may provide additional notice if required.
      </p>

      <h2 className="text-2xl mt-8 mb-4">14. Governing Law</h2>
      <p>
        These Terms are governed by the laws of {COUNTRY}, without regard to conflict of law principles.
      </p>

      <h2 className="text-2xl mt-8 mb-4">15. Contact</h2>
      <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
        <p className="mb-1"><strong>Support email:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
        <p className="mb-0"><strong>Developer:</strong> {COMPANY_NAME}</p>
      </div>
    </article>
  );
};

export default TermsOfService;