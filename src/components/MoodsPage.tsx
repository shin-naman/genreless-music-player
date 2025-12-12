import { Link } from 'react-router-dom';
import { Heart, Sparkles, Moon, Flame, Cloud, Battery, Compass, Wind } from 'lucide-react';

const moods = [
  {
    id: 'restless-but-hopeful',
    name: 'Restless but Hopeful',
    description: 'When you\'re not okay, but you\'re still moving forward.',
    icon: Sparkles,
    gradient: 'from-[#D4A574] to-[#B8956A]',
  },
  {
    id: 'hazy-driving-at-night',
    name: 'Hazy Driving at Night',
    description: 'Highway, sky, headlights, and way too much in your head.',
    icon: Moon,
    gradient: 'from-[#6B7C7C] to-[#5A6B6B]',
  },
  {
    id: 'warmth-when-you-need-it',
    name: 'Warmth When You Need It',
    description: 'When you need comfort, softness, reassurance, or something steady.',
    icon: Heart,
    gradient: 'from-[#C67B5C] to-[#A66B54]',
  },
  {
    id: 'angry-but-controlled',
    name: 'Angry but Controlled',
    description: 'When you\'re angry but keeping it together.',
    icon: Flame,
    gradient: 'from-[#B85C42] to-[#A04C35]',
  },
  {
    id: 'out-of-body-detached',
    name: 'Out of Body / Detached',
    description: 'When you feel distant, blurry, floating, or not fully here.',
    icon: Cloud,
    gradient: 'from-[#B8C5C5] to-[#9AABAB]',
  },
  {
    id: 'low-energy',
    name: 'Low Energy',
    description: 'When you\'re drained, quiet, and running on fumes.',
    icon: Battery,
    gradient: 'from-[#9CAF88] to-[#7E9B76]',
  },
  {
    id: 'trying-to-believe',
    name: 'Trying to Believe in Something',
    description: 'When you\'re reaching for meaning, faith, or a version of yourself you\'re not sure is real yet.',
    icon: Compass,
    gradient: 'from-[#D9A860] to-[#C0935A]',
  },
  {
    id: 'need-to-escape',
    name: 'Need to Escape My Head for a While',
    description: 'When your thoughts are too loud and you want something that lifts you out of them.',
    icon: Wind,
    gradient: 'from-[#8B7E74] to-[#726B63]',
  },
];

export default function MoodsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <h1 className="text-[#4A403A] mb-4">
          Mood Index
        </h1>
        <p className="text-[#4A403A]/80 max-w-2xl mx-auto">
          Navigate music through emotional landscapes. Each mood is a curated space 
          for feelings that don't fit into traditional genre boxes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {moods.map((mood) => (
          <Link
            key={mood.id}
            to={`/moods/${mood.id}`}
            className="group relative overflow-hidden rounded-3xl p-8 transition-transform hover:scale-[1.02] bg-[#F9F6F1] border border-[#4A403A]/10 hover:border-[#4A403A]/30"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${mood.gradient} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
            
            <div className="relative z-10">
              <div className="flex items-start gap-4 mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${mood.gradient}`}>
                  <mood.icon className="w-6 h-6 text-[#F5F1E8]" />
                </div>
                <div className="flex-1">
                  <h2 className="text-[#4A403A] mb-2">
                    {mood.name}
                  </h2>
                  <p className="text-[#4A403A]/70 text-sm leading-relaxed">
                    {mood.description}
                  </p>
                </div>
              </div>
              
              <div className="mt-6 text-[#4A403A]/60 text-sm">
                Click to explore playlist →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}