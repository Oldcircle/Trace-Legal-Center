import React, { useEffect } from 'react';
import { APP_NAME, COMPANY_NAME, SUPPORT_EMAIL, LAST_UPDATED, COUNTRY } from '../constants';

const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <article className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:tracking-tight prose-a:text-blue-600 prose-li:marker:text-slate-400">
      <h1 className="text-3xl sm:text-4xl mb-2">Privacy Policy</h1>
      <div className="text-sm text-slate-500 mb-8 font-mono">
        Last updated: {LAST_UPDATED}<br/>
        Effective date: {LAST_UPDATED}
      </div>

      <p className="lead text-lg text-slate-600 mb-6">
        This Privacy Policy explains how <strong>{APP_NAME}</strong> ("we", "us", "our") collects, uses, and shares information when you use our mobile application (the "App") and related services (collectively, the "Services").
      </p>

      <p>
        If you have questions, contact us at: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>

      <h2 className="text-2xl mt-8 mb-4">1. Information We Collect</h2>

      <h3 className="text-xl mt-6 mb-3 font-semibold">1.1 Information You Provide</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>Account information:</strong> If you sign in (e.g., Sign in with Apple), we may collect identifiers such as an email address (if provided) and a unique user identifier.
        </li>
        <li>
          <strong>User content:</strong> Information you choose to enter into the App, including:
          <ul className="list-circle pl-5 mt-2 space-y-1 text-slate-600">
            <li>Journal entries, notes, reflections</li>
            <li>Mood/emotion data (e.g., mood scores, emotional tags)</li>
            <li>Lifestyle or wellness-related information you record (if any)</li>
            <li>Custom tags, settings, and preferences</li>
          </ul>
        </li>
      </ul>

      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-4 text-blue-900 text-sm">
        <strong>Important:</strong> The items above may be considered <em>sensitive</em> depending on your jurisdiction (e.g., "health data" or "special category data" under certain laws).
      </div>

      <h3 className="text-xl mt-6 mb-3 font-semibold">1.2 Information Collected Automatically</h3>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>Device and app information:</strong> Device model, operating system version, language, time zone, app version, and basic diagnostic information.
        </li>
        <li>
          <strong>Usage data:</strong> Interactions with the App, feature usage, and performance metrics.
        </li>
      </ul>

      <h3 className="text-xl mt-6 mb-3 font-semibold">1.3 Purchases and Subscription Information</h3>
      <p>
        Subscriptions are processed by Apple via <strong>In-App Purchase</strong>. We do <strong>not</strong> receive your full payment details. Apple may provide limited subscription status information so we can enable subscribed features.
      </p>

      <h2 className="text-2xl mt-8 mb-4">2. How We Use Your Information</h2>
      <p>We use information to:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Provide and maintain the Services (including syncing your content if you enable cloud features)</li>
        <li>Personalize your experience (e.g., summaries, insights, trends based on your entries)</li>
        <li>Process and restore subscriptions</li>
        <li>Provide support and respond to requests</li>
        <li>Improve reliability, security, and performance</li>
        <li>Comply with legal obligations and enforce our Terms</li>
      </ul>

      <h2 className="text-2xl mt-8 mb-4">3. Sensitive Information (Mood / Journal / Wellness Data)</h2>
      <p>We treat mood/emotion and journal content as sensitive.</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>We use this data <strong>only</strong> to provide the core features you request (e.g., tracking, insights, reports).</li>
        <li>We do <strong>not</strong> use your journal content to serve third-party ads.</li>
        <li>We do <strong>not</strong> sell your sensitive information.</li>
      </ul>

      <h3 className="text-xl mt-6 mb-3 font-semibold">3.1 Your Choices</h3>
      <p>You can:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>Edit or delete entries within the App.</li>
        <li>Request deletion of your account and associated content by contacting <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</li>
      </ul>

      <h2 className="text-2xl mt-8 mb-4">4. Legal Bases for Processing (for EEA/UK users)</h2>
      <p>If you are in the EEA/UK, we process personal data based on:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li><strong>Contract:</strong> To provide the Services you requested.</li>
        <li><strong>Legitimate interests:</strong> To secure and improve the Services.</li>
        <li><strong>Consent:</strong> Where required, especially for processing sensitive data or optional analytics.</li>
      </ul>
      <p className="mt-2 text-sm text-slate-600">You may withdraw consent at any time where processing is based on consent.</p>

      <h2 className="text-2xl mt-8 mb-4">5. How We Share Your Information</h2>
      <p>We do not sell your personal information. We may share information:</p>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>Service providers:</strong> Trusted vendors that help operate the Services (e.g., hosting, analytics). They may access data only to provide services for us and must protect it.
        </li>
        <li>
          <strong>Legal reasons:</strong> To comply with law or valid legal process.
        </li>
        <li>
          <strong>Business transfers:</strong> In connection with a merger/acquisition (with notice where required).
        </li>
      </ul>

      <h2 className="text-2xl mt-8 mb-4">6. Data Storage, Security, and Encryption</h2>
      <p>
        We use reasonable safeguards designed to protect your information. This may include access controls and encryption in transit. However, no method of transmission or storage is 100% secure.
      </p>

      <h2 className="text-2xl mt-8 mb-4">7. Data Retention</h2>
      <p>
        We retain information as long as needed to provide the Services and for legitimate business purposes (e.g., compliance, dispute resolution). You can request deletion at any time.
      </p>

      <h2 className="text-2xl mt-8 mb-4">8. Your Rights</h2>
      <p>
        Depending on your location, you may have rights to access, correct, delete, or export your data, and to object to certain processing. Contact <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> to exercise these rights.
      </p>

      <h2 className="text-2xl mt-8 mb-4">9. International Transfers</h2>
      <p>
        Your information may be processed in countries other than your own ({COUNTRY}), where data protection laws may differ.
      </p>

      <h2 className="text-2xl mt-8 mb-4">10. Children’s Privacy</h2>
      <p>
        The Services are not intended for children under 13 (or the minimum age required by your jurisdiction). We do not knowingly collect personal information from children.
      </p>

      <h2 className="text-2xl mt-8 mb-4">11. Third-Party Services</h2>
      <p>
        The App may use third-party services (e.g., backend hosting, authentication, analytics). These services process data according to their own policies.
      </p>
      
      {/* 
        EDIT THIS SECTION BASED ON YOUR ACTUAL TECH STACK 
        If you don't use Supabase or Analytics, remove the list items.
      */}
      <div className="bg-slate-50 p-4 rounded border border-slate-200 text-sm">
        <p className="font-semibold mb-2">Examples of services we may use:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li><strong>Supabase:</strong> For authentication, database, and hosting.</li>
          <li><strong>Analytics Providers:</strong> (e.g., TelemetryDeck, PostHog, or Firebase) for aggregated usage data.</li>
        </ul>
      </div>

      <h2 className="text-2xl mt-8 mb-4">12. Changes to This Policy</h2>
      <p>
        We may update this policy from time to time. We will update the "Last updated" date above.
      </p>

      <h2 className="text-2xl mt-8 mb-4">13. Contact Us</h2>
      <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
        <p className="mb-1"><strong>Support:</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a></p>
        <p className="mb-1"><strong>Developer:</strong> {COMPANY_NAME}</p>
        <p className="mb-0"><strong>Location:</strong> {COUNTRY}</p>
      </div>
    </article>
  );
};

export default PrivacyPolicy;