import React from 'react';
import { Download, ArrowRight, Star } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-900/30 via-gray-900 to-blue-900/30">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-sm mb-8">
          <Star className="w-4 h-4 mr-2" />
          Coming Soon
        </div>
        
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
          Ready to clean your
          <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            Solana wallet?
          </span>
        </h2>
        
        <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          Join the early adopters who are already optimizing their wallets with Clyra. 
          Free download, guaranteed results.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <button className="group inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl hover:from-purple-600 hover:to-blue-600 transition-all transform hover:scale-105 shadow-lg hover:shadow-purple-500/25">
            <Download className="mr-3 w-5 h-5" />
            Download Now
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="inline-flex items-center px-8 py-4 text-lg font-semibold text-purple-400 border border-purple-500/50 rounded-xl hover:bg-purple-500/10 transition-all">
            Learn More
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-white mb-2">100%</div>
            <div className="text-gray-400">Free</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-2">⚡</div>
            <div className="text-gray-400">Lightning Fast</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-2">🔒</div>
            <div className="text-gray-400">100% Secure</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;