import { MdClose, MdMenu, MdKeyboardArrowDown } from "react-icons/md";
import { IoPersonOutline } from "react-icons/io5";
import { PiShoppingCartLight } from "react-icons/pi";
import { RiHeartLine } from "react-icons/ri";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NavComponent = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="px-5 sm:px-8 md:px-12 lg:px-20 xl:px-25 py-4 sm:py-5">
      <nav className="flex justify-between items-center font-sans">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="font-Lufga font-semibold text-[30px] sm:text-[34px] md:text-[37px] lg:text-[39.6px] text-[#1E1E1E]"
        >
          NAYRA.
        </motion.div>

        {/* Desktop Navigation */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="hidden md:block"
        >
          <ul className="flex gap-4 lg:gap-6 items-center">
            <li className="text-3xs font-stretch-expanded">Lookbook</li>

            <li className="text-3xs font-stretch-expanded">Collections</li>

            <li className="text-3xs font-stretch-expanded">Our Story</li>

            <li className="flex gap-1 items-center font-stretch-expanded">
              <span className="text-3xs">NGN</span>

              <MdKeyboardArrowDown className="text-sm" />
            </li>
          </ul>
        </motion.div>

        {/* Icons */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex gap-3 sm:gap-4 md:gap-6 items-center"
        >
          <span className="text-xl sm:text-2xl text-[#5c4033]">
            <IoPersonOutline />
          </span>

          <span className="text-xl sm:text-2xl text-[#5c4033]">
            <RiHeartLine />
          </span>

          <span className="text-xl sm:text-2xl text-[#5c4033]">
            <PiShoppingCartLight />
          </span>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl sm:text-3xl text-[#5c4033]"
          >
            {menuOpen ? <MdClose /> : <MdMenu />}
          </button>
        </motion.div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="md:hidden mt-5 border-t border-gray-200 pt-5 overflow-hidden"
          >
            <motion.ul
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.08,
                  },
                },
              }}
              className="flex flex-col gap-5 text-[#1E1E1E]"
            >
              {/* Lookbook */}
              <motion.li
                variants={{
                  hidden: { opacity: 0, x: -15 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.3 }}
                className="text-sm font-stretch-expanded"
              >
                Lookbook
              </motion.li>

              {/* Collections */}
              <motion.li
                variants={{
                  hidden: { opacity: 0, x: -15 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.3 }}
                className="text-sm font-stretch-expanded"
              >
                Collections
              </motion.li>

              {/* Our Story */}
              <motion.li
                variants={{
                  hidden: { opacity: 0, x: -15 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.3 }}
                className="text-sm font-stretch-expanded"
              >
                Our Story
              </motion.li>

              {/* Currency */}
              <motion.li
                variants={{
                  hidden: { opacity: 0, x: -15 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-1 text-sm font-stretch-expanded"
              >
                <span>NGN</span>
                <MdKeyboardArrowDown />
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NavComponent;
