import { CheckCircle } from '@phosphor-icons/react';
import { AnimatePresence, motion } from 'motion/react';
import { useStore } from '../context/StoreContext';

export function ToastBanner() {
  const { toastMessage } = useStore();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.22 }}
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-5 z-50 flex items-center gap-2.5 border border-[#B18A55] bg-[#641829] px-5 py-3 text-xs font-semibold tracking-[0.06em] text-[#FBECE3] shadow-lg"
        >
          <CheckCircle size={17} weight="light" className="text-[#B18A55]" />
          <span>{toastMessage}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
