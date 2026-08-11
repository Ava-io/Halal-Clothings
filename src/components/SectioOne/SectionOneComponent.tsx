import sectionImage from "../../assets/Rectangle 2.png";
import { motion } from "framer-motion";

const SectionOneComponent = () => {
  return (
    <div className="mt-24 sm:mt-32 md:mt-40 px-5 sm:px-8 md:px-12 lg:px-20 xl:px-25 ">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-6xl mx-auto"
      >
        <div className="flex flex-col lg:flex-row bg-[#dedad2] rounded-[25px] p-5 sm:p-8 md:p-10 lg:p-12 gap-8 lg:gap-12">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col items-start justify-center w-full lg:w-1/2"
          >
            <span className="text-xs sm:text-sm md:text-base tracking-wider">
              LOOK & DISCOVER
            </span>
            <span className="mt-1 text-2xl sm:text-3xl md:text-4xl font-semibold">
              THE NAYRAS LOOKBOOK
            </span>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-4 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl"
            >
              Curated edits from our collection from minimalist everyday drapes
              to statement occasion pieces. Explore every abaya, styled the way
              our habibtys wear it.
            </motion.p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-6 bg-black text-white px-5 py-3 sm:px-6 sm:py-4 rounded-lg text-sm sm:text-base"
            >
              EXPLORE THE LOOKS
            </motion.button>
          </motion.div>
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="w-full lg:w-1/2"
          >
            <img
              src={sectionImage}
              alt="Nayra Lookbook"
              className="w-full h-87.5 sm:h-112.5 md:h-125 lg:h-137.5 object-cover rounded-[25px]"
            />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default SectionOneComponent;
