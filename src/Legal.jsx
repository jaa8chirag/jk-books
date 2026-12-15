// Legal page text. Values still in [square brackets] must be filled in before the site goes live.
const EMAIL = 'operations@jkbooks.co.in'
const ADDRESS = '2719, Chatta Pratap Singh, Kinari Bazar, Delhi – 110006'
const EFFECTIVE = '12 December 2026'
const ENTITY = 'J.K. Books'
const DOMAIN = '[website domain]'
const RETENTION = '[period, for example 24 months]'

// "## " = heading, "• " = bullet, anything else = paragraph
const terms = `These Terms govern your use of Company website (the "Website"), operated by ${ENTITY}, ${ADDRESS} ("we", "us", "our"). By using the Website, you agree to these Terms. If you do not agree, please do not use it.
## 1. Use of the Website
You may browse the Website and use its content for personal, educational and non-commercial purposes. You agree not to:
• use the Website for any unlawful or fraudulent purpose;
• attempt to gain unauthorised access to it, or disrupt its operation;
• upload viruses or other harmful code;
• copy or extract content by automated means without our written permission;
• impersonate any person or submit false information.
## 2. Intellectual property
All content on the Website, including text, book descriptions, excerpts, cover designs, images, graphics and logos, belongs to us, our authors or our licensors. It is protected by copyright, trademark and other laws. You may not reproduce, distribute, modify, translate or commercially exploit it without prior written permission, except as permitted by law.
## 3. Our publications
Book details, including editions, contents, availability and release dates, may change without notice. Our books express the views of their authors and editors, which are not necessarily ours. They are intended for academic, educational and informational use and are not professional advice.
## 4. Inquiries and submissions
Information you send through the inquiry form or by email must be accurate and lawful. Sending an inquiry does not create a contract or any obligation to publish.
If you send us a book proposal, manuscript or other work:
• you keep the copyright in it;
• you permit us to copy and share it internally, and with reviewers bound by confidentiality, only to evaluate it;
• you confirm that it is your original work, or that you hold the necessary permissions, and that it is not defamatory or unlawful;
• we are not obliged to accept, publish or return it, so please keep your own copy.
Publication takes place only under a separate written agreement signed by both parties. That agreement prevails over these Terms.
## 5. Copyright complaints
If you believe material on the Website or in our publications infringes your rights, write to ${EMAIL}. Include your name and contact details, identify the work and the material complained of, and explain your right to it. We will review the complaint and take appropriate action.
## 6. Third-party links
The Website may link to other websites. We do not control them and are not responsible for their content or practices.
## 7. Disclaimer
The Website is provided on an "as is" and "as available" basis. We try to keep information accurate and current, but we do not warrant that it is complete or error-free, or that the Website will be uninterrupted or secure.
## 8. Limitation of liability
To the extent permitted by law, we are not liable for any indirect, incidental or consequential loss arising from your use of, or inability to use, the Website. Nothing in these Terms limits liability or consumer rights that cannot be limited by law.
## 9. Indemnity
You agree to indemnify us against claims, losses and costs arising from your breach of these Terms, or from material you submit that infringes another person's rights.
## 10. Privacy
Our Privacy Policy and Cookie Policy explain how we handle personal data and cookies.
## 11. Changes
We may update these Terms. The revised version applies from the effective date shown above once posted on the Website.`

const privacy = `${ENTITY} ("we") is responsible for the personal data collected through ${DOMAIN}. This policy is intended to meet the Information Technology Act, 2000 and its rules, and the Digital Personal Data Protection Act, 2023 and Rules, 2025, as their provisions take effect.
## 2. Consent and legal basis
We process the data you submit on the basis of your consent, or for other uses permitted by law. You may withdraw consent at any time by writing to ${EMAIL}. Withdrawal does not affect processing already carried out.
## 3. Sharing
We do not sell or rent your personal data. We share it only with:
• service providers who host the Website, deliver email or support our systems, under appropriate confidentiality and security obligations;
• editors and peer reviewers, for evaluating a proposal;
• courts, government or law enforcement authorities, where the law requires it.
## 4. Storage outside India
Some service providers may store or process data outside India. We do this only as permitted by Indian law.
## 5. Retention
We keep personal data only as long as needed for the purpose it was collected for, or as the law requires. Inquiry records are normally deleted within ${RETENTION} of our last contact. Certain processing logs are kept for at least one year where the law requires it.
## 6. Security
We use reasonable technical and organisational safeguards to protect personal data. No method of transmission or storage is completely secure. If a personal data breach occurs, we will notify affected individuals and the authorities as required by law.
## 7. Your rights
Subject to applicable law, you may:
• ask for a summary of your personal data and how it is processed;
• ask us to correct, complete, update or erase it;
• withdraw your consent;
• nominate another person to exercise your rights if you die or become incapacitated;
• raise a grievance with us.
To exercise these rights, write to ${EMAIL}. We may need to verify your identity.
## 8. Children
The inquiry form is meant for people aged 18 or over. If you are under 18, please ask a parent or lawful guardian to contact us. We do not knowingly process a child's data without verifiable parental consent, and we do not track children or target advertising at them.
## 9. Visitors outside India
If you are in a region with its own data protection law, such as the European Economic Area or the United Kingdom, you may have additional rights, including to object to or restrict processing, to data portability and to complain to your local authority.
## 10. Changes
We may update this policy. The current version and its effective date will always appear on this page.`

const cookiesIntro = `This policy explains how ${DOMAIN} uses cookies and similar technologies. A cookie is a small text file that a website stores on your device.
## 1. Cookies we use`

const cookieRows = [
  ['Strictly necessary', 'Page delivery, security, form protection against spam, remembering your cookie choice', 'Session or up to 12 months', 'Not asked; the Website needs them'],
  ['Preferences', 'Remembering settings you choose', 'Up to 12 months', 'Asked'],
  ['Analytics', 'Understanding which pages are visited so we can improve them', 'Up to 24 months', 'Asked'],
  ['Marketing', 'Measuring or showing advertisements', 'Up to 12 months', 'Asked'],
]

const cookiesRest = `Preference, analytics and marketing cookies are set only if the Website uses those features and you agree.
## 2. Third-party cookies
Services embedded in the Website, such as analytics, maps or videos, may set their own cookies. Their providers' privacy policies apply to them.
## 3. Your choices
You can accept or reject optional cookies through the cookie banner, and change your choice later through the cookie settings link. You can also delete or block cookies in your browser. Blocking necessary cookies may stop parts of the Website from working.`

// highlights unfilled [placeholders]
const mark = (text) =>
  text.split(/(\[[^\]]+\])/).map((part, i) => (part.startsWith('[') ? <mark key={i}>{part}</mark> : part))

function Body({ text }) {
  const blocks = []
  let list = null
  text.split('\n').forEach((line, i) => {
    if (line.startsWith('• ')) {
      if (!list) blocks.push({ key: i, items: (list = []) })
      list.push(line.slice(2))
      return
    }
    list = null
    blocks.push({ key: i, line })
  })
  return blocks.map((b) =>
    b.items ? (
      <ul key={b.key}>{b.items.map((t) => <li key={t}>{mark(t)}</li>)}</ul>
    ) : b.line.startsWith('## ') ? (
      <h2 key={b.key}>{b.line.slice(3)}</h2>
    ) : (
      <p key={b.key}>{mark(b.line)}</p>
    ),
  )
}

export const legalPages = { privacy: 'Privacy Policy', terms: 'Terms and Conditions', cookies: 'Cookie Policy' }

export default function Legal({ page }) {
  return (
    <article className="company legal">
      <section>
        <h1>{legalPages[page]}</h1>
        <p className="effective">Effective date: {mark(EFFECTIVE)}</p>
        {page === 'terms' && <Body text={terms} />}
        {page === 'privacy' && <Body text={privacy} />}
        {page === 'cookies' && (
          <>
            <Body text={cookiesIntro} />
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>Category</th><th>Purpose</th><th>Duration</th><th>Consent</th></tr>
                </thead>
                <tbody>
                  {cookieRows.map((r) => (
                    <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Body text={cookiesRest} />
          </>
        )}
      </section>
    </article>
  )
}
