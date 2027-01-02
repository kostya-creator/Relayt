import { useCallback, useEffect, useState } from "react";

const MENU_WIDTH = 104; // w-26
const MENU_HEIGHT = 96; // 2 * h-12
const PAD = 8;

const getViewportSize = () => {
  if (typeof window === "undefined") {
    return { width: 0, height: 0 };
  }
  const vv = window.visualViewport;
  return {
    width: vv ? vv.width : document.documentElement.clientWidth || window.innerWidth,
    height: vv ? vv.height : document.documentElement.clientHeight || window.innerHeight,
  };
};

export const useMessageActionMenu = () => {
  const [openMsgId, setOpenMsgId] = useState(null);
  const [menuPos, setMenuPos] = useState({ x: 0, y: 0 });
  const [viewport, setViewport] = useState(getViewportSize);

  useEffect(() => {
    if (!openMsgId) return;

    const syncViewport = () => setViewport(getViewportSize());
    syncViewport();

    window.addEventListener("resize", syncViewport);
    window.visualViewport?.addEventListener("resize", syncViewport);

    return () => {
      window.removeEventListener("resize", syncViewport);
      window.visualViewport?.removeEventListener("resize", syncViewport);
    };
  }, [openMsgId]);

  const openMessageMenu = useCallback((e, msgId) => {
    e.preventDefault();
    setViewport(getViewportSize());
    setOpenMsgId(msgId);
    setMenuPos({ x: e.clientX, y: e.clientY });
  }, []);

  const closeMessageMenu = useCallback(() => setOpenMsgId(null), []);

  const clampedLeft = Math.min(
    Math.max(menuPos.x, PAD),
    Math.max(PAD, viewport.width - MENU_WIDTH - PAD)
  );

  const clampedTop = Math.min(
    Math.max(menuPos.y, PAD),
    Math.max(PAD, viewport.height - MENU_HEIGHT - PAD)
  );

  const isNearRightEdge = clampedLeft + MENU_WIDTH >= viewport.width - PAD * 2;

  return { openMsgId, setOpenMsgId, menuPos, openMessageMenu, closeMessageMenu, clampedLeft, clampedTop, isNearRightEdge };
};