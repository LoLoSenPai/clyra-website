import React from 'react';
import { Shield, Smartphone, Key } from 'lucide-react';

const Compatibility = () => {
  return (
    <section id="compatibility" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Advanced Compatibility
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Clyra is designed to work perfectly with the latest innovations in the Solana ecosystem
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                <Key className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-3">Seed Vault Compatible</h3>
                <p className="text-gray-400 leading-relaxed">
                  Native integration with Solana's Seed Vault system for maximum security of your private keys.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl flex items-center justify-center">
                <Smartphone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-3">Optimized for Seeker Phone</h3>
                <p className="text-gray-400 leading-relaxed">
                  Enjoy an optimized user experience on Solana's new Seeker phone.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-3">Enhanced Security</h3>
                <p className="text-gray-400 leading-relaxed">
                  All operations are secure and you maintain full control of your assets at all times.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative bg-gray-800/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 aspect-square">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20 rounded-2xl"></div>
              <div className="relative flex items-center justify-center h-full">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 mb-6">
                    <Smartphone className="w-12 h-12 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Seeker Phone Ready</h3>
                  <p className="text-gray-400">
                    Native application optimized for the Solana mobile ecosystem
                  </p>
                </div>
              </div>
              <div className="absolute top-4 right-4 px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-sm text-green-300">
                Certified
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Compatibility;