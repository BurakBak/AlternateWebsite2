import { Button } from "@/components/ui/button";
import { Mail } from "lucide-react";

const EMAIL = "info@alternatehrconsulting.com";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
        <p className="text-muted-foreground mb-8">{EMAIL}</p>
        <Button size="lg" asChild>
          <a href={`mailto:${EMAIL}`}>
            <Mail className="mr-2 h-5 w-5" />
            Email Us
          </a>
        </Button>
      </div>
    </section>
  );
}
