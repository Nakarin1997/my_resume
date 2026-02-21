import React, { useEffect } from 'react';

const CatDetail = ({ cat, onClose }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 md:p-8 animate-[modalFadeIn_0.3s_ease]"
    >
      <style>{`
        @keyframes modalFadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes modalSlideUp {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes tagPop {
          from { opacity: 0; transform: scale(0.7); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>

      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-[#161b22] rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto animate-[modalSlideUp_0.4s_cubic-bezier(0.34,1.56,0.64,1)] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] relative"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="sticky top-4 right-4 float-right ml-auto bg-black/40 border-none text-white text-2xl w-10 h-10 rounded-full flex items-center justify-center z-10 transition-all duration-200 hover:bg-red-500/80 hover:rotate-90"
        >
          ✕
        </button>

        {/* Cat Image */}
        <div className="w-full h-64 md:h-80 overflow-hidden">
          <img
            src={cat.image}
            alt={cat.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Cat Details */}
        <div className="p-6 md:p-8">
          <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-[#e6edf3]">
              {cat.name}
            </h2>
            <span className="text-sm px-4 py-1.5 bg-primary-600/10 dark:bg-primary-400/15 text-primary-600 dark:text-primary-400 rounded-full font-mono font-medium">
              {cat.breed}
            </span>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 mb-8">
            {[
              { label: 'อายุ', value: cat.age, icon: '🎂' },
              { label: 'น้ำหนัก', value: cat.weight, icon: '⚖️' },
              { label: 'เพศ', value: cat.gender, icon: cat.gender === 'ชาย' ? '♂️' : '♀️' },
              { label: 'สี', value: cat.color, icon: '🎨' },
              ...(cat.eyeColor ? [{ label: 'สีตา', value: cat.eyeColor, icon: '👁️' }] : []),
            ].map((stat, i) => (
              <div key={i} className="bg-gray-50 dark:bg-[#0d1117] rounded-xl p-4 text-center transition-transform duration-200 hover:scale-105">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-[0.7rem] text-gray-500 dark:text-[#8b949e] mb-1 uppercase tracking-wider">{stat.label}</div>
                <div className="font-bold text-gray-900 dark:text-[#e6edf3] text-sm md:text-base">{stat.value}</div>
              </div>
            ))}
          </div>

          {/* Personality */}
          <h3 className="text-lg font-bold mb-3 text-primary-600 dark:text-primary-400 flex items-center gap-2">
            <span>🐾</span> นิสัย
          </h3>
          <p className="text-gray-600 dark:text-[#8b949e] mb-8 leading-relaxed">
            {cat.personality}
          </p>

          {/* Description */}
          <h3 className="text-lg font-bold mb-3 text-primary-600 dark:text-primary-400 flex items-center gap-2">
            <span>📖</span> เกี่ยวกับ {cat.name}
          </h3>
          <p className="text-gray-600 dark:text-[#8b949e] mb-8 leading-relaxed">
            {cat.description}
          </p>

          {/* Favorites */}
          <h3 className="text-lg font-bold mb-4 text-primary-600 dark:text-primary-400 flex items-center gap-2">
            <span>❤️</span> สิ่งที่ชอบ
          </h3>
          <div className="flex flex-wrap gap-2 md:gap-3">
            {cat.favorites.map((fav, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-gray-50 dark:bg-[#0d1117] rounded-full text-sm font-medium text-gray-700 dark:text-[#e6edf3] border border-gray-200 dark:border-[#30363d] transition-all duration-300 hover:border-primary-600 dark:hover:border-primary-400 hover:text-primary-600 dark:hover:text-primary-400 hover:-translate-y-1 cursor-default"
                style={{ animation: `tagPop 0.3s ease ${i * 0.08}s both` }}
              >
                {fav}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CatDetail;
