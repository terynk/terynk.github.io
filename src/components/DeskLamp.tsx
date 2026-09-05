"use client";

type DeskLampProps = {
  rotation: number;
  mobile?: boolean;
};

export default function DeskLamp({
  rotation,
  mobile = false,
}: DeskLampProps) {
  return (
    <div
      className={
        mobile
          ? "pointer-events-none relative h-[300px] w-[260px]"
          : "pointer-events-none absolute right-[3vw] top-[calc(43%-84px)] z-30 hidden h-[300px] w-[260px] lg:block"
      }
      aria-hidden="true"
    >
      {/* Entire lamp */}
      <div className="relative h-full w-full">

        {/* Base */}
        <div
          className="
            absolute
            bottom-[15px]
            right-[45px]
            h-[18px]
            w-[145px]
            rounded-full
            bg-[#B71818]
          "
        />

        {/* Base shadow */}
        <div
          className="
            absolute
            bottom-[5px]
            right-[35px]
            h-[10px]
            w-[165px]
            rounded-full
            bg-black/10
            blur-md
          "
        />

        {/* Rear arm */}
        <div
          className="
            absolute
            bottom-[30px]
            right-[105px]
            h-[130px]
            w-[14px]
            origin-bottom
            rotate-[15deg]
            rounded-full
            bg-[#B71818]
          "
        />

        {/* Upper arm */}
        <div
          className="
            absolute
            right-[78px]
            top-[144px]
            h-[14px]
            w-[115px]
            origin-right
            rotate-[38deg]
            rounded-full
            bg-[#B71818]
          "
        />

        {/* Lower joint */}
        <div
          className="
            absolute
            bottom-[135px]
            right-[64px]
            h-[28px]
            w-[28px]
            rounded-full
            bg-[#B71818]
          "
        />

        {/* Lamp head */}
        <div
          className="
            absolute
            left-[2px]
            top-[-1px]
            h-[110px]
            w-[170px]
            origin-[53%_73%]
            will-change-transform
          "
          style={{
            transform: `rotate(${rotation}deg) scaleX(-1)`,
          }}
        >
          {/* Shade */}
          <svg
            viewBox="0 0 180 120"
            className="h-full w-full overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Shade */}
            <path
              d="
                M25 20
                C30 10 45 5 60 5
                H155
                C166 5 174 13 170 23
                L140 100
                C137 108 130 113 120 113
                H65
                C54 113 47 107 44 98
                Z
              "
              fill="#B71818"
            />

            {/* Shade highlight */}
            <path
              d="M48 20 H150"
              stroke="#D52A2A"
              strokeWidth="5"
              strokeLinecap="round"
              opacity="0.65"
            />

            {/* Inner shade */}
            <path
              d="
                M45 85
                H145
                L137 108
                H55
                Z
              "
              fill="#6F0D0D"
              opacity="0.8"
            />

            {/* Bulb */}
            <circle
              cx="95"
              cy="88"
              r="10"
              fill="#FFF4D6"
            />

            {/* Bulb glow */}
            <circle
              cx="95"
              cy="88"
              r="17"
              fill="#FFF4D6"
              opacity="0.22"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}