import { Link } from 'react-router-dom';
import { Heart, Sparkles, Moon, Flame, Cloud, Battery, Compass, Wind } from 'lucide-react';

const moods = [
  {
    id: 'restless-but-hopeful',
    name: 'Restless but Hopeful',
    icon: Sparkles,
    gradient: 'from-[#D4A574] to-[#B8956A]',
  },
  {
    id: 'hazy-driving-at-night',
    name: 'Hazy Driving at Night',
    icon: Moon,
    gradient: 'from-[#6B7C7C] to-[#5A6B6B]',
  },
  {
    id: 'warmth-when-you-need-it',
    name: 'Warmth When You Need It',
    icon: Heart,
    gradient: 'from-[#C67B5C] to-[#A66B54]',
  },
  {
    id: 'angry-but-controlled',
    name: 'Angry but Controlled',
    icon: Flame,
    gradient: 'from-[#B85C42] to-[#A04C35]',
  },
  {
    id: 'out-of-body-detached',
    name: 'Out of Body / Detached',
    icon: Cloud,
    gradient: 'from-[#B8C5C5] to-[#9AABAB]',
  },
  {
    id: 'low-energy',
    name: 'Low Energy',
    icon: Battery,
    gradient: 'from-[#9CAF88] to-[#7E9B76]',
  },
  {
    id: 'trying-to-believe',
    name: 'Trying to Believe in Something',
    icon: Compass,
    gradient: 'from-[#D9A860] to-[#C0935A]',
  },
  {
    id: 'need-to-escape',
    name: 'Need to Escape My Head for a While',
    icon: Wind,
    gradient: 'from-[#8B7E74] to-[#726B63]',
  },
];

export default function HomePage() {
  const scrollToMoods = () => {
    document.getElementById('moods-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Section with Dark Banner */}
      <div className="bg-[#4A403A] py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-[#F5F1E8] mb-6 tracking-tight text-6xl md:text-7xl lg:text-8xl">
            UNLABELED
          </h1>
          <p className="text-[#F5F1E8]/90 text-xl md:text-2xl mb-4">
            A mood-based listening world
          </p>
          <p className="text-[#F5F1E8]/80 text-lg md:text-xl mb-10">
            Music organized by feeling, not by identity or genre.
          </p>
          
          <button 
            onClick={scrollToMoods}
            className="bg-[#8B7355] hover:bg-[#75614A] text-[#F5F1E8] px-8 py-3 rounded-full transition-all"
          >
            Browse by Mood
          </button>
        </div>
      </div>

      {/* Moods Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div id="moods-section" className="scroll-mt-20">
          <h2 className="text-[#4A403A] text-center mb-12">
            Explore by Feeling
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {moods.map((mood) => (
              <Link
                key={mood.id}
                to={`/moods/${mood.id}`}
                className="group relative overflow-hidden rounded-2xl p-6 aspect-square flex flex-col items-center justify-center text-center transition-transform hover:scale-105 bg-[#F9F6F1] border border-[#4A403A]/10 hover:border-[#4A403A]/30"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${mood.gradient} opacity-20 group-hover:opacity-30 transition-opacity`}></div>
                
                <div className="relative z-10">
                  <mood.icon className="w-12 h-12 text-[#4A403A] mb-4 mx-auto" />
                  <h3 className="text-[#4A403A]">
                    {mood.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}