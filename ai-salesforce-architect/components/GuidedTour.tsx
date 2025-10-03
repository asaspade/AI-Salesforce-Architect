

import React, { useState, useEffect, useRef, CSSProperties } from 'react';
import { CloseIcon } from './icons';

interface TourStep {
  title: string;
  content: string;
  selector?: string;
  position?: 'center' | 'bottom' | 'top' | 'left' | 'right';
}

const tourSteps: TourStep[] = [
  {
    title: 'Welcome to Your AI Transformation Partner!',
    content: "Let's take a quick tour to see how you can generate complete CRM success plans in minutes.",
    position: 'center',
  },
  {
    selector: '[data-tour-id="industry-selector"]',
    title: '1. Select Your Industry',
    content: 'Start by choosing an industry. This tells the AI to tailor every part of the plan—from compliance rules to business KPIs—specifically for that sector.',
    position: 'bottom',
  },
  {
    selector: '[data-tour-id="prompt-input"]',
    title: '2. Describe Your Goal',
    content: "Tell the AI what business outcome you want to achieve. The more specific you are, the better the result. Try one of the examples!",
    position: 'top',
  },
   {
    title: "You're Ready to Build!",
    content: "That's it! You have everything you need to start generating strategic roadmaps.",
    position: 'center',
  },
];

interface GuidedTourProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuidedTour: React.FC<GuidedTourProps> = ({ isOpen, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
  const [popoverStyle, setPopoverStyle] = useState<CSSProperties>({ opacity: 0 });
  const popoverRef = useRef<HTMLDivElement>(null);

  const step = tourSteps[currentStep];

  // Effect to find the target element and get its dimensions
  useEffect(() => {
    if (!isOpen) return;

    const updateTargetRect = () => {
      if (step.selector) {
        const element = document.querySelector(step.selector);
        setTargetRect(element ? element.getBoundingClientRect() : null);
      } else {
        setTargetRect(null);
      }
    };

    const timer = setTimeout(updateTargetRect, 50); // Allow UI to settle
    window.addEventListener('resize', updateTargetRect);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateTargetRect);
    };
  }, [currentStep, isOpen, step.selector]);

  const rectKey = targetRect ? `${targetRect.top},${targetRect.left},${targetRect.width},${targetRect.height}` : 'center';
  
  // Effect to calculate and set the popover's position intelligently
  useEffect(() => {
    if (!isOpen) return;
    
    if (step.position === 'center' || !targetRect) {
        setPopoverStyle({
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            opacity: 1,
        });
        return;
    }

    if (!popoverRef.current) return;
    
    const popoverRect = popoverRef.current.getBoundingClientRect();
    const gap = 16;
    const viewportMargin = 8;
    
    let position = step.position || 'bottom';

    const spaceOnTop = targetRect.top - popoverRect.height - gap > viewportMargin;
    const spaceOnBottom = window.innerHeight - targetRect.bottom - popoverRect.height - gap > viewportMargin;

    // Automatically flip position if there's no space
    if (position === 'top' && !spaceOnTop && spaceOnBottom) {
        position = 'bottom';
    } else if (position === 'bottom' && !spaceOnBottom && spaceOnTop) {
        position = 'top';
    }

    let top, left;

    switch (position) {
      case 'top':
        top = targetRect.top - popoverRect.height - gap;
        left = targetRect.left + targetRect.width / 2 - popoverRect.width / 2;
        break;
      default: // 'bottom' and other cases
        top = targetRect.bottom + gap;
        left = targetRect.left + targetRect.width / 2 - popoverRect.width / 2;
        break;
    }

    // Correct horizontal overflow
    if (left < viewportMargin) {
        left = viewportMargin;
    } else if (left + popoverRect.width > window.innerWidth - viewportMargin) {
        left = window.innerWidth - popoverRect.width - viewportMargin;
    }

    setPopoverStyle({
      top: `${top}px`,
      left: `${left}px`,
      opacity: 1,
    });
  
  }, [isOpen, step, rectKey]); // Using rectKey to prevent re-renders from new object references

  const handleNext = () => {
    if (currentStep < tourSteps.length - 1) {
      setPopoverStyle({ ...popoverStyle, opacity: 0 });
      setCurrentStep(currentStep + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setPopoverStyle({ ...popoverStyle, opacity: 0 });
      setCurrentStep(currentStep - 1);
    }
  };
  
  if (!isOpen) return null;

  const overlayPath = targetRect
    ? `M0 0 H ${window.innerWidth} V ${window.innerHeight} H 0 Z M ${targetRect.left - 4} ${targetRect.top - 4} H ${targetRect.right + 4} V ${targetRect.bottom + 4} H ${targetRect.left - 4} Z`
    : `M0 0 H ${window.innerWidth} V ${window.innerHeight} H 0 Z`;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop with a cutout for the highlighted element */}
      <div 
        className="absolute inset-0 bg-black/60"
        style={{
             clipPath: `path(evenodd, "${overlayPath}")`,
             transition: 'clip-path 0.3s ease-in-out',
        }}
        onClick={onClose}
      />
      
      {/* Popover */}
      <div
        ref={popoverRef}
        className="absolute bg-white rounded-lg shadow-2xl w-80 p-5"
        style={{...popoverStyle, transition: 'opacity 0.2s, top 0.3s, left 0.3s'}}
      >
        <button onClick={onClose} className="absolute top-2 right-2 p-1 rounded-full text-slate-400 hover:bg-slate-100">
          <CloseIcon className="h-5 w-5" />
        </button>

        <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">{step.content}</p>

        <div className="mt-5 flex justify-between items-center">
          <span className="text-xs text-slate-400 font-semibold">{currentStep + 1} / {tourSteps.length}</span>
          <div>
            {currentStep > 0 && (
              <button
                onClick={handlePrev}
                className="text-sm font-semibold text-slate-600 hover:text-slate-900 px-3 py-1"
              >
                Back
              </button>
            )}
            <button
              onClick={handleNext}
              className="bg-salesforce-blue text-white font-bold py-1.5 px-4 rounded-md text-sm hover:bg-blue-700 transition-colors"
            >
              {currentStep === tourSteps.length - 1 ? 'Finish' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};