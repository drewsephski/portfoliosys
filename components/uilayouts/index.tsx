/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable react-hooks/rules-of-hooks */
"use client";
import { Button } from "@/components/ui/button";
import ShimmerButton from "@/components/ui/shimmer-button";
import { cn } from "@/lib/utils";
import { ChevronsRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import HomeHeader from "./header";
import NewItemsLoading from "./new-items-loading";
import WordAnimator from "./word-animator";

const index = () => {
  const [localTheme, setLocalTheme] = useState<"light" | "dark">("light");

  const [blocks, setBlocks] = useState([]);

  const activeDivs = useMemo(
    () => ({
      0: new Set([4, 1]),
      2: new Set([3]),
      4: new Set([2, 5, 8]),
      5: new Set([4]),
      6: new Set([0]),
      7: new Set([1]),
      10: new Set([3]),
      12: new Set([7]),
      13: new Set([2, 4]),
      14: new Set([1, 5]),
      15: new Set([3, 6]),
    }),
    [], // No dependencies, so `activeDivs` will only be created once
  );
  useEffect(() => {
    const updateBlocks = () => {
      const { innerWidth, innerHeight } = window;
      const blockSize = innerWidth * 0.06; // Using 6vw for the block size
      const amountOfBlocks = Math.ceil(innerHeight / blockSize);

      const newBlocks = Array.from({ length: 17 }, (_, columnIndex) => (
        <div key={columnIndex} className="w-[6vw] h-full">
          {Array.from({ length: amountOfBlocks }, (_, rowIndex) => (
            <div
              key={rowIndex}
              className={cn(
                "h-[6vw] w-full border dark:border-[rgba(255,255,255,0.015)] border-gray-50",
                activeDivs[columnIndex as keyof typeof activeDivs]?.has(
                  rowIndex,
                )
                  ? "dark:bg-[rgba(255,255,255,0.03)] bg-gray-50"
                  : "",
              )}
              style={{ height: `${blockSize}px` }}
            ></div>
          ))}
        </div>
      ));
      // @ts-expect-error
      setBlocks(newBlocks);
    };

    updateBlocks();
    window.addEventListener("resize", updateBlocks);

    return () => window.removeEventListener("resize", updateBlocks);
  }, [activeDivs]);
    return (
    <div className={cn("relative", localTheme === "dark" ? "dark" : "light")}>
      <HomeHeader localTheme={localTheme} setLocalTheme={setLocalTheme} />
      <section className="h-screen overflow-hidden relative pb-20">
        <article className="grid 2xl:pt-52 2xl:pb-24 py-40 relative z-10 sm:px-0 px-4">
          <NewItemsLoading />
          <h1 className="xl:text-7xl md:text-6xl sm:text-5xl text-3xl text-center font-semibold text-black dark:text-white tracking-tight">
            <span className="text-[4.5rem]">Crafting Modern</span>{" "}
            <span className="relative translate-x-0 flex gap-2 justify-center">
              <WordAnimator
                words={["Intelligent", "Adaptive", "Autonomous", "Smart", "Interactive"]}
                duration={4}
                className="italic w-fit pr-3 dark:bg-gradient-to-r dark:from-blue-900/20 dark:to-purple-900/20 bg-gradient-to-r from-blue-100 to-purple-100 dark:border-neutral-800 border-neutral-200 rounded-lg px-3 py-1"
              />{" "}
              Experiences
            </span>
          </h1>
          <p className="mx-auto lg:w-[800px] sm:w-[85%] text-center sm:text-xl text-base mt-8 text-black dark:text-white leading-relaxed">
            Full-stack developer creating <strong>interactive</strong> web experiences that blend{" "}
            <strong>modern design</strong> with <strong>intelligent functionality</strong>. 
          </p>
          <div className="flex gap-2 justify-center items-center mt-4">
            <ShimmerButton
              borderRadius={"100px"}
              className={cn(
                "flex items-center gap-2 w-fit rounded-full text-white border sm:px-4 px-2 py-2",
              )}
              background={"#334cec"}
            >
              <span className="whitespace-pre-wrap text-center text-sm font-medium leading-none tracking-tight text-white dark:from-white dark:to-slate-900/10 lg:text-lg">
                View AI Projects
              </span>
            </ShimmerButton>

            <Button className="rounded-full px-4 h-12">
              Get in Touch
              <ChevronsRight />
            </Button>
          </div>
          {/* <p className="text-center py-2">65% off during pre-sale.</p> */}
        </article>
        <div className="flex h-screen overflow-hidden top-0 left-0 inset-0 z-0 absolute">
          {blocks}
        </div>
      </section>
    </div>
  );
};

export default index;
