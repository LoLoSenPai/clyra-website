import React from 'react';
import { Trash2, Shield, Flame, ArrowUpDown } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Trash2 className="w-8 h-8" />,
      title: "Close empty accounts",
      description: "Automatically recover your rent fees by closing all your empty accounts with a single click.",
      gradient: "from-red-500 to-orange-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Scam token detection",
      description: "Identify non-sellable tokens with our 'not sellable' badge and protect yourself from scams.",
      gradient: "from-blue-500 to-purple-500"
    },
    {
      icon: <Flame className="w-8 h-8" />,
      title: "Burn unwanted NFTs",
      description: "Permanently remove NFTs that you no longer want to keep in your wallet.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <ArrowUpDown className="w-8 h-8" />,
      title: "Swap dust to SOL",
      description: "Automatically convert your small token amounts (dust) into usable SOL.",
      gradient: "from-green-500 to-teal-500"
    }
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Clyra provides all the tools you need to maintain a clean and optimized Solana wallet
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity rounded-2xl" 
                   style={{backgroundImage: `linear-gradient(135deg, var(--tw-gradient-stops))`}}></div>
              
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-r ${feature.gradient} mb-6`}>
                {React.cloneElement(feature.icon, { className: "w-8 h-8 text-white" })}
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;