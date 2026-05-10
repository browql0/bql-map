import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, QrCode } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';
import useStore from '../context/useStore';
import { t } from '../utils/translations';

export default function QRModal() {
  const { qrTarget, setQrTarget, language } = useStore();
  const qrRef = useRef();

  if (!qrTarget) return null;

  const getQRValue = () => {
    if (qrTarget.type === 'spot' && qrTarget.location) {
      const { coordinates } = qrTarget.location;
      return `https://www.google.com/maps/search/?api=1&query=${coordinates[0]},${coordinates[1]}`;
    }
    if (qrTarget.type === 'city') {
      return `https://maps.google.com/?q=${qrTarget.city?.name || 'Morocco'}`;
    }
    return 'https://maps.google.com/?q=Morocco';
  };

  const getTitle = () => {
    if (qrTarget.type === 'spot') return qrTarget.location?.name || 'Location';
    if (qrTarget.type === 'city') return qrTarget.city?.name || 'City';
    return 'Morocco Map';
  };

  const downloadQR = () => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (canvas) {
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.download = `morocco-map-${getTitle().toLowerCase().replace(/\s+/g,'-')}.png`;
      a.href = url;
      a.click();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={(e) => e.target === e.currentTarget && setQrTarget(null)}
        className="fixed inset-0 z-[300] bg-sand-900/60 backdrop-blur-sm flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="bg-white rounded-[2rem] p-8 w-full max-w-sm relative shadow-float border border-sand-100"
        >
          <button
            onClick={() => setQrTarget(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-sand-50 flex items-center justify-center text-sand-800/50 hover:text-terracotta hover:bg-terracotta/10 transition-colors"
          >
            <X size={20} />
          </button>

          {/* Header */}
          <div className="text-center mb-8 pt-4">
            <div className="w-16 h-16 rounded-2xl bg-terracotta/10 flex items-center justify-center mx-auto mb-4 border border-terracotta/20">
              <QrCode size={28} className="text-terracotta" />
            </div>
            <h3 className="font-display font-bold text-2xl text-sand-900">{t(language, 'qr.title')}</h3>
            <p className="text-sand-800/60 text-sm mt-1 font-medium">{t(language, 'qr.subtitle')}</p>
          </div>

          {/* QR Code */}
          <div ref={qrRef} className="flex justify-center mb-6">
            <div className="p-5 bg-sand-50 rounded-3xl shadow-inner border border-sand-100">
              <QRCodeCanvas
                value={getQRValue()}
                size={200}
                level="H"
                includeMargin={false}
                fgColor="#C05E44"
                bgColor="transparent"
              />
            </div>
          </div>

          {/* Location name */}
          <div className="text-center mb-8">
            <p className="text-sand-900 font-bold text-lg">{getTitle()}</p>
            <p className="text-sand-800/40 text-xs mt-1 break-all px-4">{getQRValue()}</p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3">
            <button
              onClick={downloadQR}
              className="w-full btn-primary flex items-center justify-center gap-2 py-3.5 rounded-xl text-base"
            >
              <Download size={18} />
              {t(language, 'qr.download')}
            </button>
            <button
              onClick={() => setQrTarget(null)}
              className="w-full btn-secondary py-3.5 rounded-xl text-base"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
