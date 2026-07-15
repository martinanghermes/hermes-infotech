import { useState, type FormEvent } from 'react';
import { Reveal } from '../components/Reveal';
import { Mail, Phone, MapPin, Send, Building2, CheckCircle2 } from 'lucide-react';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: Connect this form to your backend or Supabase to store/send messages.
    // For now, we simulate a successful submission.
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-blue/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-purple/10 rounded-full blur-3xl" />
      </div>

      <div className="container-max">
        <Reveal className="text-center mb-14">
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl">
            Get In <span className="accent-text">Touch</span>
          </h2>
          <p className="mt-4 text-navy-500/60 dark:text-navy-100/60 max-w-2xl mx-auto">
            Have a project in mind? Let's talk. Reach out and our team will get back to you within 24 hours.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Contact Form */}
          <Reveal>
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <h3 className="font-display font-bold text-xl mb-6">Send Us a Message</h3>
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4" />
                  <p className="font-display font-bold text-lg">Message Sent!</p>
                  <p className="text-sm text-navy-500/60 dark:text-navy-100/60 mt-2">
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20 outline-none transition-all bg-transparent"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20 outline-none transition-all bg-transparent"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl glass border border-white/10 focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/20 outline-none transition-all bg-transparent resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-3.5 accent-bg text-white font-semibold rounded-xl shadow-lg shadow-accent-blue/30 hover:shadow-xl hover:shadow-accent-blue/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Submit
                  </button>
                </form>
              )}
            </div>
          </Reveal>

          {/* Office Details */}
          <Reveal delay={0.15}>
            <div className="glass-card rounded-2xl p-6 sm:p-8 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl accent-bg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-display font-bold text-xl">SINGAPORE OFFICE</h3>
              </div>

              <div className="space-y-5 flex-grow">
                <div>
                  <p className="font-display font-semibold text-base mb-1">Hermes Inc Pte. Ltd.</p>
                  <div className="flex items-start gap-3 text-sm text-navy-500/70 dark:text-navy-100/70">
                    <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 accent-text" />
                    <span>
                      10 Anson Road #22-15, International Plaza, Singapore-079903
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-sm text-navy-500/70 dark:text-navy-100/70">
                  <Phone className="w-5 h-5 flex-shrink-0 accent-text" />
                  <a href="tel:+6584505354" className="hover:accent-text transition-colors">
                    +65 8450 5354
                  </a>
                </div>

                <div className="flex items-center gap-3 text-sm text-navy-500/70 dark:text-navy-100/70">
                  <Mail className="w-5 h-5 flex-shrink-0 accent-text" />
                  <a href="mailto:martin@hermesinfotech.online" className="hover:accent-text transition-colors break-all">
                    martin@hermesinfotech.online
                  </a>
                </div>
              </div>

              {/* Map placeholder — TODO: Replace with embedded Google Map iframe if desired */}
              <div className="mt-6 rounded-xl overflow-hidden h-48 bg-accent-gradient-soft flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-10 h-10 accent-text mx-auto mb-2" />
                  <p className="text-sm font-medium text-navy-500/60 dark:text-navy-100/60">
                    International Plaza, Singapore
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
