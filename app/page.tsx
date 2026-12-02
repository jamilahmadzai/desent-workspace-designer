"use client";

import Image from "next/image";
import { useState } from "react";

const sceneWidthCm = 200;

const desks = [
  {
    name: "IKEA Trotten",
    adjustment: "Manual",
    width: 120,
    depth: 70,
    photo: "/desks/ikea-trotten.webp",
    alt: "Light tabletop on a black adjustable frame",
  },
  {
    name: "Monis Dual-Motor",
    adjustment: "Electric",
    width: 160,
    depth: 70,
    photo: "/desks/monis-dual-motor.webp",
    alt: "Wide walnut-colored tabletop on a black electric frame",
  },
];

export default function Home() {
  const [selectedDesk, setSelectedDesk] = useState(desks[0]);

  return (
    <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
      <header className="brand-bar">
        <span className="wordmark">monis<span>.</span>rent</span>
      </header>

      <main className="pb-10">
        <h1 className="page-title">Workspace designer</h1>
        <div className="designer">
          <figure className="studio" aria-label="Workspace preview">
            <figcaption className="preview-label">Workspace preview</figcaption>
            <div className="studio-floor" aria-hidden="true" />
            <div
              className="desk-in-room"
              style={{ width: `${(selectedDesk.width / sceneWidthCm) * 100}%` }}
            >
              <Image
                src={selectedDesk.photo}
                alt={`${selectedDesk.name}. ${selectedDesk.alt}.`}
                width={720}
                height={464}
                sizes="(max-width: 700px) 80vw, 52vw"
                loading="eager"
                unoptimized
              />
              <div className="measurement" aria-hidden="true">
                <span>{selectedDesk.width} cm</span>
              </div>
            </div>
          </figure>

          <fieldset className="desk-picker">
            <legend>Choose your desk</legend>
            <div className="grid gap-3">
              {desks.map((desk) => (
                <label key={desk.name} className="desk-option">
                  <input
                    type="radio"
                    name="desk"
                    value={desk.name}
                    checked={selectedDesk === desk}
                    onChange={() => setSelectedDesk(desk)}
                  />
                  <span className="desk-thumb">
                    <Image src={desk.photo} width={90} height={58} alt="" unoptimized />
                  </span>
                  <span>
                    <span className="option-name">{desk.name}</span>
                    <span className="option-detail">
                      {desk.width} × {desk.depth} cm · {desk.adjustment}
                    </span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </main>
    </div>
  );
}
