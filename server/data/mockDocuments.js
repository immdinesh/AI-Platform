/**
 * Mock documents for the Knowledge Base: FAQs, policies, troubleshooting, onboarding.
 */

export const mockDocuments = [
  {
    name: 'Product FAQs',
    type: 'faq',
    content: `
Product FAQs

What is the warranty period for your products?
All hardware products come with a standard 2-year limited warranty from the date of purchase. Software subscriptions are covered by our SLA for the duration of the subscription.

How do I activate my software license?
After purchase, you will receive an email with a license key and a link to the activation portal. Go to account.company.com/activate, sign in, and enter your license key. Activation is instant.

Can I get a refund if I'm not satisfied?
Yes. We offer a 30-day money-back guarantee for first-time purchases of software and unused hardware. See our Refund & Cancellation Policy for full details.

Do you offer technical support?
Yes. All paid plans include email support. Pro and Enterprise plans include priority phone support and dedicated account managers. Support hours are Monday–Friday 9 AM–6 PM EST.

How do I update my billing information?
Log in to the customer portal at portal.company.com, go to Billing, and update your payment method. Changes take effect immediately for the next invoice.

What payment methods do you accept?
We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and for Enterprise customers, wire transfer and purchase orders.
`.trim(),
  },
  {
    name: 'Refund & Cancellation Policy',
    type: 'policy',
    content: `
Refund & Cancellation Policy

30-Day Money-Back Guarantee
We offer a 30-day money-back guarantee for first-time customers on software subscriptions and unused, unopened hardware. To request a refund, contact support@company.com with your order number and reason. Refunds are processed within 5–10 business days to the original payment method.

Subscription Cancellation
You may cancel your subscription at any time from the Billing page in the customer portal. Cancellation takes effect at the end of the current billing period. You will not be charged again, and you retain access until the period ends. No partial refunds are given for unused time in the current period.

Refund Exclusions
Refunds are not available for: (1) renewal subscriptions after the first 30 days, (2) hardware that has been opened or used, (3) custom or professional services already delivered, (4) third-party products sold through our marketplace.

Chargebacks
If you dispute a charge with your bank without contacting us first, your account may be suspended. Please contact support to resolve billing issues before initiating a chargeback.

Contact
For refund and cancellation requests: support@company.com. For billing disputes: billing@company.com.
`.trim(),
  },
  {
    name: 'Technical Troubleshooting Guide',
    type: 'guide',
    content: `
Technical Troubleshooting Guide

Login or authentication failures
If you cannot log in, first reset your password using the "Forgot password" link on the login page. Ensure your email is correct and check spam for the reset link. If you use SSO, confirm with your IT admin that our application is allowed in your identity provider. Clear browser cache and cookies, or try an incognito window. If the issue persists, contact support with your email and a screenshot of any error message.

Sync or connection errors
For "Connection failed" or sync errors: (1) Check your internet connection and firewall. Our app requires outbound HTTPS (port 443) to api.company.com. (2) Restart the application and try again. (3) For desktop apps, ensure you are on the latest version from our downloads page. (4) Disable VPN temporarily to rule out network blocking. (5) If using a proxy, ensure it allows our domains.

Slow performance or timeouts
Close other heavy applications and ensure you have at least 4 GB RAM free. For large datasets, use filters to reduce loaded rows. Clear application cache from Settings > Advanced > Clear cache. If you are on a shared or slow network, try during off-peak hours. Report persistent slowness to support with your plan type and approximate data size.

Data not appearing or missing
Confirm you are in the correct workspace and that filters are not hiding the data. Check audit logs (Settings > Audit) to see if data was deleted or modified. For imports, ensure the file format matches our template and that required columns are present. Restore from backup if you have Backup & Restore enabled (Pro/Enterprise).

Export or report failures
Exports are limited to 50,000 rows per export on Standard plan; Pro and Enterprise have higher limits. Ensure you have sufficient disk space and that the export format is supported (CSV, Excel). If a scheduled report fails, check that the schedule is still active and that the underlying data or filters have not changed in a way that breaks the report.
`.trim(),
  },
  {
    name: 'Internal Onboarding Manual',
    type: 'manual',
    content: `
Internal Onboarding Manual

Welcome
This manual helps new employees get set up and understand our core tools and policies in the first two weeks.

Day 1 – Access and accounts
You will receive an email from IT with links to create your password and enroll in MFA. Complete this before end of day. You will get access to: company email (Google Workspace), Slack (workspace: company.slack.com), and the internal wiki (wiki.company.com). Log in to each and confirm you can access. Report any access issues to it@company.com.

Tools we use
Communication: Slack for day-to-day chat; Zoom for meetings. Calendar is in Google Calendar; block focus time as needed.
Documentation: Internal wiki for processes and runbooks. Confluence for project docs.
Code: GitHub (github.com/company). Request repo access from your manager.
Support: Zendesk for customer tickets. You will get a Zendesk account in week 1 if you are in Support or Success.

Customer-facing guidelines
When replying to customers: be professional, empathetic, and accurate. Only state policy or technical details you have verified in the wiki or from a senior teammate. Escalate to your team lead when unsure. Never share internal links or internal-only information with customers.

Security and compliance
Do not share your passwords or MFA codes. Use the company password manager for work accounts. Customer data must stay in approved systems; no copying to personal devices or unapproved cloud storage. Report any suspected security incident to security@company.com immediately.

Who to ask
Your manager: role expectations, priorities, 1:1s.
IT (it@company.com): account, hardware, VPN, and access issues.
HR: benefits, leave, payroll.
Team lead or buddy: day-to-day process and tool questions.
`.trim(),
  },
];
