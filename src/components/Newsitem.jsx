import React from "react";
import { format } from "date-fns";

const Newsitem = ({ title, description, img, url, source, publishedAt }) => {
  const shortDescription =
    description.length > 100 ? description.slice(0, 100) + "..." : description;
  const shortTitle = title.length > 60 ? title.slice(0, 60) + "..." : title;

  const formattedDate = format(new Date(publishedAt), "MMM dd, yyyy");

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-500 flex flex-col overflow-hidden transform ">
      {img && (
        <img
          src={img}
          alt={title}
          className="w-full aspect-video object-cover"
        />
      )}

      <div className="p-4 flex flex-col flex-1">
        <h2 className="text-lg md:text-xl font-semibold mb-2 hover:text-blue-600 transition-colors">
          {shortTitle}
        </h2>
        <p className="text-gray-600 flex-1">{shortDescription}</p>

        {/* Source & Date */}
        <div className="mt-4 flex justify-between items-center text-sm text-gray-500">
          <span className="bg-gray-200 px-2 py-1 rounded-full">{source}</span>
          <span>{formattedDate}</span>
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors duration-200 text-center font-medium"
        >
          Read More
        </a>
      </div>
    </div>
  );
};

export default Newsitem;