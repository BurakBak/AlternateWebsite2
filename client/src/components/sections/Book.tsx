import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Book() {
  return (
    <section id="book" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-lg overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5 p-8">
              <img
                src="/images/Book_Cover.JPG"
                alt="Blueprint for Transforming HR Book Cover"
                className="rounded-lg shadow-xl w-full h-full object-contain"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h2 className="text-3xl font-bold mb-6">
              Blueprint for Transforming HR Through AI and Evidence
            </h2>
            <p className="text-muted-foreground mb-6">
              A comprehensive guide to revolutionizing your people and talent
              solutions using artificial intelligence and evidence-based
              practices. Written by industry expert Burak Bakkaloglu, this book
              provides actionable insights and strategies for modern HR leaders
              and talent oriented board rooms.
            </p>

            <Button size="lg" asChild>
              <a
                href="https://www.amazon.com/Blueprint-Transforming-HR-Through-Evidence/dp/1966074468"
                target="_blank"
                rel="noopener noreferrer"
              >
                Order Now
              </a>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
