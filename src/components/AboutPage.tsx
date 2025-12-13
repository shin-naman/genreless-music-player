export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-[#4A403A] text-center mb-16">
        About This Project
      </h1>

      {/* Personal Reflection */}
      <div className="mb-12 bg-[#F9F6F1] rounded-3xl p-10 border border-[#4A403A]/10">
        <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
         <div className="w-32 h-32 rounded-2xl border border-[#4A403A]/20 overflow-hidden flex-shrink-0">
          <img
            src="https://cdn.discordapp.com/attachments/755166996831928421/1449186444827693149/me.png?ex=693dfb8d&is=693caa0d&hm=a801fc6f66d98f96ff2f010cf38e6e376dadef5021a69d204b43f58163e86c55&"
            alt="Photo of the creator"
            className="w-full h-full object-cover"
            />
        </div>
          <div className="flex-1">
            <h2 className="text-[#4A403A] mb-4">
              Why I Built This
            </h2>
            <div className="space-y-4 text-[#4A403A]/80 leading-relaxed">
              <p>
                This project started in class, when we talked about how genres in music and society shape the ways we see people. Genre isn’t just a musical category, it’s a way of assigning identity. Country becomes “straight and white.” R&B becomes “Black.” And suddenly, artists are boxed in before they’re even heard.

              </p>
              <p>
               I realized that the same forces that restrict artists restrict people.
We’re categorized by gender, race, class, sexuality — labels that feel fixed even when our identities aren’t. It made me think about what a genreless world could look like, not just in music but in how we understand each other.

              </p>
              <p>
               Using music felt right because it sits at the center of this class and because it’s something deeply personal to me. So instead of reorganizing songs by sound, I reorganized them by human feeling. 

              </p>
              <p>
                This website is a worldmaking experiment, not a music product.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* What This Could Become */}
      <div className="mb-12 bg-[#F9F6F1] rounded-3xl p-10 border border-[#4A403A]/10">
        <h2 className="text-[#4A403A] mb-6">
          What This Could Become
        </h2>
        <div className="space-y-4 text-[#4A403A]/80 leading-relaxed">
          <p>
            Right now, this is a prototype, but the concept goes beyond playlists:
          </p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>It could expand into a project about how categories shape identity.</li>
            <li>It could become a collaborative space where people submit their own emotional worlds.</li>
            <li>It could be a research tool for understanding how music connects across difference.</li>
            <li>It could spark a conversation about how queer and marginalized artists are constrained by genre expectations.</li>
            <li>It could challenge how we think about belonging, both inside and outside country music.</li>
          </ul>
          <p className="mt-6">
            This isn't about replacing Spotify.
It’s about imagining a world where we organize experience differently. A world where we center feeling, complexity, and connection instead of labels.
          </p>
          <p>
          A genreless world isn’t a world without differences.
It’s a world where difference doesn’t become destiny.
This project is just one way of imagining how we might get closer to that.

          </p>
        </div>
      </div>
    </div>
  );
}
