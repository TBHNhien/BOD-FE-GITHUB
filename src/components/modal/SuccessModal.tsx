import { useEffect } from "react";
import Lottie from "lottie-react";
import { AnimatePresence, motion } from "framer-motion";
import successAnimation from "@/public/images/animation/success.json";

type Props = {
  open: boolean;
  onClose: () => void;
  title?: string;
  subTitle?: string;
  textButton?: string;
  widthIcon?: number;
  heightIcon?: number;
  autoCloseMs?: number;
};

export default function SuccessModal(props: Props) {
  const {
    open,
    onClose,
    title,
    subTitle,
    textButton,
    widthIcon = 150,
    heightIcon = 150,
    autoCloseMs = 5500,
  } = props;

  useEffect(() => {
    if (!open) return;

    const timer = setTimeout(() => {
      onClose();
    }, autoCloseMs);

    return () => clearTimeout(timer);
  }, [open, autoCloseMs, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
          />

          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.div
              className="relative w-full max-w-[450px] rounded-[16px] bg-white p-6 shadow-lg"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <div className="text-center">
                <Lottie
                  animationData={successAnimation}
                  loop={false}
                  autoPlay
                  style={{
                    width: widthIcon,
                    height: heightIcon,
                    margin: "0 auto",
                  }}
                />

                <h2 className="mt-3 text-xl font-bold text-[#0A0A0A]">
                  {title ?? "Thank you!"}
                </h2>

                {subTitle && (
                  <p className="mt-2 text-sm leading-6 text-[#525252]">
                    {subTitle}
                  </p>
                )}

                <button
                  onClick={onClose}
                  className="mt-6 inline-flex h-10 items-center justify-center rounded-[8px] bg-[#EB5E25] px-5 text-sm text-white"
                >
                  {textButton ?? "Close"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}