import Layout from "@/components/Layout";
import { MapPin, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "संदेश पाठवला!", description: "आम्ही लवकरच तुमच्याशी संपर्क साधू." });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Layout>
      {/* Hero image */}
      <div className="relative w-full h-[300px] md:h-[400px] overflow-hidden">
        <img
          src="https://maharashtrasahajayoga.org/wp-content/uploads/2022/03/Pratishthan-1-1536x690.jpg"
          alt="Pratishthan Sahajayoga Pune"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
          <div className="section-divider mb-3" />
          <h1 className="text-3xl md:text-4xl font-bold font-devanagari text-card">
            संपर्क
          </h1>
          <p className="text-card/80 text-sm mt-1">Contact Us</p>
        </div>
      </div>

      <section className="py-16 bg-section-alt">
        <div className="max-w-5xl mx-auto px-4 lg:px-6">
          <div className="grid md:grid-cols-2 gap-10">
            {/* Contact Info + Form */}
            <div className="space-y-8">
              {/* Address card */}
              <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1 text-sm">
                      H H Shri Mataji Nirmaladevi Sahajayoga Trust
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      PRATISHTHAN, NDA Road, Chandani-Chowk, Pune,
                      Maharashtra 411058
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-6 shadow-sm border border-border space-y-4">
                <h3 className="font-semibold text-foreground font-devanagari mb-2">संदेश पाठवा</h3>
                <input
                  type="text"
                  placeholder="आपले नाव"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  required
                />
                <input
                  type="email"
                  placeholder="ईमेल"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  required
                />
                <textarea
                  placeholder="संदेश"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-input bg-background text-foreground text-sm resize-none focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                  required
                />
                <button
                  type="submit"
                  className="w-full gradient-primary text-primary-foreground py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-[1.01] transition-all duration-200 flex items-center justify-center gap-2 glow-shadow"
                >
                  <Send className="h-4 w-4" />
                  संदेश पाठवा
                </button>
              </form>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-border h-full min-h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.2!2d73.78!3d18.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x895d439ed6e1a!2sPratishthan%20Sahajayoga%20Pune!5e0!3m2!1sen!2sin!4v1706000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Pratishthan Location"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
