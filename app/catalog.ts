import type { StaticImageData } from "next/image";
import trotten from "../public/desks/ikea-trotten.webp";
import dualMotor from "../public/desks/monis-dual-motor.webp";
import dualMotorSeated from "../public/desks/monis-dual-motor-seated.webp";
import meshChair from "../public/chairs/fantech-mesh.webp";
import meshChairBack from "../public/chairs/fantech-mesh-back.webp";
import armlessChair from "../public/chairs/armless-chair.webp";
import armlessChairBack from "../public/chairs/armless-chair-back.webp";
import monitor from "../public/accessories/xiaomi-a24i.webp";
import lamp from "../public/accessories/mi-desk-lamp-1s.webp";

export type Product = {
  id: string;
  name: string;
  photo: StaticImageData;
};

type Desk = Product & {
  adjustment: string;
  widthCm: number;
  depthCm: number;
  seatedHeightCm?: number;
  seatedPhoto?: StaticImageData;
  alt: string;
  // Vertical positions of the usable back and front edges in the desk photo, from 0 to 1.
  tabletop: { back: number; front: number };
};

type Chair = Product & {
  detail: string;
  rearPhoto: StaticImageData;
  alt: string;
  widthCm: number;
};

type Accessory = Product & {
  detail: string;
  widthCm: number;
  // Fractions across and into the tabletop, measured from its back-left corner.
  // anchorX sets which point of the accessory photo rests there (default: its center).
  placement: { across: number; depth: number; anchorX?: number };
};

export const scene = {
  widthCm: 250,
  seatedHeightCm: 74,
  workPosition: { across: 0.4, depth: 0.25 },
};

export const desks: [Desk, ...Desk[]] = [
  {
    id: "ikea-trotten",
    name: "IKEA Trotten",
    adjustment: "Manual",
    widthCm: 120,
    depthCm: 70,
    photo: trotten,
    alt: "Light tabletop on a black adjustable frame",
    tabletop: { back: 0.04, front: 0.08 },
  },
  {
    id: "monis-dual-motor",
    name: "Monis Dual-Motor",
    adjustment: "Electric",
    widthCm: 160,
    depthCm: 70,
    photo: dualMotor,
    seatedPhoto: dualMotorSeated,
    alt: "Wide walnut-colored tabletop on a black electric frame",
    tabletop: { back: 0.09, front: 0.17 },
  },
];

export const chairs: [Chair, ...Chair[]] = [
  {
    id: "fantech-mesh",
    name: "Fantech mesh chair",
    detail: "Mesh back · Headrest",
    photo: meshChair,
    rearPhoto: meshChairBack,
    alt: "Rear view of the black mesh swivel chair facing the desk",
    widthCm: 61,
  },
  {
    id: "armless-chair",
    name: "Armless chair",
    detail: "Olive fabric · Sample",
    photo: armlessChair,
    rearPhoto: armlessChairBack,
    alt: "Rear view of the olive upholstered chair facing the desk",
    widthCm: 48,
  },
];

export const accessories: Accessory[] = [
  {
    id: "monitor",
    name: "24-inch monitor",
    detail: "Xiaomi A24i · Full HD",
    photo: monitor,
    widthCm: 54,
    placement: scene.workPosition,
  },
  {
    id: "lamp",
    name: "Desk lamp",
    detail: "Xiaomi Mi LED 1S",
    photo: lamp,
    widthCm: 32,
    placement: { across: 0.91, depth: 0.75, anchorX: 1 },
  },
];
