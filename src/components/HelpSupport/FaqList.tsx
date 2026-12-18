/**
 * Every Help & Support question, pre-rendered. `data-tabs` lists the tabs a
 * question appears under and `data-category` its filter chip; Questions.astro's script
 * filters by hiding rows; the default tab (For Pet Parents) is pre-rendered. Answers are string expressions because the answer
 * style is `white-space: pre-wrap` and their line breaks must survive the
 * HTML compression Astro applies to static text.
 */
export default function FaqList() {
  return (
    <>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="accountAccess"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What happens if my account is restricted by Pawfront?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'If your account is restricted, you may temporarily lose access to certain features such as receiving bookings, messaging, or payouts. Restrictions are applied in line with Pawfront’s policies to ensure safety and compliance.\n\nYou will be informed of the reason, and where applicable, steps to resolve the issue.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="accountAccess"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>I didn’t receive an OTP email. What should I do?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'The verification email usually arrives in a few seconds. Check your spam folder or request another OTP email.'}
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="accountAccess"
        data-tabs="parents partner"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I reset my password or regain access to my account?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can reset your password in Settings > Security > Reset Password. Click the following link to directly reset your password.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How does profile verification work and how long does it take?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Your profile is instantly activated upon completion of your registration journey. However, for your verifified tick to appear on your profile, we required 7 working days to review and validate your uploaded identity proof.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="accountAccess"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What documents do I need to verify my account (ID, business proof, certificates)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Registered businesses are required to upload their company registration certificate issued by the respective governmental authority. Freelance merchants are required to upload their government approved identity cards. See the below table to learn more.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I upload my experience documents or certificates to my profile?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can upload your Experience Documents or certificates under Settings → Identity. \n\nClick the following link to directly view or update your Experience Documents.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="accountPrivacy"
        data-tabs="parents partner"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I deactivate or delete my account?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can deactivate your Pawfront Partner account in Settings > Security > Deactivate Account. Click the following link to go to Settings.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="parents partner"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I change my phone number, email, or contact details?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can change your phone number, email or contact details under Settings > Identity. Click the following link to directly view or update your identity details.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="accountPrivacy"
        data-tabs="parents partner"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I change the app language?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'You can change the app language in Settings > Accessability > Change language.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="accountPrivacy"
        data-tabs="parents partner"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>I’m not receiving push notifications—how do I fix it?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Push notifications for Pawfront are controlled through your phone’s system settings, not within the app.\n\niOS: Go to Settings → Notifications → Pawfront Partner and ensure Allow Notifications is enabled.\nAndroid: Go to Settings → Apps → Pawfront Partner → Notifications and make sure notifications are turned on.\n\nAlso check that Do Not Disturb / Focus Mode is disabled and that the app is updated to the latest version. If you still don’t receive notifications, try restarting your phone or reinstalling the app.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="appTechnicalIssues"
        data-tabs="parents partner"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I report a bug to Pawfront?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can report a bug to Pawfront under Settings > Helpline > Create a ticket. Click the following link to directly report a bug to Pawfront.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="appTechnicalIssues"
        data-tabs="parents partner"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I update the app to the latest version?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'To update the app to the latest version go to your app store and update the app.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I contact Pawfront Support?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'You can contact Pawfront support under Settings > Helpline > Create a Ticket.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What does the blue tick next to a profile mean?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'The blue tick means that the user has provided a valid government issues identity proof and Pawfront recognised this to be a verified user.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="accountPrivacy"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Why does Pawfront require location / GPS to use the app?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront requires location access to ensure safety, service verification, and platform integrity. GPS data helps confirm that services are carried out as agreed, supports evidence collection, and assists in resolving disputes.\n\nIt also helps improve matching, service accuracy, and overall quality, ensuring a safer and more reliable experience for both pets and users.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="privacy"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How does Pawfront handle law-enforcement or government data requests?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront only responds to valid and legally binding requests from law enforcement or government authorities. All requests are carefully reviewed to ensure they comply with applicable laws, Pawfront’s policies, and user privacy protections.\n\nRequests must typically include formal legal process (e.g., court orders or equivalent)\nEach request is evaluated case-by-case for validity and scope\nData is only shared when legally required and limited to what is necessary\nIn rare emergency situations involving immediate risk of harm, limited data may be shared without prior legal process\n\nWhere permitted, Pawfront may notify affected users about such requests.\n\nPawfront ensures all disclosures comply with GDPR and the Swiss Federal Act on Data Protection (FADP) while prioritising both user safety and privacy.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="privacy" data-tabs="parents partner">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I manage app notifications?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'TBD'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="privacy"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How can I download my data (bookings, earnings, reports)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'TBD'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="privacy"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What data does Pawfront collect?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'TBD'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="privacy"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How is my data stored and protected?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'TBD'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="bookingsScheduling"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I start a job?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Open the Job Details page. Tap "Start Job" at the bottom of the page. Enter the OTP provided by the Customer. The job is in-progress.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="bookingsScheduling"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I complete a job?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'To complete the job, go to the Job Details page. At the bottom of the page, perform the "Swipe to Complete Job" action. On the next page, you will be asked to upload a picture of the pet owner with the pet as evidence that you completed the job. Take a picture and submit to complete the job.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="bookingsScheduling"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What should I do if I receive duplicate requests or enquiries I can’t accept?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'You should decline duplicate requests or enquiries from the same client.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I handle customer no shows?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You must start the job in your Pawfront Partner app on time to prove that you were there as per the agreement with the customer to provide the service. If the customer does not appear for the job until the job completion time, then the job will be marked as Customer no show upon the service completion time.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I handle customer late arrival for a service?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You must start the job in your Pawfront Partner app on time to prove that you were there as per the agreement with the customer to provide the service. To start the job you will need to enter the OTP provided by the customer. The OTP input field will be open 2 hours after the service completion time. In case the customer arrives late, you can ask them for the OTP, enter it in your app and provide the service as planned. The customer is not penalised for late arrival or late pet drop-off.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I handle customer late pet pick-up after the service?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'For Day Care and night stay services, you can choose to define the hourly rate for late pet pick-ups by customers. If you have defined late pick up charges in your services, then the customer will be charged the extra hourly rate for the late pick up until 12 midnight of that calendar day.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="bookingsScheduling"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I receive job requests and respond (accept / decline)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You will receive new job requests from customers in your home page and your jobs inbox. You can click on any job to review the details, chat or meet with the customer if required and accept or decline the job within 24 hours. The job will be automatically declined if you do not accept it within 24 hours from receiving it.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="bookingsScheduling"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How long do I have to respond before a request expires?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'You have 24 hours before a job request expires. The job request is automatically declined upon expiry.'}
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="workingHoursTimeOff"
        data-tabs="partner"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I set my working hours on Pawfront Partner?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes, you can define your work hours during your registration journey. You can choose one of the following options:\n\nA. Fully flexible: You can choose to be open 24x7 and receive jobs at any time during the week.\nB: Fixed working hours: You can set exactly when you work during a week including buffer time between jobs e.g. lunch break.\n\nAdditional to your regular working hours, you can also add your time-off when your business will be shut e.g. christmas break, holidays, etc. You will not receive job requests during this period.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="workingHoursTimeOff"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I set my organisation&#x27;s working hours on Pawfront Pro?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "Yes, you can define your organisation's work hours during your registration journey. You can choose one of the following options:\n\nA. Fully flexible: You can choose to be open 24x7 and receive jobs at any time during the week.\nB: Fixed working hours: You can set exactly when you work during a week including buffer time between jobs e.g. lunch break.\n\nAdditional to your regular working hours, you can also add your time-off when your business will be shut e.g. christmas break, holidays, etc. You will not receive job requests during this period.\n\nAdditionally, you can also define your staff members' working hours, which would have to be within the overall working hours of the company."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="workingHoursTimeOff"
        data-tabs="partner"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I set my working hours and weekly availability?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can define your weekly working hours while registering for Pawfront Partner app.\n\nAfter registration, you can, at any time modify your weekly working hours.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="workingHoursTimeOff"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I set my organisation&#x27;s working hours and weekly availability?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "The admin can define the organisation's weekly working hours while registering for the Pawfront Pro platform. Only the admin has the right to modify the organisation's weekly working hours.\n\nAfter registration, the admin can, at any time modify the organisation's weekly working hours."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="workingHoursTimeOff"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I set my staff working hours and weekly availability?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "The admin can define the staff members' weekly working hours while adding a staff member to the Pawfront Pro platform. The staff will not be able to modify these weekly working hours.\n\nThe admin can, at any time modify any staff member's weekly working hours."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="workingHoursTimeOff"
        data-tabs="partner"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I block specific dates or time off?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes, you can block specific dates or time off. On the home page, tap on the working hours button and you will arrive on the Working Hours page. At the bottom of the page, you can add your time-off.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="workingHoursTimeOff"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I block specific dates or time off for my organisation?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes, you can block specific dates or time off for your organisation. In the settings, tap on the working hours button and you will arrive on the Working Hours page. In the Working Hours page, you can add the time-off applicable to your entire organisation.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="workingHoursTimeOff"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I block specific dates or time off for my staff?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Each staff is allocated a budget of days off that they can take during the year. The staff can take their days off by adding their days off in the Working Hours page.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="workingCapacity"
        data-tabs="partner"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I set and manage my capacity (max concurrent pets / jobs) in a single slot?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You set your capacity during the registration process, and you can update it anytime in your settings.\n\nPawfront Partner: Go to Settings → Service Management → Pets Served. You can define how many appointments you can handle per time slot (up to 4 per slot).\n\nKeeping your capacity updated ensures accurate availability and helps avoid overbooking.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="bookingsScheduling"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I manage overlapping bookings and prevent conflicts?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'Pawfront does not allow overlapping bookings.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="bookingsScheduling"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I prevent last-minute bookings by requiring clients to book a certain amount of time in advance?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'No, Pawfront does not yet offer this feature. However, you can always decline last minute booking requests.'}
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="workingHoursTimeOff"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I set different availability per service type?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes, Pawfront allows you to set a different working hours per service your organisation offers. The admin can set the working hours per service while registering for Pawfront Pro. Post registration, the admin can modify the working hours per service under Settings> Services Management > Service.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="bookingsScheduling"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I sync my calendar with Google/Apple/iCal?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'Pawfront does not yet offer syncing of your Pawfront Agenda with Google / Apple / iCal.'}
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="bookingsScheduling"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I view booking details from the Agenda?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "Just tap on a job in your Agenda and you will see the Job Details page. To go back to the Agenda, tap on the 'Back' button on the Job Details page."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="cancellationsModifications"
        data-tabs="parents partner"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I modify a booking (dates, services, pets, add-ons)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "To modify a booking, open the job details page. At the bottom of the page you have the button to \"Manage Booking\". Tap 'Manage Booking'. You will get an option to modify your booking. Tap the button to 'Modify Your Booking'. Click the below button to see your open bookings."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="workingCapacity"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I set and manage my organisation&#x27;s capacity (max concurrent pets / jobs) in a single slot?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You set your capacity during the registration process, and you can update it anytime in your settings.\n\nPawfront Pro: Go to Settings → Service Management and define the number of staff per service, which determines your capacity.\n\nKeeping your capacity updated ensures accurate availability and helps avoid overbooking.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What if a customer / provider attempts fraud?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront takes fraud and misuse of the platform very seriously. If fraudulent activity is detected or reported, Pawfront may investigate the case using platform records and evidence.\n\nThis may result in account restrictions, suspension, or permanent removal, along with reversal of transactions where applicable. Serious cases may be escalated to relevant authorities where required by law.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="bookingsScheduling"
        data-tabs="parents"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I schedule a meet &amp; greet or consultation with a provider?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'TBD'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="bookingsScheduling"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I create a booking on behalf of a Pawfront customer (partner-initiated booking)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'TBD'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="bookingsScheduling"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What is the booking lifecycle (requested → confirmed → in progress → completed)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'TBD'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="cancellationsModifications"
        data-tabs="partner"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I modify my cancellation policy for my pet services?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You select your cancellation policy during the registration process. After registration, you can update it anytime by going to:\n\nSettings → Service Management → Cancellation Policy\n\nAny changes will apply only to future bookings and will not affect existing bookings.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="cancellationsModifications"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I modify my cancellation policy for my pet services?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "The admin selects your organisation's cancellation policy for each service offered during the registration process. After registration, only the admin can update it anytime by going to:\n\nSettings → Service Management → Cancellation Policy\n\nAny changes will apply only to future bookings and will not affect existing bookings."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="cancellationsModifications"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What happens if the customer cancels last minute?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'If a customer cancels after the free cancellation period, they will not be eligible for a refund, and the booking amount will be retained as per the selected cancellation policy.\n\nYour payout will be processed according to Pawfront’s payout and challenge window terms.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="cancellationsModifications"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What happens if I cancel a confirmed booking?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'If you cancel a confirmed booking, your cancellation and modification policy will apply.\n\nDuring the free cancellation period, both you and the customer may cancel without charges, and the customer will receive a full refund.\nAfter the free cancellation period, if you cancel, the customer will still receive a full refund.\nFrequent or last-minute cancellations may negatively impact your reliability, visibility, and future booking opportunities on Pawfront.\n\nPlease refer to your selected cancellation policy (24h, 48h, or 72h) for specific timelines and conditions.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="cancellationsModifications"
        data-tabs="parents"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What happens if I cancel a confirmed booking?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'If you cancel a confirmed booking, your cancellation policy will apply.\n\nDuring the free cancellation period, you can cancel and receive a full (100%) refund\nAfter the free cancellation period, cancellations are non-refundable\nIn case of a no-show, the full booking amount will be charged\n\nPlease refer to the selected cancellation policy (24h, 48h, or 72h) for specific timelines and conditions.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="cancellationsModifications"
        data-tabs="parents"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What happens if the provider cancels last minute?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'If a provider cancels a confirmed booking, you will receive a full (100%) refund, regardless of when the cancellation occurs.\n\nHowever, last-minute cancellations may cause inconvenience, and Pawfront may take such behaviour into account when assessing the provider’s reliability and visibility on the platform.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="cancellationsModifications"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I reschedule instead of cancelling?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes. You can send a booking modification request to the customer via Pawfront to reschedule the service. The booking will be updated once the customer accepts the request.\n\nIf the customer declines the modification request, the booking will be automatically cancelled.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="cancellationsModifications"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What if I have an emergency and cannot fulfil a booking?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'If you are unable to fulfil a booking due to an emergency, inform the pet parent immediately and communicate clearly through Pawfront. You may also send a booking modification request to reschedule the service, if appropriate.\n\nIf cancellation is necessary, do so as soon as possible so the customer can make alternative arrangements. Frequent or last-minute cancellations may affect your reliability and visibility on the platform.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="cancellationsModifications"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Does Pawfront publish cancellation reliability metrics?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront may use factors such as cancellation behaviour and reliability as part of its internal ranking and performance systems. Cancellation rates are tracked as a key performance metric and can affect visibility and trust.\n\nPawfront may display certain reliability indicators (such as ratings or overall performance signals), but not all internal metrics are necessarily shown publicly.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="cancellationsModifications"
        data-tabs="parents"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I cancel or reschedule a booking?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "Ofcourse! We know plans can change. You can cancel or rebook your bookings according to the provider's Booking Cancellation & Modification Policy."
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="communication" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I call providers directly?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'If you call the providers using your telecom operator, then the provider will be able to see your telephone number.'}
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="privacy" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Is my phone number shared with providers?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Your contact details (incl. phone number, email address and address) is not shared with Providers, even when you chat with them via the Pawfront chat.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="communication" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I share photos/videos/files with the provider?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'Pawfront currently does not offer sharing media via the Pawfront chat.'}</p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="communication" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I message providers in-app?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{"Go to the provider's profile and tap message at the bottom of the screen."}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communication"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I contact the customer before confirming a booking?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "The customer will be notified upon you confirming the job request. However, you can also message the customer directly, by visiting the customer profile and tapping 'Message'."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communication"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I call customers directly?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'You can call customers only if they have shared their telephone number with you.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communication"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I share photos/videos/files with customers?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'Pawfront chat does not yet offer sharing media (photos, videos, files) with Customers.'}
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="communication" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I share photos/videos/files with providers?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'Pawfront chat does not yet offer sharing media (photos, videos, files) with Providers.'}
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communication"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I message customers in-app?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {"You message customers from the chat module. Alternatively, you can also go to the customers's profile and tap message."}
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="communication" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I message providers in-app?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {"You message providers from the chat module. Alternatively, you can also go to the provider's profile and tap message."}
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communication"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I message the customer after the booking is completed?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can message the customer up to 24 hours after the job is complete. Post 24 hours of job completion, you will not be able to message the customer.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communication"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I export message history for recordkeeping?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront does not provide direct export of message history within the app. However, users may request a copy of their personal data, including relevant communications, through a Data Access Request in accordance with applicable data protection laws such as GDPR and the Swiss Federal Act on Data Protection. Tap the following button to request your personal data.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="communication" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I message the provider after the booking is completed?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can message the provider up to 24 hours after the job is complete. Post 24 hours of job completion, you will not be able to message the provider.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communication"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I report abusive messages or harassment?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'If you receive abusive messages or experience harassment, you can report it directly within the chat using the “Report” option available in the chat module. Pawfront will review the report and take appropriate action in line with platform policies to ensure user safety.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="offPlatformActivities"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What should I do if a customer asks to move chat to WhatsApp/other apps?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You should keep all communication within Pawfront and avoid moving conversations to external platforms. Pawfront’s chat module is designed to ensure all service-related communication is secure, traceable, and easily accessible in one place.\n\nKeeping communication on-platform also helps with safety, support, and dispute resolution.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communication"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Does Pawfront support video calls for consultations?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'No, Pawfront does not yet support video calls for consultations.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="offPlatformActivities"
        data-tabs="parents"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What should I do if a provider asks to move chat to WhatsApp/other apps?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You should keep all communication within Pawfront and avoid moving conversations to external platforms. Pawfront’s chat module is designed to ensure all service-related communication is secure, traceable, and easily accessible in one place.\n\nKeeping communication on-platform also helps with safety, support, and dispute resolution.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communication"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I block abusive customers in chats from contacting me again?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes, you can block customers from contacting you again by opening their chat and blocking them in the options. Later, you are free to unblock the customer to interact again.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="communication" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I talk to a provider before booking?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes, you can chat with Service Providers before you book the service. We also encourage Pet Parents to meet Service Providers beforehand to establish trust.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What if I am not satisfied with the dispute resolution?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Once a dispute ticket has been reviewed by Pawfront, the outcome is considered final. Pawfront ensures all decisions are made based on available evidence, platform records, and applicable policies.\n\nIf you remain dissatisfied, you may choose to pursue the matter through appropriate legal channels. Pawfront will cooperate with any legally valid requests in accordance with applicable laws.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What evidence am I required to submit while raising a dispute?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'During a dispute, you should provide clear and relevant evidence to support your claim. This may include:\n\nPhotos and videos of the service or incident\nChat messages exchanged on Pawfront\nJob-related details (timestamps, service notes)\nAny supporting documentation relevant to the issue\n\nPawfront also considers platform-recorded data such as logs, geo-location, and activity history when reviewing disputes.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I report an incident during a booking (injury, damage, lost pet)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'If an incident occurs, prioritise safety first and inform the other party immediately. Ensure the pet receives immediate care if required and maintain clear communication.\n\nDocument the incident with photos, videos, and relevant details for your own records and any necessary follow-up.\n\nImportant: Bookings on Pawfront are agreements between the pet parent and the service provider. You are responsible for the pet’s care and safety while it is under your supervision. Pawfront facilitates the platform and is not responsible for incidents or outcomes arising during a booking.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="myServices"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do late pickup / overtime fees work?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Late pickup or overtime fees apply to sitter services (day care and night stay) and are optional, based on the sitter’s settings.\n\nSitters can define a per-hour late fee for delayed pet pickups by customers.\nFees apply until 12:00 midnight of the scheduled pick-up day.\n\nIf applicable, the customer will be charged accordingly and receive an updated invoice. The dispute window will begin once the invoice is issued.\n\nExample: If the scheduled pick-up is at 6:00 PM and the pet is picked up at 8:00 PM, a 2-hour late fee will apply.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I open a dispute about a booking?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront follows a structured dispute process. If an issue arises, you may raise a dispute within the defined window and submit supporting evidence. To open a dispute, go to your Booking Overview page and follow these steps:\n\nClick on “Manage Booking”\nSelect “Raise a Dispute”\nChoose the reason from the dropdown\nDescribe the issue in the text field\nUpload photos, videos, or other evidence\nClick Submit\n\nYour dispute will be recorded and reviewed based on the information provided and platform records. Pawfront will review the case and issue a final decision based on platform records and policies. If you remain dissatisfied, you may pursue the matter through appropriate legal channels.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How does Pawfront resolve disputes (process and possible outcomes)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront follows a structured, evidence-based process to resolve disputes:\n\nA dispute must be raised within the defined dispute window\nBoth parties may submit relevant evidence (photos, videos, messages, etc.)\nPawfront reviews the case using submitted evidence, platform records, and applicable policies\n\nBased on the review, Pawfront may issue outcomes such as:\n\nFull refund to the customer\nPayout release to the provider\nNo change to the original transaction\nAccount action (in case of policy violations)\n\nAll decisions are considered final after review.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I report a customer for inappropriate behaviour during the service?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'If a customer behaves inappropriately during a service, you can report it by raising a support ticket within Pawfront.\n\nProvide clear details along with any relevant evidence (photos, videos, or notes). Pawfront will review the report and take appropriate action in line with platform policies.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="parents"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I report a provider for inappropriate behaviour during the service?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'If a provider behaves inappropriately during a service, you can report it by submitting a support ticket through Pawfront.\n\nPlease include clear details and any supporting evidence. Pawfront will review the case and take appropriate action to ensure user safety and platform integrity.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What is the dispute timeline (deadlines, response windows)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront provides a 24-hour dispute window, which begins once the invoice is issued to the customer.\n\nDisputes must be raised within this 24-hour period\nAfter the dispute window closes, the booking is considered final, and no disputes can be initiated\n\nOnce a dispute is submitted:\n\nBoth parties may be required to provide relevant evidence\nPawfront will review the case and issue a final decision based on available information and platform records\n\nMost disputes are typically resolved within at least 7 business days, depending on the complexity of the case.\n\nPayouts are processed after the dispute window closes, unless a dispute is raised.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What happens if a customer disputes a payout to be made to provider?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'If a customer disputes a payout, the payout will be temporarily put on hold. The customer must raise a dispute within the 24-hour dispute window and submit relevant evidence.\n\nPawfront will review the case and issue a final decision, after which the payout will either be released to the provider or refunded to the customer.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="disputesResolutions"
        data-tabs="parents"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What happens if a provider disputes a refund to be made to the customer?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'If a provider disputes a refund, they must raise a dispute within the 24-hour dispute window and provide supporting evidence.\n\nThe payout will remain on hold during the review process. Pawfront will assess the case and issue a final decision, after which the outcome will either be a full refund to the customer or payout release to the provider.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="gettingStarted"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What are the eligibility requirements to become a Pawfront Partner?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'In short, your love for pets! Pawfront welcome Pet Sitters, Pet Groomers, Pet Trainers, Vets, Pet Shops, Pet Shelters and especially freelancers to become Pawfront Partners. Sign-up today! Click on the following link to get the app.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="gettingStarted"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I sign up as a Pawfront Partner (individual or business)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can sign-up to become a Pawfront Partner by downloading the Pawfront Partner App from the iOS or Android app store and create your account. Click the following link to download the app.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="gettingStarted"
        data-tabs="parents partner"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I use Pawfront as both a pet owner and a partner?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'We offer separate apps for pet owners and partners. So yes, you can be both a pet parent and a partner, using our dedicated apps. See the following links to get both apps.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="gettingStarted"
        data-tabs="partner"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Pawfront Partner is available on which platforms?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'iOS nad Android phones and appstore'}</p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="gettingStarted" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Is Pawfront free to use?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes. Browsing services and joining the community is completely free. You only pay for the services you book through the platform.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="gettingStarted" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What is Pawfront Community?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront Community connects pet lovers through local events and shared experiences. You can discover events, meet other pet parents and build connections in your neighbourhood.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="gettingStarted" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Is Pawfront available outside Switzerland?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'No Pawfront is currently only and exclusively available in Switzerland.'}</p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="gettingStarted" data-tabs="pro" hidden>
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Pawfront Pro is available on which platforms?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Web based platform accessable via the Pawfront.com website. You log-in to the Pawfront Pro platform using your username and password. Pawfront Pro is not available as a mobile app.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="paymentsPayouts"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do payouts work?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront offers two payout options:\n\nCash Payouts:\nCustomers pay you directly after the service. Pawfront does not handle the transaction, and cancellation policies do not apply.\n\nDigital Payouts:\nCustomers pay Pawfront at booking. After you complete the service, the amount is added to your payout balance. Pawfront transfers your earnings to your bank account on a weekly basis.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="gettingStarted"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What does it cost to use Pawfront Partner?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'The Pawfront Partner platform is currently free to use. However, Pawfront charges a small commission on every digital transaction, which goes in to pay our employees and pay the bills to maintain our platform.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="gettingStarted" data-tabs="" hidden>
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What does it cost to use Pawfront Pro?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'The Pawfront Pro platform is currently free to use. However, Pawfront charges a small commission on every digital transaction, which goes in to pay our employees and pay the bills to maintain our platform.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="paymentsPayouts"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>I can’t complete KYC verification for receiving digital payouts. What should I do?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'According to Swiss law, KYC verification is mandatory for you to receive digital payouts. Create a ticket below if you want us to help you with KPC verification.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="paymentsPayouts"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How are my earnings calculated (fees, commission, taxes if applicable)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Your earnings are calculated based on the service price you set, minus Pawfront’s platform commission. This commission helps cover platform operations, infrastructure, and ongoing service improvements.\n\nYou are responsible for declaring and paying any applicable taxes in accordance with local laws.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="paymentsPayouts"
        data-tabs="partner"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I set up or change my payout method (how I receive money)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You select your payout preference during the registration process. After registration, you can update it anytime by going to:\n\nSettings → Payments & Payouts\n\nFrom here, you can modify your payout method based on your preference (e.g., cash or digital payouts).'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="paymentsPayouts"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I set up or change my payout method (how I receive money)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Payout settings are managed by the admin account. During registration, payout preferences are set, and the admin can update them anytime by going to:\n\nSettings → Payments & Payouts\n\nOnly the admin has access to view and modify payout methods for the business.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="paymentsPayouts"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>When do I get paid after completing a booking?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Cash Payouts:\nYou receive payment directly from the customer at the time of service. It is your responsibility to collect the payment.\n\nDigital Payouts:\nPawfront processes payouts on a weekly basis (every 7 calendar days). All completed bookings eligible for payout are grouped into a single payout and transferred to your bank account after the applicable dispute window and policy conditions are met.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="paymentsPayouts"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can customers tip, and when are tips paid out?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{"Pawfront does not allow tips on it's platforms yet."}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="paymentsPayouts"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I reconcile payouts for multi-staff businesses?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'TBD'}</p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="gettingStarted" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I manage multiple pets on one account?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'Yes. Create individual profiles for each pet, including their medical history, preferences and schedules.'}
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="paymentsPayouts"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can i export earnings data for my organisation?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'TBD'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="paymentsPayouts"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How can I download my earnings statements?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'TBD'}</p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="myServices" data-tabs="pro" hidden>
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I set my service area, travel radius, and my company&#x27;s business locations?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'TBD'}</p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="paymentsRefunds" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How can I make payments on Pawfront?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'We offer cash and secure digital payments on our platform.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="petsIServe"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What information should I confirm before accepting a booking (pet profile, behaviour, meds)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Before accepting a booking for the first time, you should ideally get to know the customer and their pet e.g. pet age, breed, gender, temperament, special needs, health status, etc. Use the chat function to ask questions. Meeting the customer before accepting the booking could also be recommended.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="petReturns" data-tabs="partner" hidden>
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I modify my pet return policy for pet sale and pet adoption?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You select your pet return policy during the registration process. After registration, you can update it anytime by going to:\n\nSettings → Service Management → Pet Return Policy\n\nAny changes will apply only to future bookings and will not affect existing bookings.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="petReturns" data-tabs="pro" hidden>
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I modify my pet return policy for pet sale and pet adoption?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "The admin selects your organisation's pet return policy for each service offered during the registration process. After registration, only the admin can update it anytime by going to:\n\nSettings → Service Management → Pet Return Policy\n\nAny changes will apply only to future bookings and will not affect existing bookings."
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="petsIServe" data-tabs="partner" hidden>
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I set my preferences for type of pets I serve (e.g. animal types, temperament, preferences, etc.)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You set your pet preferences during the registration process, and you can update them anytime in your settings.\n\nPawfront Partner:\nGo to Settings → Service Management → Pets Served. Here, you can define:\n\nThe types of pets you serve\nYour preferences and restrictions (e.g., temperament)\nService locations and related details\n\nKeeping your preferences updated helps ensure you are matched with the right customers and pets.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="pawfrontServices" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What services can I book on Pawfront?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'Day Care, Night Stay, Vet Consultation, Private Pet Training Lessons, Pet Grooming Services, Pet Purchase, Pet Adoption'}
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="pawfrontServices" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I adopt or buy pets through Pawfront?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes, you can browse a variety of cute animals posted by verified shops or registered shelters and become a proud pet parent.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="pawfrontServices" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I sell or offer my pet for adoption?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'Yes - pls generate answer.'}</p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="petsIServe" data-tabs="pro" hidden>
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I set my preferences for type of pets I serve (e.g. animal types, temperament, preferences, etc.)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "The admin sets your organisationäs pet preferences during the registration process, and you can update them anytime in your settings. In Pawfront Pro, you can define the pet preferences for each of the services your organisation provides.\n\nPawfront Pro: Go to Settings → Service Management → Select Service → Pets Served. Here, you can define:\n\nThe types of pets you serve\nYour preferences and restrictions (e.g., temperament)\nService locations and related details\n\nOnly the admin can make updates to the company's services. Keeping your preferences updated helps ensure you are matched with the right customers and pets."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="offPlatformActivities"
        data-tabs="parents"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What should I do if a provider asks to be paid outside Pawfront?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "Pawfront allows cash payments. You are most welcome to make the payment to the provider in cash. However, please note that Pawfront required revenues to to run its platform and pay it's employees. Therefore we encourage you to make a digital payment via Pawfront, on which Pawfront makes a small reasonable commission to maintain the platform."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="offPlatformActivities"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I accept bookings outside Pawfront?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront allow you to add private jobs to your Pawfront Partner or Pawfront Pro platforms. Private jobs are those jobs which you got outside of the Pawfornt Marketplace and are from your personal order book.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="offPlatformActivities"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I accept payments outside Pawfront?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'Pawfront also allows you to accept cash from customers.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="privacy"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Does Pawfront report partner earnings to authorities (where required)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes, where required by applicable laws, Pawfront may be obligated to collect and report certain partner earnings and tax-related information to relevant authorities.\n\nThis is consistent with global regulations applied to platforms like Uber and Airbnb, where digital platforms must report partner income to tax authorities to improve transparency.\n\nPartners remain responsible for declaring and paying their own taxes in accordance with local laws. Pawfront may request necessary tax information to comply with these obligations.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="offPlatformActivities"
        data-tabs="parents"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What should I do if a provider asks to be paid outside Pawfront?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "Pawfront allows cash payments. You are most welcome to make the payment to the provider in cash. However, please note that Pawfront required revenues to to run its platform and pay it's employees. Therefore we encourage you to make a digital payment via the Pawfornt app."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="offPlatformActivities"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I accept payments outside Pawfront?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront supports both cash and digital payments. However, we strongly encourage using digital payments through the platform.\n\nDigital transactions ensure secure payments, proper record-keeping, and eligibility for dispute resolution, while also supporting Pawfront’s operations through platform commissions.\n\nUsing the platform helps maintain a safe, reliable, and transparent experience for both customers and providers.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="businessGrowth"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How can I grow my business?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Keep your profile complete, accurate, and regularly updated. Maintain fast response times, avoid cancellations, and deliver high-quality service to earn strong reviews. Use clear descriptions, competitive pricing, and updated availability. Stay active to improve visibility and attract more bookings.\n\nPromote your profile externally:\nShare your Pawfront profile link on social media platforms like Instagram, WhatsApp, Facebook, and LinkedIn to reach a wider audience. This helps you build trust, attract new customers, and grow your business beyond the platform.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="businessGrowth"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I share my Pawfront profile externally (social, QR, link)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can share your Pawfront profile using your unique profile link. Go to your profile in the app and use the “Share” option to copy your link. You can then send it to customers via WhatsApp, social media, or email to promote your services.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="businessGrowth"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Are there premium boosts or advertising options for Partners?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'Pawfront does not yet offer premium boosts or advertising.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="businessGrowth"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How should I set pricing to stay competitive (without underpricing)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Research similar services in your area and set prices based on your experience, service quality, and demand. Avoid underpricing—very low prices can reduce trust. At the same time, avoid setting prices too high, as this is a price-sensitive market. Consider your costs, time, and effort, and adjust as you gain reviews and bookings.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How does Pawfront rank partners in search results?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront allows customers to sort partners based on their preferences:\n\nDefault: A balanced ranking based on factors such as availability, proximity, ratings, response time, reliability (e.g., cancellations), recent activity, and profile completeness\nDistance from you: Nearest partners first\nCheapest first: Lowest price to highest\nHighest rated first: Top-rated partners first\nEarliest availability: Partners available soonest\nMost experienced: Partners with more completed bookings\n\nThe default sorting is designed to highlight partners who are most relevant, reliable, and likely to provide a high-quality experience.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="cancellationsModifications"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What if the customer requests a booking modification that affect price?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You decide whether to accept it or not. If the customer requests a job change which results in an increase or decrease of the job price, you will ultimately receive the new amount after job completion.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="myServices"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I set prices, packages, and add-ons (e.g., travel, pickup/drop-off) for my services?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'In the Services Module, on each service page, you can see all the details related to that service e.g. description, price, duration, etc. Tap on the edit button on the top right corner of the screen to edit the service details.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="myServices"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I create seasonal/holiday pricing?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront currently does not offer seasonal / holiday pricing. In case you would like to change a price, please go to the service page > tap edit service > edit the price. All future bookings will receive the updated pricing.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="profileVisibility" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I edit my profile?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'You can edit your profile under Settings > My Profile > Edit.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I edit my profile?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'You can edit your profile under Settings > My Profile > Edit.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I edit my company profile?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Only the organisation Admin can edit the company profile. You can edit your company profile under Settings > My Company Profile > Edit.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="partner"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I add photos, before / after images, or a portfolio?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can add photos of your work or your portfolio in your profile. To add photos, go to Settings > My Profile > Photos > Add Photos.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I add photos, before / after images, or a portfolio for my organisation?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "Only the organisation Admin, Team Lead or Receptionist can add photos for the company profile.\n\nTo add photos of your work or your portfolio in your company's profile, go to Settings > Company Profile > Photos > Add Photos."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="myServices"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I add a new service (sitting/walking/grooming/training/boarding)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "By clicking on the Services module, you can see all the services that Pawfront allows you to offer on the platform. The services you are actively offering will show 'Active'. The services which you are not offering will show a 'Inactive'. \n\nTo add a new service, tap on an inactive service that you wish to offer. Then tap the button to activate the service."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="partner"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I show credentials or experience on my profile e.g. certifications, insurance, first aid, etc.?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'After creating your Pawfront Partner profile, you can always add documents to prove your credentials or experience. Go to Settings > Security > My Identity. On the My Identification page, you can add new documents or update existing ones.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>
              How can my organisation&#x27;s staff show credentials or experience on their profiles e.g. certifications, insurance, first
              aid, etc.?
            </p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront Pro users can add their credentials and experience documents through the following 2 ways:\n\nA. During registration: Upload the identity proof, experience and certifications. \nB. Post registration: After creating your Pawfront Pro profile, you can always add documents to prove your credentials or experience. Go to Settings > Security > My Identity. On the My Identification page, you can add new documents or update existing ones.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Why is my profile not visible in search?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Your visibility may be affected by several factors, including availability, service area, profile completeness, response time, ratings, and recent activity.\n\nEnsure your profile is fully updated, your availability is accurate, and you are actively responding to requests. Inactive or unavailable profiles may appear lower or not show in search results.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="myServices" data-tabs="" hidden>
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Why is my service not visible in search?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Your visibility may be affected by several factors, including availability, service area, service details completeness, response time, ratings, and recent activity.\n\nEnsure your service details are fully updated, your availability is accurate, and you are actively responding to requests. Inactive or unavailable profiles may appear lower or not show in search results.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="myServices"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I temporarily hide a service?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Temporarily hiding a service would mean that you will temporarily stop receiving new job requests from the Pawfront Marketplace. To temporarily hide (deactivate) a service go to the service page in the Pawfront Partner app. Tap on service status > tap on deactivate. This will deactivate your service and hide it from the Pawfront Marketplace until you reactivate it.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="partner"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I temporarily hide my profile or take my business offline from the Pawfront Marketplace?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Temporarily hiding your profile or temporarily deactivating your business would mean that you will stop receiving new job requests from the Pawfront Marketplace. \n\nTo temporarily deactivate your business, go to home page > Click on Working Hours icon > Click on business status > Tap take business offline. This will take your business offline and hide your profile from the Pawfront Marketplace until you reactivate it.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I temporarily take my business offline from the Pawfront Marketplace?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "Temporarily deactivating your business would mean that you will stop receiving new job requests from the Pawfront Marketplace. \n\nTo temporarily deactivate your business, go to home page > Click on Working Hours icon > Click on business status > Tap take business offline. This will take your business offline and hide your company's profile and services from the Pawfront Marketplace until you reactivate it."
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="pawprintsReviews" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do ratings and reviews work on Pawfront?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'After a completed service, users can rate and review their experience. These ratings help other users make informed decisions and support transparency and quality across the Pawfront platform.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="profileVisibility"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Do verified badges / certifications affect my ranking?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes, verified badges and certifications can improve your credibility, trust, and visibility on Pawfront. Profiles with verified information may rank higher as they signal reliability and professionalism to customers.\n\nThey can also increase your chances of receiving bookings compared to unverified profiles.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="pawprintsReviews"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do ratings and reviews work on Pawfront Partner?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'After a job is completed, pet parents can rate their experience and leave a review on the partner’s profile. Ratings help maintain service quality and influence a partner’s visibility and reputation on the platform.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="pawprintsReviews"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I see my review history and performance trends?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can see your review history and performance trends in the PawPrints module. Tap on the respective provider module in your Pawfront Partner app bottom navigation bar (Sitter, Groomer, Vet, Trainer, Shop, Shelter). Then Tap PawPrints in the top navigation bar. You will see your review history and performance trends.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="pawprintsReviews"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What if I receive a bad or unfair review?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'If you receive a review you believe is unfair, you may report it to Pawfront for review. Reviews that are fake, abusive, or not based on a genuine service may be investigated and removed.\n\nYou may also respond to the review professionally to provide your perspective.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="pawprintsReviews"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Does my response time and cancellations affect my ratings / ranking?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes. Your response time and cancellation behaviour can impact your visibility and performance on Pawfront. Faster responses and reliable bookings help build trust with customers and may improve your ranking. Frequent delays or cancellations may negatively affect your profile and booking opportunities.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="pawprintsReviews"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can i leave feedback about pets / customers?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes. Pawfront allows partners to share relevant feedback about pets or customers after a completed service. You will receive a notification prompting you to provide feedback once a job is completed. This helps maintain safety, transparency, and service quality across the platform.\n\nAll feedback must be accurate, respectful, and based on actual experience, and may be moderated to ensure fairness and compliance with platform guidelines.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="pawprintsReviews"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can reviews be removed or moderated?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes. Pawfront may review and moderate content to ensure it is fair and authentic. Reviews that are fake, misleading, abusive, or unrelated to an actual service may be investigated and removed.\n\nHowever, genuine feedback reflecting real experiences will not be removed simply for being negative.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="pawprintsReviews"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I respond to a review, and how?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'Yes, you are most welcome to respond to a customer review by using the reply field below the review.'}
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="pawprintsReviews" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How can i leave a review for a provider?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can leave a review for a provider after completion of the service. You will receive a notification from Pawfront to provide a rating and review.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="pawprintsReviews"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What is Pawfront’s policy for fake reviews or retaliatory reviews?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront does not tolerate fake, misleading, or retaliatory reviews. All reviews are monitored for authenticity and must reflect genuine service experiences. If a review is suspected to be false, abusive, or written in retaliation, it may be investigated and removed. Repeated misuse may result in account action.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="pawprintsReviews" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I know providers are reliable?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'All providers on Pawfront go through a verification process._x000B_ You can view profiles, certifications and real reviews from other pet parents before booking.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="safetyIncidents" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I report suspected fraud, abandonment risk, or unsafe Providers?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can report suspected fraud, abandonment risk, or unsafe providers to Pawfront through one of the following methods. \n\nMessages > Go to Chat > Report chat\nSettings > Helpline > Create a ticket.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="safetyIncidents"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I report suspected fraud, abandonment risk, or unsafe customers?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can report suspected fraud, abandonment risk, or unsafe customers to Pawfront through one of the following methods. \n\nMessages > Go to Chat > Report chat\nSettings > Helpline > Create a ticket. \nClick the following link to directly report a bug to Pawfront.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="safetyIncidents"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I escalate urgent pet safety issues during an active booking?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'In urgent situations, prioritise the pet’s immediate safety. Seek emergency veterinary care if required and inform the other party right away. Contact local emergency services or veterinary clinics where necessary.\n\nMaintain clear communication and document the situation with photos and videos.\n\nImportant: Bookings on Pawfront are agreements between the pet parent and the service provider. You are responsible for the pet’s safety while it is under your care. Pawfront does not provide real-time emergency support during bookings.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="pawfrontServices"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Does Pawfront provide insurance?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'No, Pawfront does not provide insurance yet.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="safetyIncidents"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What should I do in a pet emergency during a job?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "In case of an emergency, prioritise the pet’s safety and seek immediate veterinary care, if required. Inform the pet parent as soon as possible and keep all communication within Pawfront. \n\nFollow your organisation's defined care instructions or procedures and document the situation with photos or notes for transparency and support. Important to remember that, a transaction on Pawfront is an agreement between the Customer and Provider (you). You are responsible for the pet's safety while it's under your care."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="safetyIncidents"
        data-tabs="partner"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What should I do in a pet emergency during a job?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "In case of an emergency, prioritise the pet’s safety and seek immediate veterinary care, if required. Inform the pet parent as soon as possible and keep all communication within Pawfront. \n\nDocument the situation with photos, videos or notes for transparency and support. Important to remember that, a transaction on Pawfront is an agreement between the Customer and Provider (you). You are responsible for the pet's safety while it's under your care."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="safetyIncidents"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How long does Pawfront store service evidence and who can access it?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront stores service-related evidence (such as messages, logs, and verification data) for as long as necessary to provide services, ensure safety, resolve disputes, and meet legal obligations.\n\nAccess to this data is strictly limited to authorised Pawfront systems and personnel for purposes such as support, dispute resolution, fraud prevention, and compliance.\n\nData is retained during the lifetime of the account and beyond if required for legal, tax, or dispute-related reasons\nCertain records (e.g., transactions, disputes, communications) may be kept for several years to comply with regulations and defend legal claims.\nData may be deleted, anonymised, or restricted once it is no longer required\n\nPawfront ensures all data is handled in accordance with applicable laws such as GDPR and the Swiss Federal Act on Data Protection (FADP).'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="safetyIncidents" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What health standards must pets meet before receiving a service on Pawfront?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pets should be in good health and safe to handle before any service. Pet parents are expected to ensure their pets are:\n\nUp to date on vaccinations (as applicable)\nFree from contagious illnesses\nProtected against fleas, ticks, and parasites\nNot aggressive or unsafe for the selected service\n\nPet Parents are responsible for disclosing medical conditions, behaviour, and health history before booking.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="safetyIncidents"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What should I do if a pet is lost or escapes?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Act immediately. Begin searching the surrounding area while ensuring your own safety. Inform the pet parent right away and keep communication within Pawfront. Contact local authorities, nearby vets, and shelters if needed. Document all actions taken and follow any instructions provided by the pet parent or Pawfront Support.\n\nImportant: Bookings on Pawfront are agreements between the pet parent and the service provider. You are responsible for the pet’s safety and care while it is under your supervision. Pawfront facilitates the platform but does not assume responsibility for the service provided.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="safetyIncidents"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What should I do if the customer&#x27;s pet is bitten or injured?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Prioritise the pet’s safety and seek immediate veterinary care if needed. Inform the pet parent as soon as possible and keep communication within Pawfront. Document the incident with clear notes, photos, and videos.\n\nImportant: Bookings on Pawfront are agreements between the pet parent and the service provider. You are responsible for the pet’s safety while it is under your care. Pawfront facilitates the platform but does not assume responsibility for the service provided.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="safetyIncidents"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What pet safety standards are Pawfront Partners required follow?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Pawfront Partners are expected to provide safe, responsible, and professional care at all times. This includes:\n\nEnsuring pets are handled in a safe and controlled environment\nFollowing all care instructions provided by the pet parent\nMonitoring pets for health, behaviour, or distress issues\nKeeping communication active during the service\nUsing Pawfront to document services (e.g., photos, updates)\nComplying with local laws and licensing requirements where applicable\n\nPartners (Service Providers) are treated as independent service providers responsible for the care and safety of pets and are expected to follow safety best practices and platform guidelines.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="privacy"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What evidence does Pawfront capture during a booking (GPS, timestamps, photos, notes)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'TBD'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="offPlatformActivities"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What should I do if a customer asks to pay outside Pawfront?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "Pawfront allows cash payments. You are most welcome to accept the payout from the customer in cash. However, please note that Pawfront required revenues to to run its platform and pay it's employees. Therefore we encourage you to accept digital payouts via the Pawfornt app."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="accountManagement"
        data-tabs="parents partner pro"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I request deletion of my account data?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'When you request deletion of your personal data, your Pawfront account will be permanently deleted. Certain information may be retained where required by law or for legitimate purposes such as fraud prevention, financial records, or dispute resolution.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="teamStaffManagement"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can my business have multiple staff members under one Pawfront account?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "Yes, Pawfront Pro allows you to add multiple staff members to your organisation's account. Each staff member will have their own Pawfront Pro profile where they can see their daily jobs and provide their services."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="teamStaffManagement"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do we handle staff coverage if someone cancels or is ill?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "In case a certain staff member is ill or unable to deliver the service as planned, then the team lead or the admin can reassign the job to another available staff member by tapping on 'Reassign' in the job details page. In case there are no available staff to reassign the job, then the team lead or admin can cancel the job which will provide a refund to the customer."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="teamStaffManagement"
        data-tabs="partner"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do we handle staff coverage if someone cancels or is ill?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'In case a certain staff member is ill or unable to deliver the service as planned, then you have the following options:\n\nA. Cancel the job\nB. Request a modification to the customer'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="teamStaffManagement"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do we assign bookings to specific staff members?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'The Pawfront Pro admin can choose one of the following methods to handle incoming jobs for their organisation.\n\nA. Automatic acceptance of jobs - the system will automatically accept incoming jobs (based on staff agenda availability) and assign it to the next available staff.\nB. Manual assigning of jobs - The admin, team lead or receptionist will receive an inbox of incoming jobs, which they can manually assign to individual staff members.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="accountManagement"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can we operate multiple branches/locations under one business?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'Yes, Pawfront Pro allows you to operate multiple branches under one business account. You can even define your services offered staff to these branches.'
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="teamStaffManagement"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>What roles and permissions exist?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'Pawfront Pro has the following roles and permissions:\n\nA. Admin\nB. Team Lead\nC. Receptionist\nD. Staff'}
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="teamStaffManagement"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I add a staff member, and what verification is required?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                "You can add a staff member by going to the Staff module in the top navigation bar. Then click on the 'Add Staff' button in the top right corner of the page. A form will appear where you have to fill in details of the staff member. After you submit, an email request will be sent to that new staff member and they will have to fill in additional details about their profile incl. attaching their identity proof to validate their identity. Once the new staff member complete their registration journey using the Pawfront Pro link, they will be able to use the Pawfront Pro platform."
              }
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="appTechnicalIssues"
        data-tabs="pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can our organisation obtain an audit log of actions (who changed price, who closed job)?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'Yes'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="teamStaffManagement"
        data-tabs="partner pro"
        hidden
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can i export bookings data for my organisation?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'TBD'}</p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="profileVisibility" data-tabs="parents">
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I pause my profile or hide from search without deleting my account?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {
                'You can hide your profile from Pawfront by deactivating your account. Deactivating your account means:\nYour profile will no longer be visible on the Pawfront Marketplace.\nYou will stop receiving new job requests, notifications, and messages.\nYou can reactivate your account at any time by logging back in and resuming work.\n\nTo deactivate your account go to Settings > Security > Delete or Deactivate Account > Deactivate Account.'
              }
            </p>
          </div>
        </div>
      </div>
      <div className="help-support__faq-item" data-motion="up" data-accordion-item="" data-category="myServices" data-tabs="partner" hidden>
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I set my service area, travel radius, and working location?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'TBD'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communityEvents"
        data-tabs="parents partner pro community"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Are events free or paid?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{"Events can be free or paid, depending on the host's preference."}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communityEvents"
        data-tabs="parents partner community"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Who can host an event?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'Any Pawfront user or Pawfront Partner user can host an event through the Events module.'}
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communityEvents"
        data-tabs="parents partner community"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can both users &amp; providers host events?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'Yes. Both pet lovers using Pawfront & service providers using Pawfront Partner can host & attend events.'}
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communityEvents"
        data-tabs="parents partner community"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How does ticketing work?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'When creating an event, the host sets the attendee limit, ticket price & other event details directly in the app.'}
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communityEvents"
        data-tabs="parents partner community"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Can I message the host before joining?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'Yes. You can message the host before joining an event if you would like to ask questions or learn more.'}
            </p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communityEvents"
        data-tabs="parents partner community"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Are events public?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'Yes. All events on Pawfront Community are currently public.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communityEvents"
        data-tabs="parents partner community"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>Where is Pawfront Community available?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'Pawfront Community is available in both the Pawfront & Pawfront Partner apps.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communityEvents"
        data-tabs="parents partner community"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do hosts manage attendees?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">{'Hosts get access to a live list of attendees directly in the app.'}</p>
          </div>
        </div>
      </div>
      <div
        className="help-support__faq-item"
        data-motion="up"
        data-accordion-item=""
        data-category="communityEvents"
        data-tabs="parents partner community"
      >
        <button className="help-support__faq-header" aria-expanded="false" data-accordion-toggle="">
          <div className="help-support__faq-question">
            <p>How do I access the Events feature?</p>
          </div>
          <svg className="help-support__faq-chevron" viewBox="0 0 24 24" fill="none">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>
        <div className="help-support__faq-body-wrap" data-accordion-panel="">
          <div className="help-support__faq-body">
            <p className="help-support__faq-answer">
              {'The Events module is available on the home screen of both the Pawfront & Pawfront Partner apps.'}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
