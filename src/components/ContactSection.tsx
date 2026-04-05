import { useState, FormEvent } from "react";
import { Mail, Phone, Github, Linkedin, Download, Send, CheckCircle, AlertCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import ScrollReveal from "./ScrollReveal";
import TextReveal from "./TextReveal";
import { toast } from "sonner";

const contactInfo = [
  { icon: Mail, label: "thisisakhilkotyada@gmail.com", href: "mailto:thisisakhilkotyada@gmail.com" },
  { icon: Phone, label: "+918317609312", href: "tel:+918317609312" },
  { icon: Github, label: "github.com/akhilkotyada", href: "https://github.com/akhilkotyada" },
  { icon: Linkedin, label: "linkedin.com/in/akhilkotyada", href: "https://linkedin.com/in/akhilkotyada" },
];

// ── EmailJS Configuration ──
// Replace these with your actual EmailJS credentials:
// 1. Sign up at https://www.emailjs.com
// 2. Create an Email Service (Gmail, Outlook, etc.) → copy the Service ID
// 3. Create an Email Template with variables: {{from_name}}, {{from_email}}, {{message}}
// 4. Copy your Public Key from Account → General
const EMAILJS_SERVICE_ID = "service_b8l1ute";   // e.g. "service_abc123"
const EMAILJS_TEMPLATE_ID = "template_nvkz5me"; // e.g. "template_xyz789"
const EMAILJS_PUBLIC_KEY = "Rbg6gAw7jWQ69oYj8";    // e.g. "aBcDeFgHiJkLmN"

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSending(true);

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_email: "thisisakhilkotyada@gmail.com",
        },
        EMAILJS_PUBLIC_KEY
      );
      toast.success("Message sent successfully! I'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("EmailJS error:", error);
      toast.error("Failed to send message. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-mono font-medium tracking-wider uppercase glass-subtle text-primary mb-4">
            Get In Touch
          </span>
        </ScrollReveal>

        <TextReveal as="h2" className="text-3xl md:text-5xl font-bold mb-12 text-foreground" delay={0.1}>
          Let's Work Together
        </TextReveal>

        <div className="grid lg:grid-cols-2 gap-10">
          <ScrollReveal delay={0.1}>
            <form onSubmit={handleSubmit} className="glass rounded-xl p-6 md:p-8 space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all text-sm"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  maxLength={255}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all text-sm"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">Message</label>
                <textarea
                  id="message"
                  required
                  maxLength={1000}
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all text-sm resize-none"
                />
              </div>
              <button type="submit" disabled={sending} className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
                <Send size={16} />
                {sending ? "Sending..." : "Let's Work Together"}
              </button>
            </form>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="space-y-6">
              <div className="glass rounded-xl p-6 md:p-8">
                <h3 className="text-xl font-semibold text-foreground mb-6">Contact Info</h3>
                <div className="space-y-4">
                  {contactInfo.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors duration-300 group"
                    >
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 bg-primary/10 transition-all duration-300 group-hover:scale-110">
                        <item.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm">{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              <a
                href="#"
                className="btn-outline-glow w-full flex items-center justify-center gap-2"
                download
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
