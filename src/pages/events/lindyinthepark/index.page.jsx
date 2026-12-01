import { Suspense, use, useEffect, useMemo, useRef, useState } from "react";

import "./style.css";
import Meta from "@/common/layout/Meta";
import Layout from "@/common/layout/Layout";

// This page nests <div>s inside <p>s, which the browser's HTML parser
// rearranges, so its server-rendered markup can't be hydrated. It's still
// served pre-rendered, then rendered fresh in the browser.
export const hydrate = false;

export function Head() {
  return (
    <Meta
      title={"lindy in the vin park"}
      description={"casual dancing"}
      image={metadata}
    />
  );
}

import pic1 from "./1.gif";
import pic2 from "./2.gif";
import pic3 from "./3.gif";

export default function Root() {
  const steps = [
    "một",
    "một",
    "một",
    "hai",
    "hai",
    "hai",
    "ba",
    "ba",
    "-ha",
    "bốn",
    "bốn",
    "bốn",
    "năm",
    "năm",
    "-ha",
    "sấu",
    "sấu",
    "sấu",
  ];

  const [step, setStep] = useState(0);

  useEffect(() => {
    const int = setInterval(() => {
      setStep((step) => (step + 1) % steps.length);
    }, 200);
    return () => {
      clearInterval(int);
    };
  }, []);

  return (
    <div className="row">
      <div>
        <div className="title">linh đi họp in the park</div>
        <img src={pic3} />
        <div className="steps">{steps[step]}</div>
        <div>
          nhảy điều sờ-quynh
          <br />
          swing dancing
        </div>
        <div className="right">
          <a href="https://maps.app.goo.gl/Ke2aAzwPviqvdJ4j7">
            vinhome central park
          </a>
          <br />
          free
          <br />
          <a href="https://instagram.com/nohurryhen">@nohurryhen</a>
          <br />
          <br />
          friday, 7:30pm - 9:30pm
        </div>
        <br />
        <div>
          message me first, we might move
          <br />
          &nbsp; super casual, no strict
          <br />
          &nbsp; &nbsp; bring ur own water
          <br />
          &nbsp; &nbsp; &nbsp; dress for hot weather
          <br />
          <a href="https://maps.app.goo.gl/4KQSASkw685J3d268">bathrooms here</a>
          <br />
          &nbsp; &nbsp; <a href="https://maps.app.goo.gl/NSegpEkjbNq9XZii9">
            "residential" ;) ;) parking here
          </a>
          <br />
          &nbsp; &nbsp; &nbsp; &nbsp; <a href="https://maps.app.goo.gl/Yw7aEVDzZtNbTPnP9">
            convenience stores
          </a>
        </div>
      </div>
      <div>
        <img src={pic1} />
        <br />
        <img src={pic2} />
      </div>
    </div>
  );
}
