import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, ShieldCheck, UserPlus, X } from 'lucide-react';

const AuthPromptModal = ({ isOpen, onClose, action = 'continue', returnTo = '/contact-us' }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const goToAuth = (path) => {
    onClose();
    navigate(path, { state: { from: { pathname: returnTo } } });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-3xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="h-2.5 bg-gradient-to-r from-amber-400 via-brand-500 to-brand-700" />
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center"
          aria-label="Close dialog"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-7 sm:p-9 text-center">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto shadow-inner">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h2 className="mt-5 text-2xl font-black text-slate-900">Sign In to {action}</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            You must be logged into your Peakdoors account before submitting or requesting this service.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
            <button
              type="button"
              onClick={() => goToAuth('/login')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs uppercase flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              Log In
            </button>
            <button
              type="button"
              onClick={() => goToAuth('/signup')}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase flex items-center justify-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              Create Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPromptModal;
