import { useState } from 'react'
import { books, subjects } from './books.js'

const subjectLabel = (id) => subjects.find((s) => s.id === id)?.label

function Hero({ kicker, title }) {
  return (
    <div className="cat-hero">
      <span>{kicker}</span>
      <h1>{title}</h1>
    </div>
  )
}

function AddButton({ book, list, toggle, label }) {
  const added = list.includes(book.id)
  return (
    <button className={added ? 'add added' : 'add'} onClick={() => toggle(book.id)} aria-pressed={added}>
      {added ? '✓ Added' : `+ ${label}`}
    </button>
  )
}

function Grid({ items, list, toggle }) {
  if (!items.length) return <p className="empty">No titles found. Try another subject or keyword.</p>
  return (
    <div className="book-grid">
      {items.map((b) => (
        <div className="book" key={b.id}>
          <a className="book-link" href={`#/book/${b.id}`}>
            <img className="cover" src={b.cover} alt={`${b.title} by ${b.author}`} loading="lazy" />
            <h3>{b.title}</h3>
            {b.subtitle && <p>{b.subtitle}</p>}
            <p>{b.author}</p>
          </a>
          <div className="meta">{b.isbn && `ISBN ${b.isbn}`}</div>
          <AddButton book={b} list={list} toggle={toggle} label="Add to enquiry" />
        </div>
      ))}
    </div>
  )
}

const Count = ({ n }) => <div className="count">{n} {n === 1 ? 'title' : 'titles'}</div>

export function BookPage({ id, list, toggle }) {
  const b = books.find((x) => x.id === id)
  if (!b) return <div className="catalogue"><p className="empty">Book not found. <a href="#/subjects">View all books</a></p></div>
  return (
    <div className="catalogue">
      <a className="back" href="#/subjects" onClick={(e) => { if (window.history.length > 1) { e.preventDefault(); window.history.back() } }}>← Back</a>
      <article className="book-detail">
        <img src={b.cover} alt={`${b.title} by ${b.author}`} />
        <div>
          <h1>{b.title}</h1>
          {b.subtitle && <h2>{b.subtitle}</h2>}
          <dl>
            <dt>Author</dt><dd>{b.author}</dd>
            <dt>Subject</dt><dd>{subjectLabel(b.subject)}</dd>
            {b.isbn && <><dt>ISBN</dt><dd>{b.isbn}</dd></>}
            <dt>Status</dt><dd>{b.status}</dd>
          </dl>
          <AddButton book={b} list={list} toggle={toggle} label="Add to enquiry" />
          <h3>Book Description</h3>
          <p>{b.description || 'Details will be updated soon.'}</p>
        </div>
      </article>
    </div>
  )
}

export function Subjects({ subject, setSubject, list, toggle }) {
  const items = books.filter((b) => subject === 'all' || b.subject === subject)
  const blurb = subjects.find((s) => s.id === subject)?.blurb
  return (
    <div className="catalogue">
      <Hero kicker="Discover" title="Browse by Subject" />
      <div className="pills">
        {subjects.map((s) => (
          <button key={s.id} className={s.id === subject ? 'pill active' : 'pill'} onClick={() => setSubject(s.id)}>{s.label}</button>
        ))}
      </div>
      {blurb && <p className="blurb">{blurb}</p>}
      <Count n={items.length} />
      <Grid items={items} list={list} toggle={toggle} />
    </div>
  )
}

export function Isbn({ list, toggle }) {
  const [q, setQ] = useState('')
  const digits = (v) => v.replace(/\D/g, '')
  const items = books.filter((b) => digits(b.isbn).includes(digits(q)))
  return (
    <div className="catalogue">
      <Hero kicker="Discover" title="Browse by ISBN" />
      <div className="search isbn-search">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Type an ISBN to filter" aria-label="Filter by ISBN" />
      </div>
      <Count n={items.length} />
      <div className="table-wrap">
        <table className="isbn-table">
          <thead>
            <tr><th>ISBN</th><th>Title</th><th>Subject</th><th>Status</th><th aria-label="Enquire" /></tr>
          </thead>
          <tbody>
            {items.map((b) => (
              <tr key={b.id}>
                <td className="mono">{b.isbn || '—'}</td>
                <td><a href={`#/book/${b.id}`}><strong>{b.title}</strong></a></td>
                <td>{subjectLabel(b.subject)}</td>
                <td>{b.status}</td>
                <td><AddButton book={b} list={list} toggle={toggle} label="Enquire" /></td>
              </tr>
            ))}
            {!items.length && <tr><td colSpan="5">No title matches that ISBN.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function SearchResults({ query, list, toggle }) {
  const w = query.trim().toLowerCase()
  const num = w.replace(/[-\s]/g, '')
  const items = books.filter(
    (b) =>
      [b.title, b.subtitle, b.author, subjectLabel(b.subject)].join(' ').toLowerCase().includes(w) ||
      (/^\d+$/.test(num) && b.isbn.replace(/-/g, '').includes(num)),
  )
  return (
    <div className="catalogue">
      <Hero kicker="Search" title={w ? `Results for “${query.trim()}”` : 'All titles'} />
      <Count n={items.length} />
      <Grid items={items} list={list} toggle={toggle} />
    </div>
  )
}
