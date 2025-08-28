"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-white via-sky-50/40 to-rose-50/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Dark section inspired by mobile app */}
        <motion.div
          className="bg-gradient-to-br from-[#2a2d34] via-[#1f2228] to-[#2a2d34] rounded-2xl p-12 text-center mb-8 ring-1 ring-white/5"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Care?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Join thousands of caregivers who are already using Nestloop to
            provide better care for children.
          </p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#f8845b] via-[#f4b75a] to-[#9f6b99] text-white hover:opacity-90"
            >
              Join the waitlist
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                window.location.href = "#features";
              }}
              className="border-white text-black hover:bg-white hover:text-[#2a2d34]"
            >
              Explore Features
            </Button>
          </motion.div>
        </motion.div>

        {/* Additional info section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p className="text-[#2a2d34]/60 text-sm">
            No credit card required • 30-day free trial • Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
