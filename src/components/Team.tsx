"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const teamMembers = [
  {
    id: "vanessa",
    name: "Vanessa Vo",
    title: "CEO",
    photo: "/images/team/vanessa.png",
    bio: "The ultimate multitasker! When she's not brainstorming brilliant business ideas, she's designing for her own children's clothing brand, VANVO. Obsessed with fashion and self-development - soaks up podcasts and books like they're going out of style!",
    zoom: false,
  },
  {
    id: "lucas",
    name: "Lucas Vo",
    title: "Chief Revenue Officer (CRO)",
    photo: "/images/team/lucas.jpeg",
    bio: "Gadget guru, tech trendsetter, and innovation enthusiast. He's the guy who's always a step ahead, whether it's the latest must-have device or the next big tech breakthrough. Lucas lives on the cutting edge, constantly hunting down what's new and making it look effortless.",
    zoom: false,
  },
  {
    id: "chanaka",
    name: "Chanaka Mannapperuma",
    title: "Chief Technology Officer (CTO)",
    photo: "/images/team/chanaka.png",
    bio: "The architect behind the scenes, turning big ideas into systems that actually run. Chanaka is happiest deep in code, chasing that clean, elegant solution most people never see. If there's a smarter way to build it, he's already three commits in, and it's probably running faster than you'd expect.",
    zoom: "115",
  },
  {
    id: "leo",
    name: "Leonardo Pham",
    title: "Product Design Engineer",
    photo: "/images/team/leo.png",
    bio: "Lives at the intersection of code and craft, where pixel-perfect design meets shipped product. When he's not building something custom or tinkering with the latest AI tools, he's probably obsessing over micro-interactions or finding new ways to make tech feel a little more human.",
    zoom: false,
  },
  {
    id: "alexander",
    name: "Alexander Vo",
    title: "Country Sales Director",
    photo: "/images/team/alexander.jpeg",
    bio: "Leads the country sales charge with the same discipline he brings to the gym: show up, put in the reps, get results. Alexander is all about the grind and the good time that follows, whether that's a heavy lift or a night out with the team. He knows the best deals, like the best sessions, come down to consistency and good energy.",
    zoom: false,
  },
  {
    id: "ofelia",
    name: "Ofelia Åkerberg",
    title: "Regional Sales Director",
    photo: "/images/team/ofelia.jpeg",
    bio: "She runs the region like a setlist, every deal building to the big finish. When she's off the clock, Ofelia's making music, whether that's singing at full volume or getting lost in a new favorite song. She brings the same energy to sales that she brings to a chorus: perfect timing, real feeling, and a knack for hitting the note everyone remembers.",
    zoom: false,
  },
];

export default function Team() {
  const [selectedMember, setSelectedMember] = useState(teamMembers[0]);

  return (
    <section id="team" className="pt-8 md:pt-12 lg:pt-16 pb-16 md:pb-24 lg:pb-32 px-4 md:px-8 lg:px-16 bg-white">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4">
            Our Team
          </h2>
          <p className="text-grey-600 max-w-2xl mx-auto text-lg">
            A tight-knit team of designers, developers, and strategists turning
            bold ideas into digital realities. We move fast, think smart, and
            build with purpose.
          </p>
        </motion.div>

        {/* Team Photos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 lg:gap-8">
            {teamMembers.map((member) => (
              <button
                key={member.id}
                onClick={() => setSelectedMember(member)}
                className={`relative w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full overflow-hidden transition-all duration-300 ${
                  selectedMember.id === member.id
                    ? "opacity-100 ring-4 ring-black ring-offset-4"
                    : "opacity-50 hover:opacity-80"
                }`}
              >
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  className="object-cover grayscale"
                  style={member.zoom ? { transform: `scale(1.${member.zoom.toString().slice(-2)})` } : undefined}
                  sizes="(max-width: 768px) 80px, (max-width: 1024px) 112px, 128px"
                />
              </button>
            ))}
          </div>
        </motion.div>

        {/* Selected Member Info */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedMember.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-black mb-2">
              {selectedMember.name}
            </h3>
            <p className="text-grey-500 font-medium mb-4">{selectedMember.title}</p>
            <p className="text-grey-700 max-w-2xl mx-auto leading-relaxed">
              {selectedMember.bio}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
