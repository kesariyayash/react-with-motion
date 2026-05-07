import { useEffect, useState } from "react";
import { useRef } from "react";
import { motion } from "motion/react";

const useOutsideClickHandler = (callback) => {
  const ref = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        callback();
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [callback]);

  return ref;
};

const Cards = () => {
  const cards = [
    {
      description: "Lana Del Rey",
      title: "Summertime Sadness",
      src: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&h=500&fit=crop",
      ctaText: "Play",
      ctaLink: "https://open.spotify.com",
      content: () => (
        <div className="space-y-2 text-[10px] text-neutral-500">
          <p>
            Lana Del Rey, an iconic American singer-songwriter, is celebrated
            for her melancholic and cinematic music style. Her songs often
            explore themes of tragic romance, glamour, and melancholia, drawing
            inspiration from both contemporary and vintage pop culture. With a
            career spanning numerous critically acclaimed albums, Lana Del Rey
            has established herself as a unique and influential figure in the
            music industry.
          </p>
          <p>
            Summertime Sadness stands as one of her signature tracks, embodying
            the nostalgic and wistful atmosphere that defines her aesthetic. The
            song's melancholic melody combined with deeply introspective lyrics
            creates a haunting portrait of lost love and longing. Its cinematic
            quality and vintage influences have made it enduringly popular
            across generations.
          </p>
        </div>
      ),
    },
    {
      description: "Arijit Singh",
      title: "Ae Dil Hai Mushkil",
      src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=500&fit=crop",
      ctaText: "Play",
      ctaLink: "https://open.spotify.com",
      content: () => (
        <div className="space-y-2 text-[10px] text-neutral-500">
          <p>
            Arijit Singh is a renowned Indian playback and independent singer
            known for his soulful and emotive voice. He has delivered some of
            the most memorable Bollywood tracks and is celebrated for his
            ability to convey deep emotions through his music. His versatility
            spans from romantic ballads to folk-inspired compositions, making
            him one of the most sought-after singers in contemporary Indian
            music.
          </p>
          <p>
            Ae Dil Hai Mushkil showcases his emotional depth and musical range.
            The track's melancholic arrangement perfectly complements his
            nuanced vocal delivery, creating an unforgettable listening
            experience that speaks to the heart of anyone who has experienced
            complex emotions in relationships and love.
          </p>
        </div>
      ),
    },
    {
      description: "Mithoon",
      title: "Tum Hi Ho",
      src: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=500&h=500&fit=crop",
      ctaText: "Play",
      ctaLink: "https://open.spotify.com",
      content: () => (
        <div className="space-y-2 text-[10px] text-neutral-500">
          <p>
            Tum Hi Ho from Aashiqui 2 is one of Mithoon's most iconic
            compositions, sung by Arijit Singh. The song became a cultural
            phenomenon upon its release in 2013 and remains one of the most
            streamed Bollywood songs of all time. Mithoon's signature
            melancholic style and poetic sensibility shine through in every note
            of this timeless romantic ballad.
          </p>
          <p>
            The haunting piano melody, combined with Arijit's soul-stirring
            vocals, creates a masterpiece of emotional storytelling. This song
            has become synonymous with deep love and heartfelt romance,
            resonating across cultures and languages, making it a global anthem.
          </p>
        </div>
      ),
    },
    {
      description: "The Weeknd",
      title: "Blinding Lights",
      src: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=500&h=500&fit=crop",
      ctaText: "Play",
      ctaLink: "https://open.spotify.com",
      content: () => (
        <div className="space-y-2 text-[10px] text-neutral-500">
          <p>
            The Weeknd is a Canadian singer, songwriter, and producer who has
            become one of the most influential artists of his generation. Known
            for his distinctive vocal range and innovative production, he has
            created numerous hit tracks that blend genres like R&B, pop, and
            hip-hop.
          </p>
          <p>
            Blinding Lights emerged as a global phenomenon, breaking streaming
            records and dominating charts worldwide. The track's infectious
            synth-pop groove, pulsing beats, and The Weeknd's signature falsetto
            create an irresistible sonic experience that has become a modern
            classic in pop music.
          </p>
        </div>
      ),
    },
    {
      description: "Arijit Singh",
      title: "Kabira",
      src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&h=500&fit=crop",
      ctaText: "Play",
      ctaLink: "https://open.spotify.com",
      content: () => (
        <div className="space-y-2 text-[10px] text-neutral-500">
          <p>
            Kabira from Yeh Jawaani Hai Deewani is a masterpiece of emotional
            storytelling. Arijit Singh's hauntingly beautiful voice combined
            with poetic lyrics created a song that resonates deeply with
            millions. It remains one of the most streamed Hindi songs of all
            time.
          </p>
          <p>
            The song's spiritual undertones and deeply personal lyrics explore
            themes of love, loss, and self-discovery. Its cinematic quality and
            melancholic arrangement make it perfect for moments of
            introspection, capturing the essence of youthful romance and the
            bittersweetness of fleeting moments.
          </p>
        </div>
      ),
    },
    {
      description: "Pritam & KK",
      title: "Khuda Jaane",
      src: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=500&h=500&fit=crop",
      ctaText: "Play",
      ctaLink: "https://open.spotify.com",
      content: () => (
        <div className="space-y-2 text-[10px] text-neutral-500">
          <p>
            Khuda Jaane is a soulful duet by KK that became an instant classic.
            The song's melancholic melody and introspective lyrics made it an
            anthem for a generation. Pritam's composition perfectly complements
            KK's emotional vocals in this unforgettable track.
          </p>
          <p>
            Released from the film Chandni Bar, this song transcended its film
            origins to become a standalone masterpiece. The phrase "Khuda Jaane"
            (God knows) perfectly encapsulates the uncertainty and longing
            present in the track, making it resonate with listeners experiencing
            similar emotional turbulence and romantic confusion.
          </p>
        </div>
      ),
    },
  ];

  const [current, setCurrent] = useState(null);

  const ref = useOutsideClickHandler(() => setCurrent(null));

  return (
    <div className="relative min-h-screen bg-gray-100 py-20">
      {current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-10 h-full w-full bg-black/50 backdrop-blur-sm"
        ></motion.div>
      )}
      {current && (
        <motion.div
          layoutId={`card-${current.title}`}
          ref={ref}
          className="fixed inset-0 z-20 m-auto h-[550px] w-100 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4"
        >
          <motion.img
            layoutId={`card-image-${current.title}`}
            src={current.src}
            alt={current.title}
            className="aspect-square w-full rounded-xl"
          />

          <div className="flex flex-col items-center justify-between">
            <div className="flex w-full flex-row items-center justify-between gap-2 py-4">
              <div className="mt-2 flex flex-col items-start gap-2">
                <motion.h2
                  layoutId={`card-heading-${current.title}`}
                  className="text-xl font-bold tracking-tight text-black"
                >
                  {current.title}
                </motion.h2>
                <motion.p
                  layoutId={`card-desc-${current.title}`}
                  className="text-md text-neutral-500"
                >
                  {current.description}
                </motion.p>
              </div>
              <motion.div>
                <a
                  layoutId={`card-cta-${current.title}`}
                  href={current.ctaLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-md rounded-full bg-green-500 px-4 py-2 text-white"
                >
                  {current.ctaText}
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ delay: 0.2 }}
              className="h-55 overflow-auto [mask-image:linear-gradient(to_top,transparent,black_50%)] pb-20 [&::-webkit-scrollbar]:hidden"
            >
              {current.content()}
            </motion.div>
          </div>
        </motion.div>
      )}
      <div className="mx-auto flex max-w-lg flex-col gap-10">
        {cards.map((card) => (
          <motion.button
            onClick={(e) => {
              e.stopPropagation();
              setCurrent(card);
            }}
            layoutId={`card-${card.title}`}
            key={card.title}
            className="flex cursor-pointer items-center justify-between rounded-2xl border border-neutral-200 bg-white p-4"
          >
            <div className="flex items-center gap-4">
              <motion.img
                layoutId={`card-image-${card.title}`}
                src={card.src}
                alt={card.title}
                className="aspect-square h-14 rounded-lg"
              />
              <div className="flex flex-col items-start gap-2">
                <motion.h2
                  layoutId={`card-heading-${card.title}`}
                  className="text-xl font-bold tracking-tight text-black"
                >
                  {card.title}
                </motion.h2>
                <motion.p
                  layoutId={`card-desc-${card.title}`}
                  className="text-md text-neutral-500"
                >
                  {card.description}
                </motion.p>
              </div>
            </div>
            <motion.div
              layoutId={`card-cta-${card.title}`}
              className="text-md rounded-full bg-green-500 px-4 py-2 text-white"
            >
              {card.ctaText}
            </motion.div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default Cards;
