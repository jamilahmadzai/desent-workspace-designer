"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { accessories, chairs, desks, scene, type Product } from "./catalog";

type FurnitureOptionProps = {
  group: string;
  type?: "radio" | "checkbox";
  item: Product;
  detail: string;
  checked: boolean;
  onSelect: () => void;
};

function FurnitureOption({ group, type = "radio", item, detail, checked, onSelect }: FurnitureOptionProps) {
  return (
    <label className="furniture-option">
      <input
        type={type}
        name={group}
        value={item.id}
        checked={checked}
        onChange={onSelect}
      />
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
  const [selectedAccessoryIds, setSelectedAccessoryIds] = useState<string[]>([]);
  const summaryRef = useRef<HTMLDialogElement>(null);
  const selectedAccessories = accessories.filter((item) => selectedAccessoryIds.includes(item.id));
  // Draw nearer accessories last so they cover items farther back on the desk.
  const visibleAccessories = [...selectedAccessories]
    .sort((a, b) => a.placement.depth - b.placement.depth);

  const { tabletop } = selectedDesk;
  function tabletopY(depth: number) {
    return tabletop.back + depth * (tabletop.front - tabletop.back);
  }

  const seatedHeight = selectedDesk.seatedHeightCm ?? scene.seatedHeightCm;
  const deskPhotoHeight = seatedHeight / (1 - tabletopY(scene.workPosition.depth));
  const deskStyle = {
    width: `${(selectedDesk.widthCm / scene.widthCm) * 100}%`,
    aspectRatio: `${selectedDesk.widthCm} / ${deskPhotoHeight}`,
    "--chair-width": `${(selectedChair.widthCm / selectedDesk.widthCm) * 100}%`,
    "--work-position": `${scene.workPosition.across * 100}%`,
  };

  function toggleAccessory(id: string) {
    setSelectedAccessoryIds((current) =>
      current.includes(id) ? current.filter((selected) => selected !== id) : [...current, id]
    );
  }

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
            <div className="desk-in-room" style={deskStyle}>
              <Image
                className="desk-photo"
                src={selectedDesk.seatedPhoto ?? selectedDesk.photo}
                alt={`${selectedDesk.name}. ${selectedDesk.alt}.`}
                sizes="(max-width: 700px) 80vw, 52vw"
                loading="eager"
                unoptimized
              />
              {visibleAccessories.map((item) => (
                <Image
                  key={item.id}
                  className="accessory-in-room"
                  src={item.photo}
                  alt={item.name}
                  style={{
                    width: `${(item.widthCm / selectedDesk.widthCm) * 100}%`,
                    left: `${item.placement.across * 100}%`,
                    top: `${tabletopY(item.placement.depth) * 100}%`,
                    transform: `translate(-${(item.placement.anchorX ?? 0.5) * 100}%, -100%)`,
                  }}
                  unoptimized
                />
              ))}
              <Image
                className="chair-in-room"
                src={selectedChair.rearPhoto}
                alt={`${selectedChair.name}. ${selectedChair.alt}.`}
                loading="eager"
                unoptimized
              />
              <div className="measurement" aria-hidden="true">
                <span>{selectedDesk.widthCm} cm</span>
              </div>
            </div>
          </figure>

          <div className="grid gap-6">
            <fieldset className="furniture-picker">
              <legend>Choose your desk</legend>
              <div className="furniture-options">
                {desks.map((desk) => (
                  <FurnitureOption
                    key={desk.id}
                    group="desk"
                    item={desk}
                    detail={`${desk.widthCm} × ${desk.depthCm} cm · ${desk.adjustment}`}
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
                    key={chair.id}
                    group="chair"
                    item={chair}
                    detail={chair.detail}
                    checked={selectedChair === chair}
                    onSelect={() => setSelectedChair(chair)}
                  />
                ))}
              </div>
            </fieldset>
            <fieldset className="furniture-picker">
              <legend>Add accessories</legend>
              <div className="furniture-options">
                {accessories.map((item) => (
                  <FurnitureOption
                    key={item.id}
                    group="accessory"
                    type="checkbox"
                    item={item}
                    detail={item.detail}
                    checked={selectedAccessoryIds.includes(item.id)}
                    onSelect={() => toggleAccessory(item.id)}
                  />
                ))}
              </div>
            </fieldset>
            <button type="button" className="setup-button" onClick={() => summaryRef.current?.showModal()}>
              Review setup
            </button>
          </div>
        </div>

        <dialog ref={summaryRef} aria-labelledby="summary-title" className="setup-summary">
          <h2 id="summary-title" className="text-2xl font-semibold tracking-tight">Setup summary</h2>
          <dl className="my-5 divide-y divide-[#d8dcd3]">
            <div>
              <dt>Desk</dt>
              <dd>
                {selectedDesk.name}
                <span className="option-detail">{selectedDesk.widthCm} × {selectedDesk.depthCm} cm</span>
              </dd>
            </div>
            <div>
              <dt>Chair</dt>
              <dd>
                {selectedChair.name}
                <span className="option-detail">{selectedChair.detail}</span>
              </dd>
            </div>
            <div>
              <dt>Accessories</dt>
              <dd>
                {selectedAccessories.length > 0 ? (
                  <ul className="grid gap-1">
                    {selectedAccessories.map((item) => <li key={item.id}>{item.name}</li>)}
                  </ul>
                ) : "None selected"}
              </dd>
            </div>
          </dl>
          <form method="dialog">
            <button className="setup-button" type="submit">Edit setup</button>
          </form>
        </dialog>
      </main>
    </div>
  );
}
