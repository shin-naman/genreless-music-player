import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Sparkles, Moon, Flame, Cloud, Battery, Compass, Wind } from 'lucide-react';

interface Song {
  artist: string;
  title: string;
  trackId: string;
  isAlbum?: boolean;
}

const moodData: Record<string, {
  name: string;
  description: string;
  icon: any;
  gradient: string;
  songs: Song[];
}> = {
  'restless-but-hopeful': {
    name: 'Restless but Hopeful',
    description: 'When you\'re not okay, but you\'re still moving forward.',
    icon: Sparkles,
    gradient: 'from-[#D4A574] to-[#B8956A]',
    songs: [
      { artist: 'Sam Hunt', title: 'Country House', trackId: '2DOxC6AdXlSeUrsgWKuX4X' },
      { artist: 'Indigo Girls', title: 'Country Radio', trackId: '5jJWMyvS8FQbSALsEzuetE' },
      { artist: 'Tracy Chapman', title: 'Fast Car', trackId: '2M9ro2krNb7nr7HSprkEgo' },
      { artist: 'Julian Taylor', title: 'Stolen Lands', trackId: '3612vDRgEpnvWNy9DqSny1' },
      { artist: 'Frank Ocean', title: 'White Ferrari', trackId: '2LMkwUfqC6S6s6qDVlEuzV' },
      { artist: 'J. Cole', title: 'For Whom the Bell Tolls', trackId: '3MWlVSkoLS1e66nlZ2tuWJ' },
      { artist: 'Post Malone', title: 'Feeling Whitney', trackId: '35r28RDot7nPE7y9K9H7l0' },
      { artist: 'Frank Ocean', title: 'Solo', trackId: '35xSkNIXi504fcEwz9USRB' },
    ],
  },
  'hazy-driving-at-night': {
    name: 'Hazy Driving at Night',
    description: 'Highway, sky, headlights, and way too much in your head.',
    icon: Moon,
    gradient: 'from-[#6B7C7C] to-[#5A6B6B]',
    songs: [
      { artist: 'HARDY (ft. Jeremy McKinnon)', title: 'RADIO SONG', trackId: '0ZbLRmfjiN2MgLAMT9pVS6' },
      { artist: 'Zach Bryan', title: 'Burn, Burn, Burn', trackId: '5jfhLCSIFUO4ndzNRh4w4G' },
      { artist: 'Lil Nas X (ft. Billy Ray Cyrus)', title: 'Old Town Road – Remix', trackId: '2YpeDb67231RjR0MgVLzsG' },
      { artist: 'Keith Urban', title: 'John Cougar, John Deere, John 3:16', trackId: '72f7jNxopSGvbx3M35i3Zl' },
      { artist: 'Frank Ocean', title: 'Nights', trackId: '7eqoqGkKwgOaWNNHx90uEZ' },
      { artist: 'Frank Ocean', title: 'Skyline To', trackId: '4xR3MAscflQ262kMeiKshQ' },
      { artist: 'A$AP Rocky', title: 'L$D', trackId: '4S7YHmlWwfwArgd8LfSPud' },
      { artist: 'Lil Yachty & Diana Gordon', title: 'the BLACK seminole.', trackId: '1rydhdFtKe2CRkiaVb7aGF' },
    ],
  },
  'warmth-when-you-need-it': {
    name: 'Warmth When You Need It',
    description: 'When you need comfort, softness, reassurance, or something steady.',
    icon: Heart,
    gradient: 'from-[#C67B5C] to-[#A66B54]',
    songs: [
      { artist: 'The Highwomen', title: 'Highwomen', trackId: '0CTNLJMN9dMG4cl5qgsZSv' },
      { artist: 'Beyoncé', title: 'Daddy Lessons', trackId: '71OvX5NNLrmz7rpq1ANTQn' },
      { artist: 'Lainey Wilson & Miranda Lambert', title: 'Good Horses', trackId: '2Y55wplSMT3ltQQOPvMC75' },
      { artist: 'Carly Pearce', title: 'What He Didn\'t Do', trackId: '5OLaVCAM2pqg7X9mAM2W8M' },
      { artist: 'Post Malone', title: 'Stay', trackId: '4H7WNRErSbONkM06blBoGc' },
      { artist: 'Daniel Caesar', title: 'Who Knows', trackId: '6DH13QYXK7lKkYHSU88N48' },
      { artist: 'Ms. Lauryn Hill', title: 'I Gotta Find Peace of Mind – Live', trackId: '6ocxCGYgcmZhCeTT1yuNkt' },
      { artist: 'Chet Baker', title: 'I Fall in Love Too Easily', trackId: '0F845nujLVqCb0XMZCh5Pc' },
    ],
  },
  'angry-but-controlled': {
    name: 'Angry but Controlled',
    description: 'When you\'re angry but keeping it together.',
    icon: Flame,
    gradient: 'from-[#B85C42] to-[#A04C35]',
    songs: [
      { artist: 'Miles Brenton', title: 'Reparation Song', trackId: '4bvr7VOCFJ53JOLTZwRRpV' },
      { artist: 'Tyler Childers', title: 'Long Violent History', trackId: '4Bu4aJ7xLdIeRnD69pFBXU' },
      { artist: 'The Chicks', title: 'Goodbye Earl', trackId: '7rqaqQurHzR5xHAhdm1gmM' },
      { artist: 'HARDY (ft. Lainey Wilson)', title: 'wait in the truck', trackId: '6fDlK6P4s3BVMls9EmfCWI' },
      { artist: 'Kanye West', title: 'Can\'t Tell Me Nothing', trackId: '0mEdbdeRFQwBhN4xfyIeUM' },
      { artist: 'JPEGMAFIA & Danny Brown', title: 'SCARING THE HOES', trackId: '3u20OXh03DjCUzbf8XcGTq', isAlbum: true },
      { artist: 'Future', title: 'Thought It Was a Drought', trackId: '5ihDGnhQgMA0F0tk9fNLlA' },
      { artist: 'Denzel Curry, JPEGMAFIA & ZillaKami', title: 'VENGEANCE | VENGEANCE', trackId: '4d8BSdhx6WT5GtTOWpv4rh' },
    ],
  },
  'out-of-body-detached': {
    name: 'Out of Body / Detached',
    description: 'When you feel distant, blurry, floating, or not fully here.',
    icon: Cloud,
    gradient: 'from-[#B8C5C5] to-[#9AABAB]',
    songs: [
      { artist: 'Morgan Wallen', title: 'I\'m the Problem', trackId: '5IZ8sY5FjtL9hloXpv0XbD', isAlbum: true },
      { artist: 'Jessie Murph & Jelly Roll', title: 'Wild Ones', trackId: '2kE2HFBFkJ0VMw3igxYohz' },
      { artist: 'Shaboozey', title: 'Why Can\'t Cowboys Cry?', trackId: '747LbCsfqCvi6caTiiCjpD' },
      { artist: 'Orville Peck & Willie Nelson', title: 'Cowboys Are Frequently Secretly Fond of Other Cowboys', trackId: '5cU9BwVxY9le1UtWApcqXG' },
      { artist: 'Frank Ocean', title: 'Nikes', trackId: '19YKaevk2bce4odJkP5L22' },
      { artist: 'Frank Ocean', title: 'Be Yourself', trackId: '1IdZvb2XK8NmsovQlV6CPn' },
      { artist: 'A$AP Rocky', title: 'Sandman', trackId: '0qkA0NU7cDKWkFXNGRcNaB' },
      { artist: 'Playboi Carti', title: 'ILoveUIHateU', trackId: '1BpKJw4RZxaFB88NE5uxXf' },
    ],
  },
  'low-energy': {
    name: 'Low Energy',
    description: 'When you\'re drained, quiet, and running on fumes.',
    icon: Battery,
    gradient: 'from-[#9CAF88] to-[#7E9B76]',
    songs: [
      { artist: 'Bailey Zimmerman', title: 'Rock and a Hard Place', trackId: '1TE8AAk9koG0UJco6ZAUfx' },
      { artist: 'Katie Pruitt', title: 'Grace Has a Gun', trackId: '23E8FeSah26e1flVQc5hpC' },
      { artist: 'Riley Green', title: 'Rather Be', trackId: '0gLFZFnaOy3Fa2uBApznuW' },
      { artist: 'Kacey Musgraves', title: 'breadwinner', trackId: '2stbjvpFujerfDUuUUPX7o' },
      { artist: 'LUCKI', title: 'Alternative Outro', trackId: '0ZFQxmNIOj03o7OMaiPcVX' },
      { artist: 'LUCKI', title: 'Randomly', trackId: '6P8rBeOxn0ervew8cr0jcD' },
      { artist: 'Frank Ocean', title: 'Self Control', trackId: '5GUYJTQap5F3RDQiCOJhrS' },
      { artist: 'Post Malone', title: 'I\'m Gonna Be', trackId: '1ckLp8lCl8LipXI0ypX72m' },
    ],
  },
  'trying-to-believe': {
    name: 'Trying to Believe in Something',
    description: 'When you\'re reaching for meaning, faith, or a version of yourself you\'re not sure is real yet.',
    icon: Compass,
    gradient: 'from-[#D9A860] to-[#C0935A]',
    songs: [
      { artist: 'Zach Bryan (ft. Bon Iver)', title: 'Boys of Faith', trackId: '4Zj2uX6ApCFK9XzjwIhCIr' },
      { artist: 'Sam Barber', title: 'Music for the Soul', trackId: '2CkZIsVGVK7vOpWlPjJ2SE' },
      { artist: 'BigXthaPlug (ft. Luke Combs)', title: 'Pray Hard', trackId: '6p6iLtRA7a93kXhkomJUPo' },
      { artist: 'Noah Kahan (ft. Post Malone)', title: 'Dial Drunk', trackId: '22VHOlVYBqytsrAqV8yXBK' },
      { artist: 'Tyler, The Creator', title: 'BEST INTEREST', trackId: '3jHdKaLCkuNEkWcLVmQPCX' },
      { artist: 'Frank Ocean, JAY-Z, Tyler, The Creator', title: 'Biking', trackId: '2q0VexHJirnUPnEOhr2DxK' },
      { artist: 'billy woods, Kenny Segal, Danny Brown', title: 'Year Zero', trackId: '4pepbIXjq5Thakr90P3VHq' },
      { artist: 'Playboi Carti', title: 'Location', trackId: '3yk7PJnryiJ8mAPqsrujzf' },
    ],
  },
  'need-to-escape': {
    name: 'Need to Escape My Head for a While',
    description: 'When your thoughts are too loud and you want something that lifts you out of them.',
    icon: Wind,
    gradient: 'from-[#8B7E74] to-[#726B63]',
    songs: [
      { artist: 'Lainey Wilson', title: 'Atta Girl', trackId: '5yDmKWFlzwTRU4LPyD9MCi' },
      { artist: 'The Highwomen', title: 'Crowded Table', trackId: '5HuaHij4kVpfEVv93MYCeW' },
      { artist: 'Miranda Lambert', title: 'No Man\'s Land', trackId: '161YJMujRNIZNYn01GSDTs' },
      { artist: 'Beyoncé', title: 'Texas Hold \'Em', trackId: '0Z7nGFVCLfixWctgePsRk9' },
      { artist: 'JID', title: 'Gz', trackId: '0vH25LloTmsmsh5uCuj0JC' },
      { artist: 'Isaiah Rashad', title: '4r Da Squaw', trackId: '71lyUtIPCMAYjTwwwxy2jW' },
      { artist: 'Future', title: 'I Serve the Base', trackId: '1Rq4GtIucW9CAcF8B6PAbW' },
      { artist: 'A$AP Rocky', title: 'Holy Ghost', trackId: '6AHNkRbVzkh95xilnYzDT7' },
    ],
  },
};

export default function MoodDetailPage() {
  const { moodId } = useParams<{ moodId: string }>();
  const mood = moodId ? moodData[moodId] : null;

  if (!mood) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center text-[#4A403A]">
          <h2>Mood not found</h2>
          <Link to="/moods" className="text-[#4A403A]/70 hover:text-[#4A403A]">
            ← Back to all moods
          </Link>
        </div>
      </div>
    );
  }

  const Icon = mood.icon;

  return (
    <div className="min-h-screen">
      {/* Header with gradient */}
      <div className={`bg-gradient-to-br ${mood.gradient} py-20 px-6`}>
        <div className="max-w-4xl mx-auto">
          <Link 
            to="/moods" 
            className="inline-flex items-center gap-2 text-[#F5F1E8]/90 hover:text-[#F5F1E8] mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Moods
          </Link>
          
          <div className="flex items-start gap-6">
            <div className="p-4 bg-[#F5F1E8]/20 backdrop-blur-sm rounded-2xl">
              <Icon className="w-12 h-12 text-[#F5F1E8]" />
            </div>
            <div>
              <h1 className="text-[#F5F1E8] mb-3">
                {mood.name}
              </h1>
              <p className="text-[#F5F1E8]/90 text-lg">
                {mood.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="bg-[#F9F6F1] rounded-3xl p-8 border border-[#4A403A]/10 mb-12">
          <h2 className="text-[#4A403A] mb-6">
            Curated Songs
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mood.songs.map((song, index) => (
              <div key={index} className="rounded-xl overflow-hidden">
                <iframe
                  src={`https://open.spotify.com/embed/${song.isAlbum ? 'album' : 'track'}/${song.trackId}?utm_source=generator&theme=0`}
                  width="100%"
                  height="152"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  title={`${song.artist} - ${song.title}`}
                ></iframe>
              </div>
            ))}
          </div>

          <p className="text-[#4A403A]/60 text-sm mt-8">
            These songs are carefully selected to match the emotional landscape of this mood. 
            Each track contributes to the overall feeling and experience.
          </p>
        </div>
      </div>
    </div>
  );
}
