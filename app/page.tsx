"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { accessories, chairs, desks, scene, type DeskView, type Product } from "./catalog";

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

function AdjustableDeskPhoto({ photo, legs, rowSizeCqw, alt }: {
  photo: Product["photo"];
  legs: NonNullable<DeskView["legExtension"]>;
  rowSizeCqw: number;
  alt: string;
}) {
  const { from, to, extra } = legs;
  const legRows = to - from;
  const stretchedRowSize = rowSizeCqw * (legRows + extra) / legRows;
  const frameStyle = {
    height: `calc(100% + ${extra * rowSizeCqw}cqw)`,
    gridTemplateRows: `${from * rowSizeCqw}cqw 1fr ${(photo.height - to) * rowSizeCqw}cqw`,
    "--desk-image": `url("${photo.src}")`,
    "--photo-height": `${photo.height * rowSizeCqw}cqw`,
  };
  return (
    <div className="desk-photo adjustable-frame" role="img" aria-label={alt} style={frameStyle}>
      <span />
      {/* Overlap the adjoining rows by a pixel to keep the legs continuous at small widths. */}
      <span className="-my-px" style={{
        backgroundSize: `100% ${photo.height * stretchedRowSize}cqw`,
        backgroundPositionY: `${-from * stretchedRowSize}cqw`,
      }} />
      <span className="bg-bottom" />
    </div>
  );
}

export default function Home() {
  const [selectedDesk, setSelectedDesk] = useState(desks[0]);
  const [viewIndex, setViewIndex] = useState(0);
  const [chairHidden, setChairHidden] = useState(false);
  const [selectedChair, setSelectedChair] = useState(chairs[0]);
  const [selectedAccessoryIds, setSelectedAccessoryIds] = useState<string[]>([]);
  const summaryRef = useRef<HTMLDialogElement>(null);
  const selectedAccessories = accessories.filter((item) => selectedAccessoryIds.includes(item.id));
  // Draw nearer accessories last so they cover items farther back on the desk.
  const visibleAccessories = [...selectedAccessories]
    .sort((a, b) => a.placement.depth - b.placement.depth);

  const { views } = selectedDesk;
  const { photo, heightCm, tabletop, label, legExtension } = views[viewIndex];
  const hasMultipleViews = views.length > 1;
  function tabletopY(depth: number) {
    return tabletop.back + depth * (tabletop.front - tabletop.back);
  }

  const baseHeight = heightCm === undefined
    ? selectedDesk.widthCm * photo.height / photo.width
    : heightCm / (1 - tabletopY(scene.workPosition.depth));
  // Keep the top and feet at the same scale in both views, relative to the room width.
  const rowSizeCqw = (baseHeight / scene.widthCm) * 100 / photo.height;
  const lift = `${(legExtension?.extra ?? 0) * rowSizeCqw}cqw`;
  const deskStyle = {
    width: `${(selectedDesk.widthCm / scene.widthCm) * 100}%`,
    aspectRatio: `${selectedDesk.widthCm} / ${baseHeight}`,
    "--chair-width": `${(selectedChair.widthCm / selectedDesk.widthCm) * 100}%`,
    "--work-position": `${scene.workPosition.across * 100}%`,
  };
  const deskAlt = `${selectedDesk.name}. ${selectedDesk.alt}.`;

  function stepView(direction: number) {
    setViewIndex((current) => (current + direction + views.length) % views.length);
  }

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
          <figure id="workspace-preview" className="studio" tabIndex={-1} aria-label="Workspace preview">
            <figcaption className="preview-label" aria-live="polite" aria-atomic="true">
              {hasMultipleViews ? label : "Workspace preview"}
            </figcaption>
            <div className="preview-scene">
              <div className="studio-floor" aria-hidden="true" />
              <div className="desk-in-room" style={deskStyle}>
                {legExtension ? (
                  <AdjustableDeskPhoto photo={photo} legs={legExtension} rowSizeCqw={rowSizeCqw} alt={deskAlt} />
                ) : (
                  <Image
                    className="desk-photo"
                    src={photo}
                    alt={deskAlt}
                    sizes="(max-width: 700px) 80vw, 52vw"
                    loading="eager"
                    unoptimized
                  />
                )}
                {visibleAccessories.map((item) => (
                  <Image
                    key={item.id}
                    className="accessory-in-room"
                    src={item.photo}
                    alt={item.name}
                    style={{
                      width: `${(item.widthCm / selectedDesk.widthCm) * 100}%`,
                      left: `${item.placement.across * 100}%`,
                      top: `calc(${tabletopY(item.placement.depth) * 100}% - ${lift})`,
                      transform: `translate(-${(item.placement.anchorX ?? 0.5) * 100}%, -100%)`,
                    }}
                    unoptimized
                  />
                ))}
                {!chairHidden && (
                  <Image
                    className="chair-in-room"
                    src={selectedChair.rearPhoto}
                    alt={`${selectedChair.name}. ${selectedChair.alt}.`}
                    loading="eager"
                    unoptimized
                  />
                )}
                <div className="measurement" aria-hidden="true">
                  <span>{selectedDesk.widthCm} cm</span>
                </div>
              </div>
              {hasMultipleViews && (
                <>
                  <button type="button" className="view-arrow left-2 sm:left-4" aria-label="Previous desk view" onClick={() => stepView(-1)}>
                    <span className="rotate-[225deg]" aria-hidden="true" />
                  </button>
                  <button type="button" className="view-arrow right-2 sm:right-4" aria-label="Next desk view" onClick={() => stepView(1)}>
                    <span className="rotate-45" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
            <div className="preview-controls">
              <label className="chair-visibility-toggle">
                <input type="checkbox" checked={chairHidden} onChange={(event) => setChairHidden(event.target.checked)} />
                Hide chair
              </label>
              {hasMultipleViews && (
                <div className="view-dots" role="group" aria-label="Desk views">
                  {views.map((view, index) => (
                    <button
                      key={view.label}
                      type="button"
                      aria-label={`Show ${view.label.toLowerCase()} view`}
                      aria-current={index === viewIndex ? "true" : undefined}
                      onClick={() => setViewIndex(index)}
                    />
                  ))}
                </div>
              )}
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
                    onSelect={() => {
                      setSelectedDesk(desk);
                      setViewIndex(0);
                    }}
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
            <div className="setup-actions flex flex-wrap items-center gap-x-4 gap-y-1">
              <a className="workspace-link" href="#workspace-preview">View workspace</a>
              <button type="button" className="setup-button" onClick={() => summaryRef.current?.showModal()}>
                Review setup
              </button>
            </div>
          </div>
        </div>

        <dialog ref={summaryRef} aria-labelledby="summary-title" className="setup-summary">
          <h2 id="summary-title" tabIndex={-1} autoFocus className="text-2xl font-semibold tracking-tight">Setup summary</h2>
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
