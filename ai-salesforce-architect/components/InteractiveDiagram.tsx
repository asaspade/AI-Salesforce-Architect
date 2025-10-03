import React, { useState, useRef, WheelEvent, MouseEvent, useEffect } from 'react';

interface InteractiveDiagramProps {
  svgString: string;
}

export const InteractiveDiagram: React.FC<InteractiveDiagramProps> = ({ svgString }) => {
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [startPoint, setStartPoint] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const diagramWrapperRef = useRef<HTMLDivElement>(null);

  // Effect to handle hover interactivity for highlighting related elements
  useEffect(() => {
    const diagramWrapper = diagramWrapperRef.current;
    if (!diagramWrapper) return;

    const allElements = diagramWrapper.querySelectorAll<HTMLElement>('.diagram-element');
    const objectElements = diagramWrapper.querySelectorAll<HTMLElement>('.diagram-object');

    const handleMouseOver = (event: Event) => {
      const target = event.currentTarget as HTMLElement;
      const objectName = target.id?.substring('object-'.length);
      
      if (!objectName) return;

      const relatedElements = new Set<Element>();
      relatedElements.add(target);

      const connectedLines = diagramWrapper.querySelectorAll<HTMLElement>(
        `.relationship-line[data-from="${objectName}"], .relationship-line[data-to="${objectName}"]`
      );

      connectedLines.forEach(line => {
        relatedElements.add(line);
        const fromObjectName = line.dataset.from;
        const toObjectName = line.dataset.to;
        
        if (fromObjectName) {
          const connectedObject = diagramWrapper.querySelector<HTMLElement>(`#object-${fromObjectName}`);
          if (connectedObject) relatedElements.add(connectedObject);
        }
        if (toObjectName) {
          const connectedObject = diagramWrapper.querySelector<HTMLElement>(`#object-${toObjectName}`);
          if (connectedObject) relatedElements.add(connectedObject);
        }
      });
      
      allElements.forEach(el => {
        el.style.opacity = relatedElements.has(el) ? '1' : '0.2';
      });
    };

    const handleMouseOut = () => {
      allElements.forEach(el => {
        el.style.opacity = '1';
      });
    };

    objectElements.forEach(obj => {
      obj.addEventListener('mouseover', handleMouseOver);
      obj.addEventListener('mouseout', handleMouseOut);
    });

    return () => {
      objectElements.forEach(obj => {
        obj.removeEventListener('mouseover', handleMouseOver);
        obj.removeEventListener('mouseout', handleMouseOut);
      });
    };
  }, [svgString]);

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const zoomFactor = 1.1;
    const newScale = e.deltaY < 0 ? scale * zoomFactor : scale / zoomFactor;
    const clampedScale = Math.min(Math.max(0.2, newScale), 5);

    if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const newPanX = mouseX - (mouseX - pan.x) * (clampedScale / scale);
        const newPanY = mouseY - (mouseY - pan.y) * (clampedScale / scale);
        
        setScale(clampedScale);
        setPan({ x: newPanX, y: newPanY });
    }
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsPanning(true);
    setStartPoint({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isPanning) return;
    e.preventDefault();
    const newPanX = e.clientX - startPoint.x;
    const newPanY = e.clientY - startPoint.y;
    setPan({ x: newPanX, y: newPanY });
  };

  const handleMouseUpOrLeave = (e: MouseEvent<HTMLDivElement>) => {
      if (isPanning) {
        e.preventDefault();
        setIsPanning(false);
      }
  };

  return (
    <div
      ref={containerRef}
      className={`w-full h-full overflow-hidden bg-slate-50 rounded-lg border border-slate-200 cursor-grab ${isPanning ? 'cursor-grabbing' : ''}`}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUpOrLeave}
      onMouseLeave={handleMouseUpOrLeave}
    >
      <div
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
          transformOrigin: '0 0',
          width: '100%',
          height: '100%',
        }}
      >
        <div 
            ref={diagramWrapperRef}
            className="diagram-container w-full h-full"
            dangerouslySetInnerHTML={{ __html: svgString }} 
        />
      </div>
    </div>
  );
};