import React, { useState } from 'react';
import { MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { WHATSAPP_UAE_DISPLAY } from '../utils/whatsapp';

export const PINCodeChecker: React.FC = () => {
  const [inputVal, setInputVal] = useState('');
  const [result, setResult] = useState<{
    valid: boolean;
    city?: string;
    deliveryDate?: string;
    message?: string;
  } | null>(null);

  const checkDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputVal.trim();

    if (clean.length < 3) {
      setResult({
        valid: false,
        message: 'Please enter your UAE Emirate or Area (e.g. Dubai Marina, Downtown, Abu Dhabi)'
      });
      return;
    }

    setResult({
      valid: true,
      city: `${clean.toUpperCase()}, UAE`,
      deliveryDate: 'Next-Day Express (Within 24 Hours)'
    });
  };

  return (
    <div className="p-4 rounded-xl bg-[#FAFAF8] border border-stone-200">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center space-x-1.5 text-xs font-semibold text-stone-800 uppercase tracking-wider">
          <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>UAE Delivery Availability</span>
        </div>
        <span className="text-[11px] font-semibold text-stone-700">🇦🇪 UAE</span>
      </div>

      <form onSubmit={checkDelivery} className="flex gap-2">
        <input
          type="text"
          placeholder="Enter Emirate / Area (e.g. Dubai, Abu Dhabi)"
          value={inputVal}
          onChange={e => setInputVal(e.target.value)}
          className="flex-1 px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-[#D4AF37] bg-white font-mono"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-[#0F0F0F] text-[#D4AF37] hover:bg-stone-800 text-xs font-semibold uppercase tracking-wider rounded-lg transition"
        >
          Check
        </button>
      </form>

      {result && (
        <div className="mt-3 text-xs">
          {result.valid ? (
            <div className="space-y-1.5 p-2.5 rounded-lg bg-emerald-50/80 border border-emerald-200 text-emerald-900">
              <div className="flex items-center space-x-1.5 font-semibold">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Express White-Glove Handover to {result.city}</span>
              </div>
              <p className="text-[11px] text-stone-600 pl-5">
                • Timeline: <strong className="text-stone-900">{result.deliveryDate}</strong>
              </p>
              <p className="text-[11px] text-stone-600 pl-5">
                • <strong className="text-emerald-700">Cash on Delivery & WhatsApp Dispatch Available</strong>
              </p>
              <p className="text-[11px] text-stone-600 pl-5">
                • Inquiries & Customization via WhatsApp ({WHATSAPP_UAE_DISPLAY})
              </p>
            </div>
          ) : (
            <div className="flex items-center space-x-1.5 text-red-600 text-[11px]">
              <AlertCircle className="w-4 h-4" />
              <span>{result.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
