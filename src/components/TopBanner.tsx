"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import LoginModel from "../model/LoginModel";

const TopBanner = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const scrollingText = "REGISTRATIONS ARE OPEN FOR ADMISSIONS FOR THIS YEAR";
  const textContent = `${scrollingText} • ${scrollingText} • ${scrollingText} • ${scrollingText} • `;

  return (
    <div className="w-full bg-[#DAA520] border-t-2 border-[#8B6914] border-b-2 border-[#8B6914]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 md:gap-4 py-2.5 md:py-3">

          {/* Scrolling Message */}
          <div className="flex-1 overflow-hidden relative min-w-0">
            <div className="marquee-wrapper">
              <div className="marquee-track">
                <div className="marquee-item font-semibold text-sm md:text-base text-gray-900 whitespace-nowrap">
                  {textContent}
                </div>
                <div className="marquee-item font-semibold text-sm md:text-base text-gray-900 whitespace-nowrap">
                  {textContent}
                </div>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center gap-3">
            <Button
              onClick={() => setIsModalOpen(true)}
              className="bg-primary text-primary-foreground font-bold px-6 py-2 rounded-lg"
            >
              Login
            </Button>
          </div>

        </div>
      </div>

      {/* Modal */}
      <LoginModel isOpen={isModalOpen} setIsOpen={setIsModalOpen} />

      {/* Styles */}
      <style>{`
        .marquee-wrapper {
          overflow: hidden;
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 20s linear infinite;
        }
        .marquee-item {
          padding-right: 4rem;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
};

export default TopBanner;