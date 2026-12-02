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

const chairs = [
  {
    name: "Fantech mesh chair",
    detail: "Mesh back · Headrest",
    photo: "/chairs/fantech-mesh.webp",
    alt: "Black mesh swivel chair with a headrest and armrests",
    imageWidth: 382,
  },
  {
    name: "Armless chair",
    detail: "Olive fabric · Sample",
    photo: "/chairs/armless-chair.webp",
    alt: "Olive upholstered chair with four black legs and no armrests",
    imageWidth: 448,
  },
];

type FurnitureOptionProps = {
  group: "desk" | "chair";
  item: { name: string; photo: string };
  detail: string;
  checked: boolean;
  onSelect: () => void;
};

function FurnitureOption({ group, item, detail, checked, onSelect }: FurnitureOptionProps) {
  return (
    <label className="furniture-option">
      <input type="radio" name={group} value={item.name} checked={checked} onChange={onSelect} />
      <span className="furniture-thumb">
        <Image src={item.photo} alt="" fill sizes="72px" unoptimized />
      </span>
      <span>
        <span className="option-name">{item.name}</span>
        <span className="option-detail">{detail}</span>
      </span>
    </label>
  );
}

export default function Home() {
  const [selectedDesk, setSelectedDesk] = useState(desks[0]);
  const [selectedChair, setSelectedChair] = useState(chairs[0]);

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
            <Image
              className="chair-in-room"
              src={selectedChair.photo}
              alt={`${selectedChair.name}. ${selectedChair.alt}.`}
              width={selectedChair.imageWidth}
              height={660}
              loading="eager"
              unoptimized
            />
          </figure>

          <div className="grid gap-6">
            <fieldset className="furniture-picker">
              <legend>Choose your desk</legend>
              <div className="furniture-options">
                {desks.map((desk) => (
                  <FurnitureOption
                    key={desk.name}
                    group="desk"
                    item={desk}
                    detail={`${desk.width} × ${desk.depth} cm · ${desk.adjustment}`}
                    checked={selectedDesk === desk}
                    onSelect={() => setSelectedDesk(desk)}
                  />
                ))}
              </div>
            </fieldset>
            <fieldset className="furniture-picker">
              <legend>Choose your chair</legend>
              <div className="furniture-options">
                {chairs.map((chair) => (
                  <FurnitureOption
                    key={chair.name}
                    group="chair"
                    item={chair}
                    detail={chair.detail}
                    checked={selectedChair === chair}
                    onSelect={() => setSelectedChair(chair)}
                  />
                ))}
              </div>
            </fieldset>
          </div>
        </div>
      </main>
    </div>
  );
}
