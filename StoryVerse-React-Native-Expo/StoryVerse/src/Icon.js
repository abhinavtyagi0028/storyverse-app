import React from "react";
import Svg, { Circle, Path, Rect, Text as SvgText } from "react-native-svg";
export default function Icon({
  name,
  size = 22,
  fill = false,
  color = "#fff",
}) {
  const paths = {
    home: (
      <>
        <Path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z" />
      </>
    ),
    search: (
      <>
        <Circle cx="11" cy="11" r="7" />
        <Path d="m20 20-4-4" />
      </>
    ),
    library: (
      <>
        <Path d="M4 5v16M9 5v16M14 5l6-1v16l-6 1Z" />
      </>
    ),
    gift: (
      <>
        <Rect x="3" y="8" width="18" height="13" rx="2" />
        <Path d="M12 8v13M3 12h18M12 8H8.5a2.5 2.5 0 1 1 2.1-3.85L12 8Zm0 0h3.5a2.5 2.5 0 1 0-2.1-3.85L12 8Z" />
      </>
    ),
    user: (
      <>
        <Circle cx="12" cy="8" r="4" />
        <Path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    bell: (
      <>
        <Path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" />
      </>
    ),
    play: <Path d="m9 6 9 6-9 6Z" />,
    pause: (
      <>
        <Path d="M9 7v10M15 7v10" />
      </>
    ),
    chevron: <Path d="m9 18 6-6-6-6" />,
    heart: (
      <Path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    download: (
      <>
        <Path d="M12 3v12m0 0 5-5m-5 5-5-5M5 21h14" />
      </>
    ),
    clock: (
      <>
        <Circle cx="12" cy="12" r="9" />
        <Path d="M12 7v5l3 2" />
      </>
    ),
    headphones: (
      <>
        <Path d="M4 14v-2a8 8 0 0 1 16 0v2M4 14h3v6H5a1 1 0 0 1-1-1Zm16 0h-3v6h2a1 1 0 0 0 1-1Z" />
      </>
    ),
    lock: (
      <>
        <Rect x="5" y="10" width="14" height="11" rx="2" />
        <Path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    star: (
      <Path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z" />
    ),
    history: (
      <>
        <Path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
        <Path d="M3 3v5h5M12 7v5l4 2" />
      </>
    ),
    settings: (
      <>
        <Circle cx="12" cy="12" r="3" />
        <Path
          d="M19 13.5v-3l-2-.7-.6-1.4.9-1.9-2.1-2.1-1.9.9-1.4-.6L11.2 3h-3l-.7 2-1.4.6-1.9-.9-2.1 2.1.9 1.9-.6 1.4-2 .7v3l2 .7.6 1.4-.9 1.9 2.1 2.1 1.9-.9 1.4.6.7 2h3l.7-2 1.4-.6 1.9.9 2.1-2.1-.9-1.9.6-1.4Z"
          transform="translate(1.4 -.4) scale(.88)"
        />
      </>
    ),
    help: (
      <>
        <Circle cx="12" cy="12" r="9" />
        <Path d="M9.6 9a2.5 2.5 0 1 1 3.2 2.4c-.8.3-.8 1.1-.8 1.6M12 17h.01" />
      </>
    ),
    users: (
      <>
        <Circle cx="9" cy="8" r="3" />
        <Path d="M3 19a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M17 14a5 5 0 0 1 4 5" />
      </>
    ),
    moon: <Path d="M20 15.2A8.5 8.5 0 0 1 8.8 4 8.5 8.5 0 1 0 20 15.2Z" />,
    back: <Path d="m15 18-6-6 6-6" />,
    more: (
      <>
        <Circle cx="5" cy="12" r="1" fill="currentColor" />
        <Circle cx="12" cy="12" r="1" fill="currentColor" />
        <Circle cx="19" cy="12" r="1" fill="currentColor" />
      </>
    ),
    rewind: (
      <>
        <Path d="M9 7 4 12l5 5M5 12h7a6 6 0 1 1-5 9" />
        <SvgText
          x="10.5"
          y="15.5"
          fontSize="7"
          stroke="none"
          fill="currentColor"
        >
          15
        </SvgText>
      </>
    ),
    forward: (
      <>
        <Path d="m15 7 5 5-5 5m4-5h-7a6 6 0 1 0 5 9" />
        <SvgText
          x="6.5"
          y="15.5"
          fontSize="7"
          stroke="none"
          fill="currentColor"
        >
          15
        </SvgText>
      </>
    ),
    list: (
      <>
        <Path d="M9 6h12M9 12h12M9 18h12" />
        <Circle cx="4" cy="6" r="1" fill="currentColor" />
        <Circle cx="4" cy="12" r="1" fill="currentColor" />
        <Circle cx="4" cy="18" r="1" fill="currentColor" />
      </>
    ),
    wallet: (
      <>
        <Path d="M3 6h16a2 2 0 0 1 2 2v11H5a2 2 0 0 1-2-2Z" />
        <Path d="M3 7V5a2 2 0 0 1 2-2h12v4M16 11h5v4h-5a2 2 0 0 1 0-4Z" />
      </>
    ),
    fire: (
      <Path d="M13 2c1 4-2 5-2 8 0 1.5 1 2.5 2 2.5 2 0 3-2.5 2-5 4 3 5 6 4 9a7 7 0 0 1-14 0c0-4 3-7 6-10 0 3 2 3 2 5" />
    ),
  };
  return (
    <Svg
      color={color}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </Svg>
  );
}
