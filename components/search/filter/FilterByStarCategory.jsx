"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function FilterByStarCategory() {
  const [query, setQuery] = useState([]);
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const params = new URLSearchParams(searchParams);

  const handleChange = (e) => {
    event.preventDefault();
    const name = event.target.name;
    const checked = event.target.checked;

    if (checked) {
      setQuery((prev) => [...prev, name]);
    } else {
      const filtered = query.filter((item) => item !== name);
      setQuery(filtered);
    }
  };

  useEffect(() => {
    const category = params.get("category");
    if (category) {
      const decodedCategory = decodeURI(category);
      const queryInCategory = decodedCategory.split("|");
      setQuery(queryInCategory);
    }
  }, []);

  useEffect(() => {
    if (query.length > 0) {
      params.set("category", encodeURI(query.join("|")));
    } else {
      params.delete("category");
    }
    replace(`${pathname}?${params.toString()}`);
  }, [query]);

  return (
    <div>
      <h3 className="font-bold text-lg">Star Category</h3>
      <form action="" className="flex flex-col gap-2 mt-2">
        <label htmlFor="fiveStar">
          <input
            onChange={handleChange}
            type="checkbox"
            name="5"
            id="fiveStar"
            checked={query.includes("5")}
          />
          5 Star
        </label>

        <label htmlFor="fourStar">
          <input
            onChange={handleChange}
            type="checkbox"
            name="4"
            id="fourStar"
            checked={query.includes("4")}
          />
          4 Star
        </label>

        <label htmlFor="threeStar">
          <input
            onChange={handleChange}
            type="checkbox"
            name="3"
            id="threeStar"
            checked={query.includes("3")}
          />
          3 Star
        </label>

        <label htmlFor="twoStar">
          <input
            onChange={handleChange}
            type="checkbox"
            name="2"
            id="twoStar"
            checked={query.includes("2")}
          />
          2 Star
        </label>

        <label htmlFor="oneStar">
          <input
            onChange={handleChange}
            type="checkbox"
            name="1"
            id="oneStar"
            checked={query.includes("1")}
          />
          1 Star
        </label>
      </form>
    </div>
  );
}
