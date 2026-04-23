import React from "react";
import Button from "../components/Button";

function Hero() {
  return (
    <section>
      <div className="relative">
        <div className=" ">
          <img
            className="lg:h-screen w-full object-cover"
            src="https://egov-website-content.s3.ap-south-1.amazonaws.com/wp-content/uploads/2025/12/22121932/New-Home-Page-Banner-Image.png"
            alt=""
          />
        </div>
        <div>
          <div className="text-center space-y-4">
            <h1 className="text-blue-900 text-3xl">
              20 years of digital transformation in <br />
              public service delivery <br />
              <span>
                <span className="font-bold">It's possible.</span>
              </span>
            </h1>
            <p className="text-[12px] px-8 md:px-0 text-blue-800">
              Catalysts. Ecosystem enablers. Problem Solvers. <br />
              At eGov, we’re driven by the power of open digital infrastructure
              and ecosystems to enable governments deliver accessible, inclusive
              and transparent services to every citizen
            </p>
            <div className="flex justify-center items-center gap-5">
              <Button size="sm" bg={true} border={false}>
                Our Approach
              </Button>
              {/* <button>Our Approach</button> */}
              <Button bg={false} border={true} className="text-sm">
                Our Impact
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
