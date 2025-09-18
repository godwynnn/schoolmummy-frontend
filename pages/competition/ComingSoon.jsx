import React from "react";
import Button from "../../components/Button";
import { motion } from "framer-motion";


export default function CompetitionComingSoon() {
 return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-white px-6">
      <motion.div
        className="max-w-2xl text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Heading */}
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold text-teal-600 mb-4"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Quiz Competitions Coming Soon 🎉
        </motion.h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed">
          Soon, schools, organizations, and community leaders will be able to{" "}
          <span className="text-teal-500 font-semibold">
            host exciting quiz competitions
          </span>{" "}
          right here on <span className="font-semibold">SchoolMummy</span>.
          Challenge minds, spark curiosity, and celebrate knowledge!
        </p>

        {/* Call to Action */}
        <Button to={'/feedback'} text={"Stay Notified 🚀"} className="!bg-teal-600 hover:!bg-teal-700 text-white font-semibold px-6 py-3 rounded-xl" />
          
     

        {/* Extra Excitement */}
        <motion.div
          className="mt-8 text-teal-500 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          Be the first to know when competitions launch!
        </motion.div>
      </motion.div>
    </div>
  );
}
