"use client";

import styled from "styled-components";
import { useTheme } from "../../../theme-provider";
import React from "react";

const ThemeToggleTile = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <StyledWrapper className="w-full h-full">
      <div className="w-full h-full">
        <input
          id="switch"
          type="checkbox"
          checked={theme === "dark"}
          onChange={toggleTheme}
        />
        <div className="app w-full h-full">
          <div className="body w-full h-full bg-white rounded-4xl border border-black/5 dark:border-white/5 dark:ring-2 dark:ring-gray-700 shadow-[0_8px_30px_rgba(0,0,0,0.04)] overflow-hidden flex items-center justify-center">
            <div className="content">
              <div className="circle">
                <div className="crescent" />
              </div>
              <label
                htmlFor="switch"
                className="ring-2 ring-transparent dark:ring-gray-700"
                onPointerDown={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
              >
                <div className="toggle" />
                <div className="names">
                  <p className="light">Light</p>
                  <p className="dark">Dark</p>
                </div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    width: 72%;
    padding-top: 0.75rem;
  }
  .circle {
    position: relative;
    border-radius: 100%;
    width: 7.5rem;
    height: 7.5rem;
    background: linear-gradient(40deg, #ff0080, #ff8c00 70%);
    box-shadow: 0 12px 28px rgba(255, 100, 50, 0.25);
    transition: background 0.4s ease, box-shadow 0.4s ease;
  }
  .crescent {
    position: absolute;
    border-radius: 100%;
    right: 0;
    width: 5.6rem;
    height: 5.6rem;
    background: white;
    transform: scale(0);
    transform-origin: top right;
    transition: transform 0.6s cubic-bezier(0.645, 0.045, 0.355, 1), background 0.3s ease;
  }
  label,
  .toggle {
    height: 2.75rem;
    border-radius: 100px;
  }
  label {
    width: 100%;
    background-color: rgba(0, 0, 0, 0.08);
    border-radius: 100px;
    position: relative;
    margin-top: 1.75rem;
    cursor: pointer;
    display: block;
  }
  .toggle {
    position: absolute;
    top: 0;
    left: 0;
    width: 50%;
    background-color: #fff;
    box-shadow: 0 2px 15px rgba(0, 0, 0, 0.15);
    transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94), background-color 0.3s ease;
  }
  .names {
    font-size: 0.875rem;
    font-weight: 700;
    color: #18181b;
    inset: 0;
    padding: 0 17.5%;
    position: absolute;
    display: flex;
    align-items: center;
    justify-content: space-between;
    user-select: none;
  }
  .dark {
    opacity: 0.5;
  }
  [type="checkbox"] {
    display: none;
  }
  [type="checkbox"]:checked + .app .toggle {
    transform: translateX(100%);
    background-color: #27272a;
  }
  [type="checkbox"]:checked + .app label {
    background-color: rgba(255, 255, 255, 0.08);
  }
  [type="checkbox"]:checked + .app .dark {
    opacity: 1;
    color: white;
  }
  [type="checkbox"]:checked + .app .light {
    opacity: 0.55;
    color: white;
  }
  [type="checkbox"]:checked + .app .body {
    background-color: #0d1117;
    color: white;
  }
  [type="checkbox"]:checked + .app .crescent {
    transform: scale(1);
    background: #0d1117;
  }
  [type="checkbox"]:checked + .app .circle {
    background: linear-gradient(40deg, #8983f7, #a3dafb 70%);
    box-shadow: 0 12px 28px rgba(137, 131, 247, 0.28);
  }
`;

export default ThemeToggleTile;
