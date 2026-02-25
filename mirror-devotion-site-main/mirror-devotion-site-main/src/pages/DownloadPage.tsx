import Layout from "@/components/Layout";
import { Download } from "lucide-react";

const downloadCategories = [
  { id: "video", title: "व्हिडीओ", href: "#" },
  { id: "banners", title: "बॅनर आणि पोस्टर्स", href: "#" },
  { id: "instrumentals", title: "Instrumentals", href: "#" },
  { id: "cdr", title: "CDR Files", href: "#" },
];

const DownloadPage = () => {
  return (
    <Layout>
      <section className="py-12 md:py-16 bg-background min-h-[70vh]">
        <div className="max-w-4xl mx-auto px-4 lg:px-6">
          <h1 className="text-2xl md:text-3xl font-bold font-devanagari text-foreground mb-8 text-center">
            Download
          </h1>

          <div className="grid gap-6 sm:grid-cols-2">
            {downloadCategories.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-card border border-border shadow-lg p-8 flex flex-col items-center justify-center text-center min-h-[160px]"
              >
                <h2 className="text-lg md:text-xl font-semibold text-secondary font-devanagari mb-6">
                  {item.title}
                </h2>
                <a
                  href={item.href}
                  className="inline-flex items-center gap-2 gradient-primary text-primary-foreground px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-[1.02] transition-all duration-200 glow-shadow text-sm"
                >
                  <Download className="h-4 w-4" />
                  डाउनलोड
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default DownloadPage;
