import { motion } from 'framer-motion';
import SectionHeader from '../SectionHeader';
import { useContactForm } from '../../hooks/useContactForm';
import { contactLinks } from '../../data/contactData';

const Contact = () => {
  const { form, updateField, submitForm, isSubmitting, submitted } = useContactForm();

  return (
    <section id="contact" className="px-6 pb-24 pt-16">
      <SectionHeader eyebrow="Contact" title="Let's Build Something Intelligent" subtitle="Recruiter, founder, or collaborator—drop a message and I'll respond." />
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        <form onSubmit={submitForm} className="space-y-4 rounded-xl border border-space-700 bg-space-900/70 p-6">
          <input required value={form.name} onChange={(event) => updateField('name', event.target.value)} placeholder="Name" className="w-full rounded-lg border border-space-700 bg-space-800 px-4 py-3 text-sm text-slate-100 outline-none focus:border-nebula-400" />
          <input required type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} placeholder="Email" className="w-full rounded-lg border border-space-700 bg-space-800 px-4 py-3 text-sm text-slate-100 outline-none focus:border-nebula-400" />
          <textarea required rows={6} value={form.message} onChange={(event) => updateField('message', event.target.value)} placeholder="Message" className="w-full rounded-lg border border-space-700 bg-space-800 px-4 py-3 text-sm text-slate-100 outline-none focus:border-nebula-400" />
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} disabled={isSubmitting} className="rounded-lg bg-nebula-500 px-5 py-2.5 text-sm font-medium text-white hover:bg-nebula-400 disabled:opacity-60">
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </motion.button>
          {submitted && <p className="text-xs text-emerald-300">Message sent successfully. I'll reply soon.</p>}
        </form>
        <aside className="rounded-xl border border-space-700 bg-space-900/70 p-6">
          <p className="text-sm text-slate-200">Direct channels</p>
          <ul className="mt-4 space-y-4">
            {contactLinks.map((link) => (
              <li key={link.id}>
                <p className="text-xs uppercase tracking-wider text-nebula-400">{link.label}</p>
                <a href={link.href} target="_blank" rel="noreferrer" className="text-sm text-slate-100 transition hover:text-nebula-400">{link.value}</a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
};

export default Contact;
