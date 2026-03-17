import React, { useState } from "react";
import Newsitem from "../components/Newsitem";

const News = () => {
  const [articles] = useState([
    {
      source: { id: "bbc-sport", name: "BBC Sport" },
      author: null,
      title: "Spurs respond to Tudor's defiant call with deserved Anfield draw",
      description:
        "Spurs interim coach Igor Tudor told his players they could \"cry or fight\". BBC Sport chief football writer Phil McNulty saw a display of defiance to draw at Liverpool.",
      url: "http://www.bbc.co.uk/sport/football/articles/ckgl55pnk90o",
      urlToImage:
        "https://ichef.bbci.co.uk/ace/branded_sport/1200/cpsprodpb/6f5d/live/a436d770-20ab-11f1-9120-a910fc22c6ac.jpg",
      publishedAt: "2026-03-15T20:37:26.8036184Z",
      content:
        "Spurs had shown this new-found spirit even before they suffered the blow of Dominik Szoboszlai's 18th minute free-kick, a decent strike but one that a poorly-positioned Guglielmo Vicario… [+1509 chars]",
    },
    {
      source: { id: "abc-news-au", name: "ABC News (AU)" },
      author: "https://www.abc.net.au/news/jacqueline-howard/10714828",
      title: "Live: Fifth member of Iranian women's soccer team leaves Australia",
      description:
        "A fifth member of the Iranian women's football team withdraws their claim of asylum and leaves the country overnight.",
      url: "https://www.abc.net.au/news/2026-03-16/live-updates-war-in-the-middle-east-iran-us-israel/106457864",
      urlToImage:
        "https://live-production.wcms.abc-cdn.net.au/daceba18632cc50f77dca7f7b55e58e6?impolicy=wcms_watermark_news&cropH=2813&cropW=5000&xPos=0&yPos=157&width=862&height=485&imformat=generic",
      publishedAt: "2026-03-15T19:36:05Z",
      content:
        "Good morning, I'm Jacqueline Howard, and alongside the ABC team, I'm bringing you the latest on the conflict in the Middle East this morning… [+503 chars]",
    },
    {
      source: { id: "bleacher-report", name: "Bleacher Report" },
      author: "David Kenyon",
      title: "Unique Stats from the 2023 College Football Regular Season",
      description:
        "Numbers are an integral part of college football. Whether you're previewing games, ranking teams or picking an award winner, statistics help shape the story.…",
      url: "https://bleacherreport.com/articles/10100739-unique-stats-from-the-2023-college-football-regular-season",
      urlToImage:
        "https://media.bleacherreport.com/image/upload/c_fill,g_faces,w_3800,h_2000,q_95/v1702319871/sdx1wjlqkcqz3anqfabp.jpg",
      publishedAt: "2023-12-12T12:00:00Z",
      content:
        "Zach Bolinger/Icon Sportswire via Getty Images Speaking of Iowa... What makes the Hawkeyes' stellar defensive season even more impressive is how much the team desperately needed it… [+711 chars]",
    },
  ]);

  return (
     <div className="max-w-6xl mx-auto p-6 mt-8">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800">
        FlokiNews - Top Headlines
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {articles.map((article, index) => (
          <Newsitem
            key={index}
            title={article.title}
            description={article.description}
            img={article.urlToImage}
            url={article.url}
            source={article.source.name}
            publishedAt={article.publishedAt}
          />
        ))}
      </div>
    </div>
  );
};

export default News;