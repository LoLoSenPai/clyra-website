import React from 'react';
import { Play, Image, Smartphone, Zap, Shield } from 'lucide-react';

const Screenshots = () => {
  return (
    <section id="screenshots" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 via-purple-900/10 to-blue-900/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            See Clyra in Action
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            An intuitive and modern interface designed to make cleaning your wallet simple and efficient
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-12 gap-6 h-[800px]">
          {/* Main Video - Large */}
          <div className="col-span-12 lg:col-span-8 row-span-2">
            <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 overflow-hidden h-full group hover:border-purple-500/50 transition-all">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20"></div>
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-purple-500/20 border border-purple-500/30 mb-6 group-hover:scale-110 transition-transform">
                    <Play className="w-12 h-12 text-purple-400 ml-2" />
                  </div>
                  <h3 className="text-3xl font-semibold text-white mb-4">App Demo Video</h3>
                  <p className="text-gray-400 text-lg">Watch Clyra clean a wallet in real-time</p>
                </div>
              </div>
              <div className="absolute top-6 left-6 px-4 py-2 bg-purple-500/20 border border-purple-500/30 rounded-full text-sm text-purple-300">
                📹 Replace with your demo video
              </div>
            </div>
          </div>

          {/* Screenshot 1 - Medium */}
          <div className="col-span-12 lg:col-span-4 row-span-1">
            <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 h-full group hover:border-purple-500/50 transition-all overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 to-orange-900/10"></div>
              <div className="flex items-center justify-center h-full p-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-red-500/20 border border-red-500/30 mb-4 group-hover:scale-110 transition-transform">
                    <Zap className="w-8 h-8 text-red-400" />
                  </div>
                  <h4 className="text-xl font-semibold text-white mb-2">Account Cleanup</h4>
                  <p className="text-sm text-gray-400">Empty accounts detection</p>
                </div>
              </div>
              <div className="absolute top-4 left-4 px-3 py-1 bg-red-500/20 border border-red-500/30 rounded text-xs text-red-300">
                📱 Screenshot placeholder
              </div>
            </div>
          </div>

          {/* Screenshot 2 - Medium */}
          <div className="col-span-12 lg:col-span-4 row-span-1">
            <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 h-full group hover:border-purple-500/50 transition-all overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 to-purple-900/10"></div>
              <div className="flex items-center justify-center h-full p-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-blue-500/20 border border-blue-500/30 mb-4 group-hover:scale-110 transition-transform">
                    <Shield className="w-8 h-8 text-blue-400" />
                  </div>
                  <h4 className="text-xl font-semibold text-white mb-2">Scam Detection</h4>
                  <p className="text-sm text-gray-400">Token safety badges</p>
                </div>
              </div>
              <div className="absolute top-4 left-4 px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded text-xs text-blue-300">
                📱 Screenshot placeholder
              </div>
            </div>
          </div>

          {/* Screenshot 3 - Wide */}
          <div className="col-span-12 lg:col-span-6">
            <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 h-full group hover:border-purple-500/50 transition-all overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-green-900/10 to-teal-900/10"></div>
              <div className="flex items-center justify-center h-full p-6">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-xl bg-green-500/20 border border-green-500/30 mb-4 group-hover:scale-110 transition-transform">
                    <Smartphone className="w-10 h-10 text-green-400" />
                  </div>
                  <h4 className="text-2xl font-semibold text-white mb-3">Wallet Overview</h4>
                  <p className="text-gray-400">Complete portfolio management</p>
                </div>
              </div>
              <div className="absolute top-4 left-4 px-3 py-1 bg-green-500/20 border border-green-500/30 rounded text-xs text-green-300">
                📱 Screenshot placeholder
              </div>
            </div>
          </div>

          {/* Screenshot 4 - Square */}
          <div className="col-span-12 lg:col-span-3">
            <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 h-full group hover:border-purple-500/50 transition-all overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-900/10 to-red-900/10"></div>
              <div className="flex items-center justify-center h-full p-4">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-orange-500/20 border border-orange-500/30 mb-3 group-hover:scale-110 transition-transform">
                    <Image className="w-7 h-7 text-orange-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">NFT Manager</h4>
                  <p className="text-xs text-gray-400">Burn unwanted NFTs</p>
                </div>
              </div>
              <div className="absolute top-3 left-3 px-2 py-1 bg-orange-500/20 border border-orange-500/30 rounded text-xs text-orange-300">
                📱 Screenshot
              </div>
            </div>
          </div>

          {/* Screenshot 5 - Square */}
          <div className="col-span-12 lg:col-span-3">
            <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 h-full group hover:border-purple-500/50 transition-all overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 to-pink-900/10"></div>
              <div className="flex items-center justify-center h-full p-4">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-purple-500/20 border border-purple-500/30 mb-3 group-hover:scale-110 transition-transform">
                    <Zap className="w-7 h-7 text-purple-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-white mb-2">Dust Swap</h4>
                  <p className="text-xs text-gray-400">Convert to SOL</p>
                </div>
              </div>
              <div className="absolute top-3 left-3 px-2 py-1 bg-purple-500/20 border border-purple-500/30 rounded text-xs text-purple-300">
                📱 Screenshot
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center px-6 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-gray-400">
            <Image className="w-5 h-5 mr-2" />
            Replace these placeholders with your actual screenshots and demo video
          </div>
        </div>
      </div>
    </section>
  );
};

export default Screenshots;