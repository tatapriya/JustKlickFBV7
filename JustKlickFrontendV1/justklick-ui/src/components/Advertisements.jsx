import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Advertisements() {
  const navigate = useNavigate();

  const [hovered, setHovered] = useState(0);

  const adsData = [
    {
      title: "Colleges",
      desc: "Top colleges and admissions",
      current: 0,
      images: [
        "https://images.unsplash.com/photo-1523050854058-8df90110c9f1",
        "https://images.unsplash.com/photo-1562774053-701939374585",
        "https://images.unsplash.com/photo-1541339907198-e08756dedf3f",
        "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a",
      ],
    },

    {
      title: "Software Trainings",
      desc: "Learn trending tech skills",
      current: 0,
      images: [
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c",
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
      ],
    },

    {
      title: "Overseas",
      desc: "Study abroad opportunities",
      current: 0,
      images: [
        "https://images.unsplash.com/photo-1526779259212-939e64788e3c",
        "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
        "https://images.unsplash.com/photo-1499856871958-5b9627545d1a",
        "https://images.unsplash.com/photo-1467269204594-9661b134dd2b",
      ],
    },

    {
      title: "Hostels",
      desc: "Safe and affordable stays",
      current: 0,
      images: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945",
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
      ],
    },
  ];

  const [cards, setCards] = useState(adsData);

  useEffect(() => {
    setHovered(0);
  }, []);

  const nextImage = (cardIndex, e) => {
    e.stopPropagation();

    const updatedCards = [...cards];

    updatedCards[cardIndex].current =
      (updatedCards[cardIndex].current + 1) %
      updatedCards[cardIndex].images.length;

    setCards(updatedCards);
  };

  const prevImage = (cardIndex, e) => {
    e.stopPropagation();

    const updatedCards = [...cards];

    updatedCards[cardIndex].current =
      (updatedCards[cardIndex].current - 1 +
        updatedCards[cardIndex].images.length) %
      updatedCards[cardIndex].images.length;

    setCards(updatedCards);
  };

  return (
    <div className="w-full py-8 px-4 md:px-6 overflow-hidden">

      <div className="flex gap-3 w-full h-[320px]">

        {cards.map((item, i) => {
          const active = hovered === i;

          return (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onClick={() => navigate("/contact")}
              className={`
                relative
                rounded-[30px]
                overflow-hidden
                cursor-pointer
                transition-all
                duration-500
                ease-in-out
                shadow-xl
                flex-shrink-0
                ${
                    active
                    ? "w-[42%]"
                    : "w-[17%]"
                }
              `}
            >

              <img
                src={item.images[item.current]}
                alt={item.title}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-black/35"></div>

              <div className="absolute inset-0 z-20 p-5 flex flex-col justify-between text-white">

                <div>
                  <h2
                    className={`font-bold leading-tight transition-all duration-500 ${
                      active ? "text-3xl" : "text-xl"
                    }`}
                  >
                    {item.title}
                  </h2>

                  <p
                    className={`mt-3 transition-all duration-500 ${
                      active
                        ? "opacity-100 text-sm"
                        : "opacity-90 text-xs"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>

               
              </div>

              <button
                onClick={(e) => prevImage(i, e)}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-30 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg"
              >
                <ChevronLeft size={18} />
              </button>

              <button
                onClick={(e) => nextImage(i, e)}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-30 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg"
              >
                <ChevronRight size={18} />
              </button>

            </div>
          );
        })}
      </div>
    </div>
  );
}