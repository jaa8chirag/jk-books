import { useEffect, useRef, useState } from 'react'
import logo from './assets/logo.png'
import Legal, { legalPages } from './Legal.jsx'
import { BookPage, Isbn, SearchResults, Subjects } from './Catalogue.jsx'
import { books, subjects } from './books.js'

const categories = [
  { label: 'Agriculture', icon: 'leaf', subject: 'agriculture' },
  { label: 'Business', icon: 'bank', subject: 'business' },
  { label: 'Education', icon: 'cap', subject: 'education' },
  { label: 'Engineering', icon: 'gear', subject: 'engineering' },
  { label: 'Law', icon: 'scales', subject: 'law' },
  { label: 'Medical', icon: 'medical', subject: 'medical' },
  { label: 'Science', icon: 'flask', subject: 'science' },
  { label: 'Social Science', icon: 'people', subject: 'social' },
]

// one cover from each category for the home page
const featured = subjects.slice(1).map((s) => ({ ...books.find((b) => b.subject === s.id), label: s.label }))

const quotes = [
  { text: 'A reader lives a thousand lives before he dies.', by: 'George R.R. Martin' },
  { text: 'A room without books is like a body without a soul.', by: 'Marcus Tullius Cicero' },
  { text: 'So many books, so little time.', by: 'Frank Zappa' },
  { text: 'Books are a uniquely portable magic.', by: 'Stephen King' },
]

const stats = [
  { value: '12,450', label: 'No. of Titles' },
  { value: '48', label: 'No. of Subjects' },
  { value: '1,280', label: 'No. of Authors' },
]

const icons = {
  leaf: <><path d="M3 15C3 7 8 3 15 3c0 8-4 12-12 12z" /><path d="M3 15l7-7" /></>,
  gear: <><circle cx="9" cy="9" r="2.5" /><circle cx="9" cy="9" r="5" /><path d="M9 1.500V4M9 14v2.500M1.500 9H4M14 9h2.500M3.700 3.700l1.800 1.800M12.500 12.500l1.800 1.800M14.300 3.700l-1.800 1.800M5.500 12.500l-1.800 1.800" /></>,
  scales: <><path d="M9 3v12M5 15h8M3 5h12" /><path d="M3 5l-2 5h4zM15 5l-2 5h4z" /></>,
  medical: <path d="M7 2h4v5h5v4h-5v5H7v-5H2V7h5z" />,
  people: <><circle cx="6.500" cy="6" r="2.500" /><path d="M2 15c0-3 2-5 4.500-5s4.500 2 4.500 5" /><circle cx="12.500" cy="7" r="2" /><path d="M12.500 11c2.200 0 3.500 1.700 3.500 4" /></>,
  cap: <><path d="M1 7l8-4 8 4-8 4z" /><path d="M4 9v4c0 1 2.2 2 5 2s5-1 5-2V9" /></>,
  flask: <><path d="M7 2h4M8 2v5l-4 7a1 1 0 0 0 1 1.5h8a1 1 0 0 0 1-1.5l-4-7V2" /><path d="M6 11h6" /></>,
  bank: <><path d="M2 7l7-4 7 4zM3 15h12M4 8v6M7.5 8v6M10.5 8v6M14 8v6" /></>,
}

const Icon = ({ name }) => (
  <svg className="cat-icon" viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
    {icons[name]}
  </svg>
)

const Chevron = ({ dir = 'down' }) => (
  <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={dir === 'down' ? 'M2.5 4.5L6 8l3.5-3.5' : dir === 'left' ? 'M7.5 2.5L4 6l3.5 3.5' : 'M4.5 2.5L8 6l-3.5 3.5'} />
  </svg>
)

const discoverItems = [{ label: 'Browse by Subject', page: 'subjects' }, { label: 'Browse by ISBN', page: 'isbn' }]
const helloItems = [{ label: 'Enquiry', page: 'enquiry' }, { label: 'Contact Details', page: 'contact' }]

function Dropdown({ label, items, onSelect, active }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const close = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  return (
    <div
      className={`dropdown${open ? ' open' : ''}${active ? ' active' : ''}`}
      ref={ref}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button className="nav-link" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {label} <Chevron />
      </button>
      <ul className="menu">
        {items.map((it) => (
          <li key={it.label}>
            <a href="#" onClick={(e) => { e.preventDefault(); setOpen(false); if (it.page) onSelect(it.page) }}>{it.label}</a>
          </li>
        ))}
      </ul>
    </div>
  )
}

const contacts = [
  { title: 'Visit', value: '2719, Chatta Pratap Singh, Kinari Bazar, Delhi – 110006', icon: 'pin' },
  { title: 'Call', value: '9266334795', href: 'tel:9266334795', icon: 'phone' },
  { title: 'Email', value: 'operations@jkbooks.co.in', href: 'mailto:operations@jkbooks.co.in', icon: 'mail' },
]

const contactIcons = {
  pin: <><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z" /><circle cx="12" cy="9.500" r="2.500" /></>,
  phone: <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
}

function Contact() {
  return (
    <article className="company contact">
      <section>
        <h1>Contact Details</h1>
        <div className="contact-grid">
          {contacts.map((c) => (
            <div className="contact-card" key={c.title}>
              <span className="contact-icon">
                <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{contactIcons[c.icon]}</svg>
              </span>
              <h3>{c.title}</h3>
              {c.href ? <a href={c.href}>{c.value}</a> : <p>{c.value}</p>}
            </div>
          ))}
        </div>
      </section>
    </article>
  )
}

const enquiryTypes = ['Book Enquiry', 'Bulk / Institutional Order', 'Author / Publishing', 'Other']
const emptyForm = { name: '', email: '', phone: '', type: enquiryTypes[0], message: '' }

function Enquiry({ list, toggle, clear }) {
  const [form, setForm] = useState(emptyForm)
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setSending(true)
    setError('')
    try {
      const titles = books.filter((b) => list.includes(b.id)).map((b) => `${b.title}${b.isbn ? ` (ISBN ${b.isbn})` : ''}`)
      const res = await fetch('/send-enquiry.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, titles }),
      })
      const out = await res.json().catch(() => ({}))
      if (!res.ok || !out.ok) throw new Error(out.error || 'Could not send your enquiry. Please try again.')
      setSent(true)
      clear()
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  if (sent) {
    return (
      <article className="company contact">
        <div className="thanks">
          <span className="contact-icon">
            <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.500 4.500L19 7.500" /></svg>
          </span>
          <h2>Thank you, {form.name.split(' ')[0]}!</h2>
          <p>Your enquiry has been received. Our team will get back to you shortly.</p>
          <button className="btn" onClick={() => { setForm(emptyForm); setSent(false) }}>Send another enquiry</button>
        </div>
      </article>
    )
  }

  return (
    <article className="company contact">
      <section>
        <h1>Enquiry</h1>
        <form className="form" onSubmit={submit}>
          <div className="field">
            <label htmlFor="name">Full Name *</label>
            <input id="name" required value={form.name} onChange={set('name')} placeholder="Your name" />
          </div>
          <div className="field">
            <label htmlFor="email">Email *</label>
            <input id="email" type="email" required value={form.email} onChange={set('email')} placeholder="you@example.com" />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone</label>
            <input id="phone" type="tel" pattern="[0-9+\-\s]{7,15}" value={form.phone} onChange={set('phone')} placeholder="Phone number" />
          </div>
          <div className="field">
            <label htmlFor="type">Enquiry Type</label>
            <select id="type" value={form.type} onChange={set('type')}>
              {enquiryTypes.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          {list.length > 0 && (
            <div className="field full">
              <label>Selected Titles ({list.length})</label>
              <ul className="selected">
                {books.filter((b) => list.includes(b.id)).map((b) => (
                  <li key={b.id}>
                    <span>{b.title} {b.isbn && <small>ISBN {b.isbn}</small>}</span>
                    <button type="button" onClick={() => toggle(b.id)} aria-label={`Remove ${b.title}`}>×</button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="field full">
            <label htmlFor="message">Message *</label>
            <textarea id="message" required rows="6" value={form.message} onChange={set('message')} placeholder="Tell us what you are looking for (title, ISBN, quantity, etc.)" />
          </div>
          <input type="text" name="website" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px' }} value={form.website || ''} onChange={set('website')} />
          <div className="field full">
            {error && <p role="alert" style={{ color: '#b00020', margin: '0 0 10px' }}>{error}</p>}
            <button className="btn" type="submit" disabled={sending}>{sending ? 'Sending…' : 'Submit Enquiry'}</button>
          </div>
        </form>
      </section>
    </article>
  )
}

function Company() {
  return (
    <article className="company">
      <section>
        <h1>Our Company</h1>
        <p>J.K. Books is an academic publisher built on a straightforward idea: a good book can change how a person learns. We create textbooks and reference titles for undergraduate, graduate and postgraduate students, designed to make difficult subjects clear, approachable and genuinely interesting.</p>
        <p>Our authors are teachers, researchers and industry professionals who bring classroom experience and real-world practice to every page. Each manuscript goes through careful editorial review, so the finished book is accurate and easy to follow.</p>
        <p>We believe that learning should be active. That's why our titles are shaped around worked examples, case studies, practice questions and researches that invite readers to take part, test their understanding and apply what they have learned.</p>
        <p>From university lecture halls to self-study desks, J.K. Books is trusted by learners and educators who want dependable material and a better way to master their subjects.</p>
      </section>
      <section>
        <h2>Our Purpose</h2>
        <p>Our purpose is to make high-quality knowledge widely accessible and to give it the power to drive progress. We believe that well-communicated research can improve all industrial sectors such as health and nutrition, environment, engineering, agriculture, commerce, law, etc. and inspire the next generation of discoveries.</p>
        <p>By connecting authors with readers across borders and disciplines, we aim to:</p>
        <ul>
          <li>Support the growth of science and technology through publications that inform, educate and inspire.</li>
          <li>Empower researchers and educators with reliable resources for teaching and learning.</li>
          <li>Foster collaboration between institutions, experts and fields of study.</li>
          <li>Contribute to a more knowledgeable, innovative and sustainable world.</li>
        </ul>
      </section>
    </article>
  )
}

const readPage = () => window.location.hash.replace(/^#\/?/, '') || 'home'
const pageNames = ['home', 'company', 'enquiry', 'contact', 'subjects', 'isbn', 'search', ...Object.keys(legalPages)]

function usePage() {
  const [hash, setHash] = useState(readPage)
  useEffect(() => {
    const onChange = () => { setHash(readPage()); window.scrollTo({ top: 0 }) }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  const setPage = (p) => { window.location.hash = p === 'home' ? '/' : `/${p}` }
  return [pageNames.includes(hash) || /^book\/\d+$/.test(hash) ? hash : 'home', setPage]
}

export default function App() {
  const [page, setPage] = usePage()
  const [subject, setSubject] = useState('all')
  const [query, setQuery] = useState('')
  const [list, setList] = useState([])
  const toggle = (id) => setList((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]))
  const openSubject = (id) => (e) => { e.preventDefault(); setSubject(id); setPage('subjects') }
  const search = (e) => { e.preventDefault(); setPage('search') }
  const show = (p) => (e) => { e.preventDefault(); setPage(p); window.scrollTo({ top: 0 }) }
  const [idx, setIdx] = useState(1)
  const go = (d) => setIdx((i) => (i + d + quotes.length) % quotes.length)

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % quotes.length), 6000)
    return () => clearInterval(t)
  }, [])

  const q = quotes[idx]

  const nav = (
    <nav className="nav">
      <a href="#" className={page === 'home' ? 'active' : ''} onClick={show('home')}>Home</a>
      <a href="#" className={page === 'company' ? 'active' : ''} onClick={show('company')}>Our Company</a>
      <Dropdown label="Discover" items={discoverItems} active={page === 'subjects' || page === 'isbn'} onSelect={(p) => { setSubject('all'); setPage(p) }} />
      <Dropdown label="Say Hello" items={helloItems} active={page === 'contact' || page === 'enquiry'} onSelect={(p) => { setPage(p); window.scrollTo({ top: 0 }) }} />
    </nav>
  )

  return (
    <div className="page">
      <div className="frame">
        {/* Header */}
        <header className="header">
          <a href="#" className="brand" onClick={show('home')}><img className="logo" src={logo} alt="J.K. Books" /></a>
          <form className="search-wrap" onSubmit={search} role="search">
            <label htmlFor="search">Search</label>
            <div className="search">
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="6.5" cy="6.5" r="4" /><path d="M10 10l3.5 3.5" />
              </svg>
              <input id="search" type="search" placeholder="Enter Title, ISBN or keyword" value={query} onChange={(e) => setQuery(e.target.value)} />
            </div>
          </form>
        </header>

        {page !== 'home' && nav}

        {page === 'home' ? (
          <>
        {/* Main */}
        <section className="main">
          <aside className="sidebar">
            <div>
              <h2>Categories</h2>
              <ul>
                {categories.map((c) => (
                  <li key={c.label}><a href="#/subjects" onClick={openSubject(c.subject)}><Icon name={c.icon} />{c.label}</a></li>
                ))}
              </ul>
            </div>
            <button className="btn" onClick={openSubject('all')}>Learn More</button>
          </aside>

          <div className="hero-wrap">
            <div className="hero">
              <div key={idx} className="quote">
                <blockquote>“{q.text}”</blockquote>
                <cite>— {q.by}</cite>
              </div>
              <div className="dots">
                {quotes.map((_, i) => (
                  <button key={i} className={i === idx ? 'dot active' : 'dot'} onClick={() => setIdx(i)} aria-label={`Slide ${i + 1}`} />
                ))}
              </div>
              <div className="arrows">
                <button onClick={() => go(-1)} aria-label="Previous"><Chevron dir="left" /></button>
                <button onClick={() => go(1)} aria-label="Next"><Chevron dir="right" /></button>
              </div>
            </div>
          </div>
        </section>

        {nav}

        {/* Featured */}
        <section className="featured">
          <div className="featured-head">
            <h2>Featured Books</h2>
            <a href="#/subjects" onClick={openSubject('all')}>View all books →</a>
          </div>
          <div className="featured-grid">
            {featured.map((b) => (
              <a key={b.id} className="feature" href={`#/book/${b.id}`}>
                <img src={b.cover} alt={`${b.title} by ${b.author}`} />
                <span>{b.label}</span>
                <h3>{b.title}</h3>
              </a>
            ))}
          </div>
        </section>

        {/* Stats */}
        <section className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="num">{s.value}</div>
              <div className="lbl">{s.label}</div>
            </div>
          ))}
        </section>
          </>
        ) : (
          <>

            {page === 'company' && <Company />}
            {page === 'contact' && <Contact />}
            {page === 'enquiry' && <Enquiry list={list} toggle={toggle} clear={() => setList([])} />}
            {page === 'subjects' && <Subjects subject={subject} setSubject={setSubject} list={list} toggle={toggle} />}
            {page === 'isbn' && <Isbn list={list} toggle={toggle} />}
            {page === 'search' && <SearchResults query={query} list={list} toggle={toggle} />}
            {page.startsWith('book/') && <BookPage id={Number(page.slice(5))} list={list} toggle={toggle} />}
            {legalPages[page] && <Legal page={page} />}
          </>
        )}

        {list.length > 0 && page !== 'enquiry' && (
          <button className="basket" onClick={() => setPage('enquiry')}>Enquiry list ({list.length}) →</button>
        )}

        <footer className="footer">
          <span>© {new Date().getFullYear()} J.K. Books. All rights reserved.</span>
          <div className="footer-links">
            {Object.entries(legalPages).map(([key, label]) => (
              <a key={key} href="#" className={page === key ? 'active' : ''} onClick={show(key)}>{label}</a>
            ))}
          </div>
        </footer>
      </div>
    </div>
  )
}
