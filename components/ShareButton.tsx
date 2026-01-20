import React from 'react';

export const ShareButton: React.FC = () => {
  const handleShare = () => {
    const text = encodeURIComponent("I made a special birthday surprise website for you 💖🎂 Check it out!");
    const url = encodeURIComponent(window.location.href);
    window.open(`https://wa.me/?text=${text}%20${url}`, '_blank');
  };

  return (
    <button
      onClick={handleShare}
      className="flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-[#128C7E] transition-all transform hover:scale-105"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.592 2.654-.696c1.005.572 1.913.884 3.203.884 3.182 0 5.768-2.587 5.769-5.766.001-3.182-2.585-5.767-5.166-5.767zm6.31 4.907c.184 1.745-1.554 3.204-2.823 3.475-1.118.239-1.954.127-3.21-.428-1.579-.699-2.793-2.037-3.65-3.559-.696-1.236.438-2.671 1.638-2.736.196-.011.385.08.481.282.355.748.746 1.637.794 1.762.062.164.015.348-.093.476-.176.21-.301.32-.423.47-.142.162-.294.341-.122.637.408.701.996 1.417 1.834 1.968.271.179.467.214.654.225.176.011.325-.095.426-.239.231-.329.546-.86.723-.974.168-.108.38-.078.536.004.813.43 1.916 1.014 1.996 1.057.08.043.132.065.152.1.02.035.02.203-.164.646z" fillRule="evenodd"/>
      </svg>
      Share on WhatsApp 💚
    </button>
  );
};
