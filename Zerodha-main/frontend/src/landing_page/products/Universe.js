import React from "react";
import { Link } from "react-router-dom";

const partners = [
  {
    logo: "smallcaseLogo.png",
    title: "Smallcase",
    desc: "Thematic investment platform",
  },
  {
    logo: "streakLogo.png",
    title: "Streak",
    desc: "Algorithmic trading platform",
  },
  {
    logo: "sensibullLogo.svg",
    title: "Sensibull",
    desc: "Options trading platform",
  },
  {
    logo: "dittoLogo.png",
    title: "Ditto",
    desc: "Insurance platform",
  },
  {
    logo: "goldenpiLogo.png",
    title: "Goldenpi",
    desc: "Bonds trading platform",
  },
  {
    logo: "zerodhaFundhouse.png",
    title: "Zerodha Fundhouse",
    desc: "Asset management platform",
  },
];

function Universe() {
  const imgBase = `${process.env.PUBLIC_URL}/media/images`;

  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        {partners.map((p) => (
          <div className="col-4 p-3 mt-5" key={p.title}>
            <img src={`${imgBase}/${p.logo}`} alt={p.title} style={{ height: 60 }} />
            <p className="text-small text-muted mt-2">{p.desc}</p>
          </div>
        ))}

        <Link
          to="/signup"
          className="btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </Link>
      </div>
    </div>
  );
}

export default Universe;
