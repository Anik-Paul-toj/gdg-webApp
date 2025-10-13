import MOTImage from "../assets/mot.svg";
import { useEffect, useRef, useState, lazy, Suspense } from "react";
import { coreTeamMembers, juniorTeamMembers } from "../data/team";

const TeamMember = lazy(() => import("../components/TeamMember"));

const Team = () => {

  const [matches, setMatches] = useState(window.matchMedia("(min-width: 768px)").matches);
  const parentDiv = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MediaQueryListEvent) => setMatches(e.matches);
    window.matchMedia("(min-width: 768px)").addEventListener('change', handler);
  
    return () => {
      window.matchMedia("(min-width: 768px)").removeEventListener('change', handler);
    };
  }, [matches]);

  useEffect(() => {
    const updateHeight = () => {
      if (parentDiv.current && matches) {
        // Ensure the height is set initially if not already set
        if (!parentDiv.current.style.height) {
          parentDiv.current.style.height = `${parentDiv.current.offsetHeight}px`;
        }
        const currentHeight = parseFloat(parentDiv.current.style.height);
        parentDiv.current.style.height = `calc(${currentHeight}px - 100vh)`;
      } else {
        parentDiv.current?.style.removeProperty('height');
      }
    };
  
    // Run the updateHeight function initially
    updateHeight();
  
    // Add event listener for window resize
    window.addEventListener('resize', updateHeight);
  
    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener('resize', updateHeight);
    };
  }, [parentDiv, matches]);

  return (
    <div
      ref={parentDiv}
      className="relative font-GSD_Regular w-full flex flex-col bg-[#D8E2F9]"
    >
      <div className="md:sticky md:top-0 md:left-0 md:flex md:flex-col md:justify-between md:min-h-screen">
        <p className="pl-6 pt-12 text-center md:text-start text-4xl md:text-5xl font-bold">
          MEET OUR TEAM:
        </p>
        {matches && (
          <img loading="lazy" className="w-[70%]" src={MOTImage} alt="image" />
        )}
      </div>
      <div className="md:translate-y-[-100vh] md:w-[50%] md:place-self-end">
        {/* Core Team Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-center mb-6 px-6">Core Team</h2>
          {coreTeamMembers.map((member, index) => (
            <Suspense
              key={index}
              fallback={<div className="m-6 p-6 text-center">Loading...</div>}
            >
              <TeamMember {...member} />
            </Suspense>
          ))}
        </div>

        {/* Junior Team Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-center mb-6 px-6">Junior Members</h2>
          {juniorTeamMembers.map((member, index) => (
            <Suspense
              key={index}
              fallback={<div className="m-6 p-6 text-center">Loading...</div>}
            >
              <TeamMember {...member} />
            </Suspense>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Team;
