import { useEffect, useState } from 'react'

export const useAccentColor = () => {
    const [accentColor, setAccentColor] = useState(() => localStorage.getItem("accentColor") || "#ff4e00");

    useEffect(() => {
    localStorage.setItem("accentColor", accentColor);
    document.documentElement.style.setProperty("--color-accent", accentColor);
    }, [accentColor])

    document.documentElement.style.setProperty("--color-accent", accentColor);
    document.documentElement.style.setProperty(
    "--color-accent-hover",
    `color-mix(in srgb, ${accentColor}, white 15%)`
); 
    return [accentColor, setAccentColor];
}
