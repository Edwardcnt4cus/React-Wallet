import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function ProfileBar({ profile_image_url, profile_name }) {
  const [showQR, setShowQR] = useState(false);

  const walletAddress = "0xA23B4C56D78EF90123"; // demo

  return (
    <div className="relative flex items-center justify-between">

      {/* Left */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-slate-200 flex items-center justify-center">
          {profile_image_url ? (
            <img
              src={profile_image_url}
              alt="profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-slate-500 text-sm">?</span>
          )}
        </div>

        <p className="text-sm text-slate-700">
          Welcome back!{" "}
          <span className="font-semibold text-slate-900">
            {profile_name}
          </span>
        </p>
      </div>

      {/* QR Button */}
      <button
        onClick={() => setShowQR(!showQR)}
        className="w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center hover:bg-slate-100 transition"
      >
        QR
      </button>

      {/* QR Popup */}
      {showQR && (
        <div className="absolute right-0 top-12 bg-white border rounded-2xl p-4 shadow-lg z-50">
          <QRCodeCanvas value={walletAddress} size={150} />
          <p className="text-xs text-center text-slate-500 mt-2 break-all">
            {walletAddress}
          </p>
        </div>
      )}
    </div>
  );
}

