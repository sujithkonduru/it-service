
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import logo from './assets/navbar/logos2.png'
const DURATION = 2000;

export default function IntroLoader() {
  const [visible, setVisible] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, DURATION);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previous;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          role="status"
          aria-label="Loading Stackenzo"
          exit={{
            opacity: 0,
            transition: {
              duration: 0.45,
              delay: reduced ? 0 : 0.35,
            },
          }}
          className="
            fixed inset-0 z-[9999]
            flex items-center justify-center
            overflow-hidden
            bg-white
          "
        >
          {/* Background glow */}
          <motion.div
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: "easeOut" }}
            className="
              absolute h-72 w-72
              rounded-full
              bg-[#2B53B4]/30
              blur-[90px]
              sm:h-96 sm:w-96
            "
          />

          {/* Rotating rings */}
          {!reduced && (
            <>
              <motion.span
                initial={{ scale: 0.5, opacity: 0, rotate: 0 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  rotate: 360,
                }}
                transition={{
                  rotate: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  },
                  default: { duration: 0.8 },
                }}
                className="
                  absolute h-64 w-64
                  rounded-full
                  border border-transparent
                  border-t-[#55B1FC]
                  border-b-[#2B53B4]/40
                  sm:h-96 sm:w-96
                "
              />

              <motion.span
                initial={{ scale: 0.5, opacity: 0, rotate: 0 }}
                animate={{
                  scale: 1,
                  opacity: 1,
                  rotate: -360,
                }}
                transition={{
                  rotate: {
                    duration: 6,
                    repeat: Infinity,
                    ease: "linear",
                  },
                  default: { duration: 0.8 },
                }}
                className="
                  absolute h-72 w-72
                  rounded-full
                  border border-transparent
                  border-l-[#55B1FC]/70
                  border-r-[#2B53B4]/30
                  sm:h-[28rem] sm:w-[28rem]
                "
              />
            </>
          )}

          {/* Logo animation */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.15,
              y: 50,
              rotate: -12,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              rotate: 0,
            }}
            exit={
              reduced
                ? { opacity: 0 }
                : {
                    scale: 12,
                    opacity: 0,
                    transition: {
                      duration: 0.8,
                      ease: [0.7, 0, 0.84, 0],
                    },
                  }
            }
            transition={{
              delay: 0.15,
              type: "spring",
              stiffness: 120,
              damping: 12,
            }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Actual image logo */}
            <motion.img
              src={logo}
              alt="Stackenzo"
              className="
                w-40 h-auto
                object-contain
                drop-shadow-[0_0_25px_rgba(85,177,252,0.35)]
                sm:w-56
              "
              animate={
                reduced
                  ? {}
                  : {
                      filter: [
                        "drop-shadow(0 0 10px #2B53B4)",
                        "drop-shadow(0 0 30px #55B1FC)",
                        "drop-shadow(0 0 10px #2B53B4)",
                      ],
                    }
              }
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Department text */}
            <motion.span
              initial={{
                opacity: 0,
                letterSpacing: "1em",
              }}
              animate={{
                opacity: 1,
                letterSpacing: "0.35em",
              }}
              transition={{
                delay: 0.9,
                duration: 0.7,
              }}
              className="
                mt-4
                whitespace-nowrap
                pl-[0.35em]
                text-[11px]
                font-medium
                text-[#55B1FC]
                sm:text-sm
              "
            >
              IT DEPARTMENT
            </motion.span>

            {/* Loading progress */}
            <span
              className="
                mt-7 h-[2px] w-40
                overflow-hidden rounded-full
                bg-white/10 sm:w-56
              "
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: DURATION / 1000,
                  ease: "easeInOut",
                }}
                className="
                  block h-full origin-left
                  bg-gradient-to-r
                  from-[#2B53B4]
                  to-[#55B1FC]
                "
              />
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
