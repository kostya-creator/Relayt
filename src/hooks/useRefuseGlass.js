import { useState, useEffect } from "react";

export const useRefuseGlass = () => {
  const [refuseGlass, setRefuseGlass] = useState(() => {
    const saved = localStorage.getItem("refuseGlass");
    if (saved !== null) return saved === "true";

    const ua = navigator.userAgent;
    const isGecko = /Gecko\//.test(ua) && !/Chrome|Chromium|Edg/.test(ua);
    return isGecko;
  });

  useEffect(() => {
    localStorage.setItem("refuseGlass", String(refuseGlass));
  }, [refuseGlass]);

  return [refuseGlass, setRefuseGlass];
};