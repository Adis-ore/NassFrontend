// Resources page — points students to the NASS App for past questions & notes, plus an "Upload Material" form
import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import {
  RiSmartphoneLine, RiDownload2Line, RiQrCodeLine, RiCheckLine,
  RiBookOpenLine, RiFileList3Line, RiWifiOffLine, RiSearchLine,
  RiUploadCloud2Line, RiCloseLine, RiFileTextLine,
} from 'react-icons/ri'
import PageHero from '../components/shared/PageHero'
import { HERO_BG } from '../data/images'
import SectionTitle from '../components/shared/SectionTitle'
import AnimatedSection from '../components/shared/AnimatedSection'
import { NASS_APP_URL } from '../data/siteSettings'


const APP_FEATURES = [
  { icon: RiFileList3Line, text: 'Past questions for every course, sorted by department and level' },
  { icon: RiBookOpenLine, text: 'Lecture notes, handouts and NASS documents in one place' },
  { icon: RiSearchLine, text: 'Search by course code, title or department' },
  { icon: RiWifiOffLine, text: 'Save materials to read offline' },
]

const CATEGORIES = ['Past Questions', 'Lecture Notes', 'Handouts', 'Research Papers', 'Other']

const DEPARTMENTS = [
  'Biochemistry', 'Botany', 'Chemistry', 'Geology & Geophysics', 'Mathematics',
  'Microbiology', 'Physics', 'Statistics', 'Zoology', 'General (all departments)',
]

const LEVELS = ['100 Level', '200 Level', '300 Level', '400 Level', '500 Level']

// Year the material is from (e.g. the exam year for past questions) — this year back to 2010
const THIS_YEAR = new Date().getFullYear()
const YEARS = Array.from({ length: THIS_YEAR - 2010 + 1 }, (_, i) => String(THIS_YEAR - i))

const ACCEPTED_TYPES = '.pdf,.doc,.docx,.ppt,.pptx,.jpg,.jpeg,.png'
const MAX_FILE_MB = 20

const EMPTY_FORM = { name: '', title: '', courseCode: '', year: '', category: '', department: '', level: '' }

function formatSize(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

// ─── Get the App ──────────────────────────────────────────────────────────────
function GetTheApp() {
  return (
    <AnimatedSection className="glass rounded-2xl overflow-hidden">
      <div className="grid lg:grid-cols-[1.4fr_1fr]">
        {/* Copy + button */}
        <div className="p-8 sm:p-10 lg:p-12">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-olive bg-gold/20 px-3 py-1 rounded-full">
            <RiSmartphoneLine size={14} /> Now on the NASS App
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-nass-black mt-5 leading-tight">
            All your study materials, in your pocket
          </h2>
          <p className="text-nass-black/60 mt-3 leading-relaxed max-w-lg">
            Past questions, lecture notes and documents have moved to the NASS App. Download it to
            browse, search and save materials for every science department.
          </p>

          <ul className="mt-6 space-y-3">
            {APP_FEATURES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-sm text-nass-black/70">
                <span className="w-7 h-7 rounded-lg bg-gold/20 flex items-center justify-center shrink-0 text-[#7A5F00]">
                  <Icon size={15} />
                </span>
                <span className="pt-1">{text}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 mt-8">
            <a
              href={NASS_APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold !inline-flex items-center gap-2"
            >
              <RiDownload2Line size={16} /> Download the NASS App
            </a>
            <span className="text-xs text-nass-black/40 lg:hidden">or scan the QR code below</span>
          </div>
        </div>

        {/* QR code */}
        <div className="bg-surface-2/60 border-t lg:border-t-0 lg:border-l border-olive/15 p-8 sm:p-10 flex flex-col items-center justify-center text-center">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-olive/10">
            <QRCodeSVG
              value={NASS_APP_URL}
              size={176}
              fgColor="#1C1A10"
              bgColor="#FFFFFF"
              level="M"
              title="QR code to download the NASS App"
            />
          </div>
          <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-olive mt-5">
            <RiQrCodeLine size={14} /> Scan to download
          </p>
          <p className="text-xs text-nass-black/40 mt-1 max-w-[220px]">
            Point your phone camera at the code to open the download page.
          </p>
        </div>
      </div>
    </AnimatedSection>
  )
}

// ─── Upload Material ──────────────────────────────────────────────────────────
function UploadMaterial() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [file, setFile] = useState(null)
  const [fileError, setFileError] = useState('')
  const [dragging, setDragging] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const inputRef = useRef(null)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const pickFile = (f) => {
    if (!f) return
    if (f.size > MAX_FILE_MB * 1024 * 1024) {
      setFile(null)
      setFileError(`That file is ${formatSize(f.size)}. The limit is ${MAX_FILE_MB} MB.`)
      return
    }
    setFileError('')
    setFile(f)
  }

  const clearFile = () => {
    setFile(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!file) {
      setFileError('Please attach a file to upload.')
      return
    }
    // TODO: upload `file` + `form` to the backend (e.g. Supabase Storage) once it exists.
    setSubmitted(true)
  }

  const reset = () => {
    setForm(EMPTY_FORM)
    clearFile()
    setSubmitted(false)
  }

  return (
    <section id="upload" className="mt-20 scroll-mt-24">
      <SectionTitle
        center
        label="Contribute"
        title="Upload Material"
        subtitle="Have past questions, notes or handouts? Share them with fellow NASSITES. Every upload is reviewed by NASS before it appears in the app."
      />

      <AnimatedSection className="glass rounded-2xl p-6 sm:p-10 max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-8"
            >
              <div className="w-14 h-14 rounded-full bg-gold/25 text-[#7A5F00] flex items-center justify-center mx-auto">
                <RiCheckLine size={28} />
              </div>
              <h3 className="font-display text-xl font-bold text-nass-black mt-5">Thank you!</h3>
              <p className="text-nass-black/60 text-sm mt-2 max-w-sm mx-auto">
                Your material has been sent for review. Once approved it will be available in the NASS App.
              </p>
              <button type="button" onClick={reset} className="btn-ghost-gold mt-6">
                Upload another
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <div className="grid sm:grid-cols-3 gap-5">
                <Field label="Your name" htmlFor="up-name" optional>
                  <input id="up-name" type="text" value={form.name} onChange={update('name')} placeholder="e.g. Ada Okafor" className="nass-input" />
                </Field>
                <Field label="Course code" htmlFor="up-course">
                  <input id="up-course" type="text" required value={form.courseCode} onChange={update('courseCode')} placeholder="e.g. PHY 301" className="nass-input" />
                </Field>
                <Field label="Year" htmlFor="up-year">
                  <select id="up-year" required value={form.year} onChange={update('year')} className="nass-input">
                    <option value="" disabled>Select year</option>
                    {YEARS.map((y) => <option key={y}>{y}</option>)}
                  </select>
                </Field>
              </div>

              <Field label="Title" htmlFor="up-title">
                <input id="up-title" type="text" required value={form.title} onChange={update('title')} placeholder="e.g. Electromagnetism past questions 2019–2024" className="nass-input" />
              </Field>

              <div className="grid sm:grid-cols-3 gap-5">
                <Field label="Type" htmlFor="up-cat">
                  <select id="up-cat" required value={form.category} onChange={update('category')} className="nass-input">
                    <option value="" disabled>Select type</option>
                    {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                </Field>
                <Field label="Department" htmlFor="up-dept">
                  <select id="up-dept" required value={form.department} onChange={update('department')} className="nass-input">
                    <option value="" disabled>Select department</option>
                    {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
                  </select>
                </Field>
                <Field label="Level" htmlFor="up-level">
                  <select id="up-level" required value={form.level} onChange={update('level')} className="nass-input">
                    <option value="" disabled>Select level</option>
                    {LEVELS.map((l) => <option key={l}>{l}</option>)}
                  </select>
                </Field>
              </div>

              {/* Drop zone */}
              <div>
                <span className="block text-sm font-medium text-nass-black/80 mb-1.5">File</span>
                {file ? (
                  <div className="flex items-center gap-3 rounded-xl border border-olive/25 bg-white/70 p-4">
                    <span className="w-10 h-10 rounded-lg bg-gold/20 text-[#7A5F00] flex items-center justify-center shrink-0">
                      <RiFileTextLine size={20} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-nass-black truncate">{file.name}</p>
                      <p className="text-xs text-nass-black/50">{formatSize(file.size)}</p>
                    </div>
                    <button type="button" onClick={clearFile} aria-label="Remove file" className="p-2 rounded-lg text-nass-black/50 hover:text-nass-black hover:bg-olive/10 transition-colors">
                      <RiCloseLine size={18} />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="up-file"
                    onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(e) => { e.preventDefault(); setDragging(false); pickFile(e.dataTransfer.files?.[0]) }}
                    className={`block border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                      dragging ? 'border-[#7A5F00] bg-gold/10' : 'border-olive/30 hover:border-[#7A5F00]/60 hover:bg-gold/5'
                    }`}
                  >
                    <RiUploadCloud2Line size={36} className="mx-auto text-[#7A5F00]/70 mb-2" />
                    <p className="text-sm text-nass-black/70">
                      <span className="font-semibold text-[#7A5F00]">Click to choose a file</span> or drag and drop
                    </p>
                    <p className="text-xs text-nass-black/40 mt-1">PDF, Word, PowerPoint or images · up to {MAX_FILE_MB} MB</p>
                  </label>
                )}
                <input
                  ref={inputRef}
                  id="up-file"
                  type="file"
                  accept={ACCEPTED_TYPES}
                  onChange={(e) => pickFile(e.target.files?.[0])}
                  className="sr-only"
                />
                {fileError && <p className="text-xs text-red-600 mt-2" role="alert">{fileError}</p>}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                <button type="submit" className="btn-gold !inline-flex items-center justify-center gap-2">
                  <RiUploadCloud2Line size={16} /> Upload Material
                </button>
                <p className="text-xs text-nass-black/40">
                  By uploading you confirm you have the right to share this material.
                </p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </AnimatedSection>
    </section>
  )
}

function Field({ label, htmlFor, optional = false, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-nass-black/80 mb-1.5">
        {label} {optional && <span className="text-nass-black/35 font-normal">(optional)</span>}
      </label>
      {children}
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ResourcesPage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-bg min-h-screen"
    >
      <PageHero
        image={HERO_BG.resources}
        title="Resources & Downloads"
        subtitle="Past questions, lecture notes and documents are now on the NASS App."
        breadcrumbs={[{ label: 'Resources' }]}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 section-pad">
        <GetTheApp />
        <UploadMaterial />
      </div>
    </motion.div>
  )
}
