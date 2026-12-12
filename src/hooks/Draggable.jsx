import { useState, useRef } from "react";

function useDraggable() {
  const [position, setPosition] = useState(null);
  const dragRef = useRef({
    offsetX: 0,
    offsetY: 0,
    width: 0,
    height: 0,
    element: null,
    active: false,
  });

  const handleMouseDown = (e) => {
    if (e.target.closest("button") || e.button !== 0) return;

    const windowElement =
      e.currentTarget.closest(
        ".about-window, .projects-window, .skills-window, .contact-window, .message-window"
      ) || e.currentTarget;

    if (!windowElement) return;

    const rect = windowElement.getBoundingClientRect();

    dragRef.current = {
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
      width: rect.width,
      height: rect.height,
      element: windowElement,
      active: true,
    };

    document.body.style.userSelect = "none";
    document.body.style.cursor = "grabbing";

    const handleMouseMove = (moveEvent) => {
      if (!dragRef.current.active || !dragRef.current.element) return;

      const nextX = Math.min(
        Math.max(moveEvent.clientX - dragRef.current.offsetX, 12),
        Math.max(12, window.innerWidth - dragRef.current.width - 12)
      );
      const nextY = Math.min(
        Math.max(moveEvent.clientY - dragRef.current.offsetY, 12),
        Math.max(12, window.innerHeight - dragRef.current.height - 12)
      );

      dragRef.current.element.style.left = `${nextX}px`;
      dragRef.current.element.style.top = `${nextY}px`;
      dragRef.current.element.style.transform = "translate(0, 0)";
    };

    const handleMouseUp = () => {
      if (!dragRef.current.element) return;

      const finalX = parseFloat(dragRef.current.element.style.left || "0");
      const finalY = parseFloat(dragRef.current.element.style.top || "0");

      setPosition({ x: finalX, y: finalY });
      dragRef.current.active = false;

      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  return {
    position,
    handleMouseDown,
  };
}

export default useDraggable;