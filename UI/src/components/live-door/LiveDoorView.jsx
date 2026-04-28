import DoorWall from "./DoorWall";
import DoorBehindWall from "./DoorBehindWall";
import DoorPanel from "./DoorPanel";
import DoorLock from "./DoorLock";

export default function LiveDoorView({ doorOpen }) {
  return (
    <div className="relative w-full flex-1 flex flex-col items-center justify-center gap-3 sm:gap-5 py-4 min-h-[280px] sm:min-h-[24rem]">
      <DoorWall />
      {/* Status panel above the door */}
      <DoorLock doorOpen={doorOpen} aboveDoor className="z-20 shrink-0" />
      {/* Recessed frame around the door — responsive size */}
      <div
        className="relative z-10 flex items-center justify-center w-[160px] h-[260px] sm:w-[200px] sm:h-[320px] shrink-0 rounded-sm bg-transparent"
        style={{
          boxShadow:
            "inset 0 4px 24px rgba(0,0,0,0.07), inset 0 0 0 1px rgba(0,0,0,0.05)",
        }}>
        <DoorBehindWall isVisible={doorOpen} />
        <DoorPanel isOpen={doorOpen} />
      </div>
    </div>
  );
}

export { DoorWall, DoorBehindWall, DoorPanel, DoorLock };
