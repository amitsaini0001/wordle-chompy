import { useCallback, useEffect, useRef } from "react";

import Fireworks from "react-canvas-confetti/dist/presets/fireworks";

export const Confetti = () => {
  return <Fireworks autorun={{ speed: 1, duration: 1000}} />;
};
