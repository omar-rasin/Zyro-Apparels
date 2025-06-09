import Image from "next/image"

export default function About() {
  return (
    <div className="pt-16">
      {/* About Header */}
      <section className="bg-zyro-black py-20 text-center text-zyro-offwhite">
        <div className="container mx-auto px-4">
          <h1 className="mb-4 text-4xl font-bold tracking-tighter md:text-5xl">
            ABOUT <span className="text-zyro-orange">ZYRO</span>
          </h1>
          <p className="mx-auto max-w-2xl text-zyro-offwhite/80">
            We're more than just a clothing brand. We're a movement, a lifestyle, and a community.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-zyro-offwhite py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-8 text-3xl font-bold tracking-tighter text-zyro-black md:text-4xl">OUR STORY</h2>
            <div className="mb-12 space-y-6 text-left text-zyro-black/80">
              <p>
                Zyro was born from a vision to revolutionize streetwear. Frustrated by the lack of bold, high-quality
                designs in the market, we set out to create something different—something that truly stood out. What
                started as an idea between two friends quickly transformed into a brand committed to redefining
                acid-washed fashion.
              </p>
              <p>
                At Zyro, we believe streetwear is more than just clothing; it's a form of self-expression. Our mission
                is to make high-quality, uniquely designed apparel accessible to everyone, without breaking the bank. We
                launched with acid-washed t-shirts, blending creativity with comfort, and soon, we'll expand into
                trousers and hoodies, bringing our signature style to more essentials.
              </p>
              <p>
                Our brand is built on three core values: Authenticity, Creativity, and Sustainability. We create
                clothing that empowers individuals to express their true selves, pushing boundaries with innovative
                designs while remaining committed to ethical production and reducing our environmental footprint.
              </p>
              <p>
                Zyro isn't just about fashion—it's about making a statement. This is just the beginning, and we're here
                to disrupt the game. Join us in redefining streetwear, one bold piece at a time.
              </p>
            </div>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            <Image
              src="/placeholder.svg?height=600&width=800"
              alt="ZYRO workshop"
              width={800}
              height={600}
              className="rounded-md object-cover"
            />
            <Image
              src="/placeholder.svg?height=600&width=800"
              alt="ZYRO design process"
              width={800}
              height={600}
              className="rounded-md object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-zyro-black py-20 text-zyro-offwhite">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tighter md:text-4xl">
            OUR <span className="text-zyro-orange">VALUES</span>
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-md bg-zyro-black/50 p-8 text-center shadow-lg">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-zyro-orange text-zyro-offwhite">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="h-8 w-8"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold">AUTHENTICITY</h3>
              <p className="text-zyro-offwhite/70">
                We create clothing that empowers individuals to express their true selves without compromise.
              </p>
            </div>
            <div className="rounded-md bg-zyro-black/50 p-8 text-center shadow-lg">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-zyro-orange text-zyro-offwhite">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="h-8 w-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold">CREATIVITY</h3>
              <p className="text-zyro-offwhite/70">
                We push boundaries and challenge conventions through innovative designs and techniques.
              </p>
            </div>
            <div className="rounded-md bg-zyro-black/50 p-8 text-center shadow-lg">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-zyro-orange text-zyro-offwhite">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  className="h-8 w-8"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-xl font-bold">SUSTAINABILITY</h3>
              <p className="text-zyro-offwhite/70">
                We're committed to ethical production practices and reducing our environmental footprint.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-zyro-offwhite py-20">
        <div className="container mx-auto px-4">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tighter text-zyro-black md:text-4xl">
            THE TEAM
          </h2>
          <div className="mx-auto max-w-4xl">
            <div className="grid gap-12 sm:grid-cols-3">
              {teamMembers.map((member) => (
                <div key={member.name} className="text-center">
                  <div className="mb-4 overflow-hidden rounded-md">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      width={300}
                      height={300}
                      className="aspect-square w-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-zyro-black">{member.name}</h3>
                  <p className="text-zyro-orange">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const teamMembers = [
  {
    name: "Omar Rasin",
    role: "Head of Production & Quality Control",
    image: "/images/team/omar-rasin.png",
  },
  {
    name: "Devneel Chakraborty",
    role: "Head of Designs",
    image: "/images/team/devneel-chakraborty.png",
  },
  {
    name: "Ayman Murshed",
    role: "Head of Shipments and Finance",
    image: "/placeholder.svg?height=300&width=300",
  },
]

