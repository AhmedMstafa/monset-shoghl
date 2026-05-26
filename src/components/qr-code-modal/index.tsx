'use client';

import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/redux/store';
import { setQRModalOpen } from '@/redux/features/worker-ui-slice';
import { QRCodeCanvas } from 'qrcode.react';
import { X } from 'lucide-react';
import dictionary from '@/dictionaries/ar.json';

export default function QRCodeModal() {
  const dispatch = useDispatch();

  const { showQRModal, currentWorker } = useSelector(
    (state: RootState) => state.workerUi,
  );

  if (!showQRModal || !currentWorker) return null;

  const name =
    currentWorker.user?.fullName ||
    `${currentWorker.firstName} ${currentWorker.lastName}`;

  const jobTitle = currentWorker.jobTitle || '';

  const profileId =
    currentWorker.id || currentWorker.userId || currentWorker.user?.id;

  const isCustomer = !currentWorker.jobTitle;

  const profileUrl = isCustomer
    ? `https://shoghl.com/customers/${profileId}`
    : `https://shoghl.com/workers/${profileId}`;

  const downloadQRCode = (sizeType: 'normal' | 'large') => {
    const canvas = document.getElementById(
      'profile-qr-canvas',
    ) as HTMLCanvasElement | null;
    if (!canvas) return;

    const fileName = `QR-${name.replace(/\s+/g, '-')}-${sizeType}.png`;

    if (sizeType === 'normal') {
      const url = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      link.click();
    } else {
      const hiddenCanvas = document.createElement('canvas');
      hiddenCanvas.width = 1000;
      hiddenCanvas.height = 1000;
      const ctx = hiddenCanvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, 1000, 1000);
        ctx.drawImage(canvas, 0, 0, 1000, 1000);
        const url = hiddenCanvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        link.click();
      }
    }
  };

  const t = dictionary.qrCodeModal;

  const handlePrint = () => {
    const canvas = document.getElementById(
      'profile-qr-canvas',
    ) as HTMLCanvasElement | null;
    if (!canvas) return;

    const qrImageUrl = canvas.toDataURL('image/png');

    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>${t.printTitle} - ${name}</title>
          <style>
            body { font-family: 'Cairo', sans-serif; text-align: center; padding: 40px; direction: rtl; }
            .container { border: 2px dashed #004261; padding: 30px; display: inline-block; border-radius: 20px; }
            img { width: 250px; height: 250px; margin-bottom: 20px; }
            h2 { color: #004261; margin: 10px 0 5px 0; }
            p { color: #666; margin: 0; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <img src="${qrImageUrl}" alt="QR Code" />
            <h2>${name}</h2>
            ${jobTitle ? `<p>${jobTitle}</p>` : `<p>${t.customerLabel}</p>`}
          </div>
          <script>
            window.onload = function() {
              window.print();
              setTimeout(function() { window.close(); }, 500);
            };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-sm overflow-hidden p-6 text-center relative border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
        {/* زر الإغلاق X */}
        <button
          onClick={() => dispatch(setQRModalOpen(false))}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={20} />
        </button>

        <div className="p-4 bg-white rounded-2xl border border-gray-50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] inline-block mb-4 mt-6">
          <QRCodeCanvas
            id="profile-qr-canvas"
            value={profileUrl}
            size={190}
            level="H"
          />
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-bold text-[#004261]">{name}</h3>
          {jobTitle ? (
            <p className="text-xs text-gray-400 mt-0.5">{jobTitle}</p>
          ) : (
            <p className="text-xs text-[#1EAAAD] font-semibold mt-0.5">عميل</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 w-full mb-3">
          <button
            onClick={() => downloadQRCode('normal')}
            type="button"
            className="bg-[#004261] hover:bg-[#00334e] text-white py-3 px-1 rounded-xl text-xs font-semibold transition-colors"
          >
            {t.downloadNormal}
          </button>
          <button
            onClick={() => downloadQRCode('large')}
            type="button"
            className="bg-[#004261] hover:bg-[#00334e] text-white py-3 px-1 rounded-xl text-xs font-semibold transition-colors"
          >
            {t.downloadLarge}
          </button>
        </div>

        <button
          onClick={handlePrint}
          type="button"
          className="w-full bg-[#1EAAAD] hover:bg-[#199295] text-white py-3 rounded-xl text-sm font-bold transition-colors"
        >
          {t.print}
        </button>
      </div>
    </div>
  );
}
