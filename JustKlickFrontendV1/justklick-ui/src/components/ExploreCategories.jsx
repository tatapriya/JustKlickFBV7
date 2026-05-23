import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function ExploreCategories() {

  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [showAll, setShowAll] = useState(false);

  const loadCategories = async () => {
    try {
      const res = await api.get("/categories/");
      setCategories(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const visibleCategories = showAll
    ? categories
    : categories.slice(0, 5);

  const hasMore = categories.length > 5;

  return (
    <section className="py-14">

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">

        {/* HEADING */}
        <div className="mb-10 text-center">

          <h2 className="text-[32px] font-extrabold text-[#0b1f4d]">
            Explore by Category
          </h2>

          <p className="mt-2 text-[15px] text-gray-500">
            Choose from available categories
          </p>

        </div>

        {/* CATEGORY GRID */}
        <div
          className="
            mt-12
            grid
            gap-4
            [grid-template-columns:repeat(auto-fit,minmax(130px,1fr))]            "
        >

          {/* CATEGORY CARDS */}
          {visibleCategories.map((item) => (

            <div
              key={item.id}
              onClick={() => navigate(`/category/${item.slug}`)}
              className="group cursor-pointer max-w-[220px] w-full mx-auto"            >

              {/* IMAGE CARD */}
              <div
                className="
                  relative
                  h-[300px]
                  overflow-hidden
                  rounded-[22px]
                  shadow-sm
                  transition-all
                  duration-300
                  group-hover:-translate-y-1
                  group-hover:shadow-xl
                "
              >

                <img
                  src={
                    item.image?.trim()
                      ? item.image
                      : "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700"
                  }
                  alt={item.title}
                  className="
                    h-full
                    w-full
                    object-cover
                    transition-transform
                    duration-500
                    group-hover:scale-105
                  "
                />

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />

                {/* TITLE INSIDE CARD */}
                <div className="absolute bottom-4 left-4 right-4">

                  <h3 className="text-[18px] font-bold text-white leading-[24px]">
                    {item.title}
                  </h3>

                </div>

              </div>

            </div>
          ))}

          {/* MORE CARD */}
          {!showAll && hasMore && (

            <div
              onClick={() => setShowAll(true)}
              className="group cursor-pointer max-w-[220px] w-full mx-auto"            >

              <div
                className="
                  relative
                  flex
                  h-[300px]
                  items-center
                  justify-center
                  overflow-hidden
                  rounded-[22px]
                  bg-gradient-to-br
                  from-[#0b1f4d]
                  via-[#2563eb]
                  to-[#4f46e5]
                  shadow-sm
                  transition-all
                  duration-300
                  group-hover:-translate-y-1
                  group-hover:shadow-xl
                "
              >

                <div className="text-center">

                  <h2 className="text-[30px] font-extrabold text-white">
                    +
                  </h2>

                  <p className="mt-2 text-[18px] font-semibold text-white">
                    View All
                  </p>

                </div>

              </div>

            </div>
          )}

        </div>

        {/* SHOW LESS BUTTON */}
        {showAll && hasMore && (

          <div className="mt-10 text-center">

            <button
              onClick={() => setShowAll(false)}
              className="
                rounded-full
                bg-[#0b1f4d]
                px-6
                py-3
                text-sm
                font-semibold
                text-white
                transition-all
                duration-300
                hover:bg-[#16357a]
              "
            >
              Show Less
            </button>

          </div>
        )}

      </div>

    </section>
  );
}