import type { ReactNode } from "react";
import type { CartItem } from "./cart-data";
import { cartMaterialProfile, type CartArtwork } from "./cart-materials";
import "./cart-atlas.css";

const art: Record<CartArtwork, ReactNode> = {
  resuscitator: (
    <>
      <path d="M18 39h10m57 0h13" />
      <ellipse className="cart-art-fill" cx="57" cy="39" rx="29" ry="18" />
      <path d="M90 33h14v12H90z" />
      <path
        className="cart-art-fill"
        d="M103 35c9-10 26-12 37 3 5 7 13 17 12 24-19 8-40 6-58-1 1-13 3-20 9-26Z"
      />
      <path d="M94 60c18 7 40 7 58 1" />
    </>
  ),
  stethoscope: (
    <>
      <path d="M37 17v13a21 21 0 0 0 42 0V17m-21 33v8a17 17 0 1 0 34 0v-4c0-13 16-19 26-10" />
      <path d="M37 17h10m22 0h10" strokeWidth="5" />
      <circle className="cart-art-fill" cx="125" cy="51" r="11" />
      <circle cx="125" cy="51" r="5" />
    </>
  ),
  monitor: (
    <>
      <path d="M68 22v-7h23v7m-42 56v-5m61 5v-5" />
      <rect
        className="cart-art-fill"
        x="39"
        y="22"
        width="83"
        height="51"
        rx="6"
      />
      <rect x="46" y="29" width="51" height="33" rx="3" />
      <path d="M51 47h10l4-5 4 11 6-16 5 10h12m14 5h9m-9 6h9" />
      <circle cx="110" cy="39" r="4" />
    </>
  ),
  tube: (
    <>
      <path className="cart-art-fill" d="M59 14h42l-6 47H65l-6-47Z" />
      <path d="M65 62h30v13H65zM67 22h26m-26 7h26" />
      <path d="M81 36c3 6 6 7 6 11a6 6 0 0 1-12 0c0-4 3-5 6-11Z" />
    </>
  ),
  shield: (
    <>
      <path
        className="cart-art-fill"
        d="M42 28q38-20 76 0l-6 41q-32 19-64 0Z"
      />
      <path d="M42 28q38 14 76 0m-72 8q34 12 68 0m-56 10 3 15" />
    </>
  ),
  sharps: (
    <>
      <path className="cart-art-fill" d="M49 31h62l-5 45H54Z" />
      <path d="M46 31v-8h68v8m-41-8v-6h17v6m-38 37h56" />
      <path d="M80 35l10 16H70Z" />
      <path d="M80 40v5m0 2v.5" />
    </>
  ),
  clock: (
    <>
      <circle className="cart-art-fill" cx="80" cy="45" r="31" />
      <circle cx="80" cy="45" r="25" />
      <path d="M80 26v3m0 32v3m-19-19h3m32 0h3M80 34v11l11 6" />
    </>
  ),
  capnography: (
    <>
      <path d="M35 41h24m41 0h25m-91-7v14m92-14v14" />
      <rect
        className="cart-art-fill"
        x="58"
        y="30"
        width="43"
        height="23"
        rx="4"
      />
      <path
        d="M73 29V17h14v12m-14 25v13h14V54m-8-19v13"
        strokeDasharray="4 3"
      />
    </>
  ),
  electrode: (
    <>
      <rect
        className="cart-art-fill"
        x="44"
        y="22"
        width="72"
        height="44"
        rx="22"
      />
      <circle cx="80" cy="44" r="15" />
      <circle cx="80" cy="44" r="6" />
    </>
  ),
  key: (
    <>
      <path
        className="cart-art-fill"
        d="M69 37a18 18 0 1 0 0 15h49v-7h9v-8h-14v6h-9v-6Z"
      />
      <circle cx="53" cy="45" r="6" />
    </>
  ),
  handle: (
    <>
      <rect
        className="cart-art-fill"
        x="68"
        y="24"
        width="24"
        height="51"
        rx="4"
      />
      <path d="M73 24V13h17v11m-14-5h11m-14 13v31m7-31v31m7-31v31m-19 6h24" />
    </>
  ),
  curvedBlade: (
    <>
      <path
        className="cart-art-fill"
        d="M31 38h18c19 21 46 30 79 14-7 16-26 23-44 20-22-4-35-13-47-23h-6Z"
      />
      <path d="M31 38V28h17v10m9 7c15 14 39 19 59 13" />
    </>
  ),
  straightBlade: (
    <>
      <path
        className="cart-art-fill"
        d="M31 34h20v10h65l13-5v8l-11 6H47l-10-6h-6Z"
      />
      <path d="M31 34V26h20v8m5 14h59" />
    </>
  ),
  ribbon: (
    <>
      <path
        className="cart-art-fill"
        d="M25 56c21-4 31-31 51-29 19 1 29 25 57 21l1 9c-30 5-43-19-59-20-14-1-26 26-48 28Z"
      />
      <path
        d="M28 60c20-4 32-31 48-28 19 2 28 26 56 21"
        strokeDasharray="3 3"
      />
    </>
  ),
  tape: (
    <>
      <path className="cart-art-fill" d="M67 18h18a26 26 0 0 1 0 52H67" />
      <circle cx="67" cy="44" r="26" />
      <circle cx="67" cy="44" r="14" />
      <path d="M84 64h32l8 6h-43" />
    </>
  ),
  forceps: (
    <>
      <path d="M48 60l29-15 19-21 27-8 4 6-25 10-18 22-30 14m-7-21 35-3 23-12 22-7 2 6-21 7-24 17-37-1" />
      <ellipse cx="39" cy="53" rx="10" ry="7" transform="rotate(-27 39 53)" />
      <ellipse cx="45" cy="67" rx="10" ry="7" transform="rotate(-27 45 67)" />
      <circle cx="81" cy="49" r="2" />
    </>
  ),
  stylet: (
    <>
      <path
        className="cart-art-fill"
        d="M24 51c24-2 45 14 69 9 16-3 24-15 29-27l11 4-2 6-6-2c-6 13-18 23-31 25-25 5-48-12-70-9Z"
      />
    </>
  ),
  gloves: (
    <>
      <path
        className="cart-art-fill"
        d="M73 76l-5-12-17-19q-4-6 2-8l14 9V22q1-7 7-2l3 21 3-27q2-6 7-2l1 27 4-21q3-5 7-1l-1 25 5-14q4-5 8 0l-4 26-9 16v6Z"
      />
      <path d="M72 69h26" />
    </>
  ),
  ayre: (
    <>
      <path
        className="cart-art-fill"
        d="M39 34h34V18h15v16h35v20H88v12H73V54H39Z"
      />
      <path d="M48 34v20m65-20v20m-40-28h15m-15 32h15m-18-40h21" />
    </>
  ),
  guedel: (
    <>
      <path
        className="cart-art-fill"
        d="M35 42V28h17v8c31-1 59 6 74 29l-12 8c-12-19-35-23-62-25v9H35Z"
      />
      <path d="M52 41c27 1 54 7 68 28" />
    </>
  ),
  battery: (
    <>
      <rect
        className="cart-art-fill"
        x="42"
        y="28"
        width="73"
        height="33"
        rx="5"
      />
      <path d="M116 37h7v15h-7M57 45h12m27-6v12m-6-6h12" />
    </>
  ),
  syringe: (
    <>
      <path d="M22 34v20m0-10h19m6-14v28m71-14h17v7h-17" />
      <path className="cart-art-fill" d="M40 34h78v23H40Z" />
      <path d="M61 34v10m12-10v6m12-6v10m12-10v6m12-6v10" />
    </>
  ),
  video: (
    <>
      <path className="cart-art-fill" d="M58 34h22l4 38H57Z" />
      <path
        className="cart-art-fill"
        d="M81 64c13 6 32 4 48-10-7 16-21 23-46 22Z"
      />
      <rect x="50" y="12" width="38" height="23" rx="3" />
      <rect x="56" y="16" width="25" height="14" rx="2" />
      <circle cx="70" cy="45" r="3" />
    </>
  ),
  scissors: (
    <>
      <path d="M51 53l40-13 40-9c-8 7-26 16-48 20L51 64m3-20 32 5 45 14c-10-1-28-2-46-6l-31-2" />
      <ellipse
        className="cart-art-fill"
        cx="40"
        cy="42"
        rx="14"
        ry="9"
        transform="rotate(20 40 42)"
      />
      <ellipse
        className="cart-art-fill"
        cx="39"
        cy="64"
        rx="14"
        ry="9"
        transform="rotate(-20 39 64)"
      />
      <circle cx="82" cy="49" r="2" />
    </>
  ),
  peripheral: (
    <>
      <path className="cart-art-fill" d="M31 37h35l11 6v10l-11 6H31Z" />
      <path d="M28 40h-8v15h8m23-17v20m26-8h63m-63-5h52l11 5" />
    </>
  ),
  packet: (
    <>
      <rect
        className="cart-art-fill"
        x="50"
        y="18"
        width="60"
        height="53"
        rx="3"
      />
      <path d="M50 25h60m-60 39h60m-52-38v38m44-38v38" />
      <path d="M80 33c3 5 7 9 7 13a7 7 0 0 1-14 0c0-4 4-8 7-13Z" />
    </>
  ),
  cap: (
    <>
      <path
        className="cart-art-fill"
        d="M65 30h30q7 0 7 8v17q0 8-7 8H65q-7 0-7-8V38q0-8 7-8Z"
      />
      <path d="M67 38v17m8-19v21m10-21v21m8-19v17" />
    </>
  ),
  stopcock: (
    <>
      <path
        className="cart-art-fill"
        d="M40 39h28l9-10V16h12v13l7 10h26v12H96l-9 11v10H74V62l-8-11H40Z"
      />
      <circle cx="81" cy="44" r="11" />
      <path d="M81 44l11-8m-45 3v12m68-12v12m-41 15h13" />
    </>
  ),
  fluid: (
    <>
      <path
        className="cart-art-fill"
        d="M70 16h20v9l15 8v34l-11 6H66l-11-6V33l15-8Z"
      />
      <path d="M75 16v-5h10v5m-18 57v7h10v-7m10 0v7h10v-7m-33-2v-32h32v24H64" />
      <path d="M70 45h20m-20 7h15" />
    </>
  ),
  infusion: (
    <>
      <path d="M83 13v8m-8-8h16m-8 35v13c0 9 12 12 16 4 5-10 15-15 31-12" />
      <path className="cart-art-fill" d="M76 21h14v20l-4 7h-6l-4-7Z" />
      <path d="M77 37h12m-22-9v13h9m54 9v7" />
    </>
  ),
  gauze: (
    <>
      <path className="cart-art-fill" d="M47 20h66v49H47Z" />
      <path d="M54 20v49m52-49v49m-47-38h42v25H59Z" />
      <path
        d="M62 37h36M62 43h36M62 49h36m-27-16v21m9-21v21m9-21v21"
        strokeDasharray="2 2"
      />
    </>
  ),
  bottle: (
    <>
      <path className="cart-art-fill" d="M69 25h22v5l10 10v33H59V40l10-10Z" />
      <path d="M67 15h26v10H67zm-8 31h42m-42 16h42m-35-10h26" />
    </>
  ),
  tourniquet: (
    <>
      <path
        className="cart-art-fill"
        d="M95 52c15-5 22-18 11-25-14-9-54-5-57 10-2 11 21 17 38 15l4 7c-19 4-50-4-51-20-1-23 51-31 71-19 18 11 8 30-15 39Z"
      />
      <path d="M83 44l12 1 2 20-13 2Z" />
      <path d="M87 50h5v10h-5Z" />
    </>
  ),
  clips: (
    <>
      <path d="M72 28c32 3 12 46 49 38m-51-9c11 0 20 5 22 14" />
      <path
        className="cart-art-fill"
        d="M45 18h19l10 10-10 9H45l-10-8Zm0 28h19l8 10-8 9H45l-10-8Z"
      />
      <path d="M36 28h13m-13 28h13" />
    </>
  ),
  burette: (
    <>
      <path d="M80 9v10m0 52v12m-6-74h12" />
      <rect
        className="cart-art-fill"
        x="68"
        y="19"
        width="24"
        height="50"
        rx="4"
      />
      <path d="M82 27h9m-5 8h5m-9 8h9m-5 8h5m-9 8h9" />
    </>
  ),
  extension: (
    <>
      <path d="M28 51h21c36 0 10-32 43-32 26 0 33 44 4 47-25 3-41-36 3-36h26" />
      <path className="cart-art-fill" d="M15 46h14v10H15zm110-21h19v10h-19Z" />
    </>
  ),
  sheath: (
    <>
      <path className="cart-art-fill" d="M33 51h21l8-6h69v8H63l-8 6H33Z" />
      <path d="M40 50V39h24m-32 8v16m35-27v6" />
    </>
  ),
  paceWire: (
    <>
      <path d="M34 34h27c33 0 50 21 31 35-21 15-41-8-27-24s37-26 64-22" />
      <path className="cart-art-fill" d="M21 29h13v11H21Z" />
      <path d="M119 21h11m-9 5 10-2" />
    </>
  ),
  pacemaker: (
    <>
      <path d="M63 27v-9h9v9m14 0v-9h9v9" />
      <rect
        className="cart-art-fill"
        x="54"
        y="27"
        width="50"
        height="45"
        rx="5"
      />
      <rect x="61" y="34" width="35" height="10" rx="2" />
      <path d="M64 39h7l3-3 4 6 3-3h11" />
      <circle cx="67" cy="55" r="3" />
      <circle cx="90" cy="55" r="3" />
    </>
  ),
  scalpelBlade: (
    <>
      <path className="cart-art-fill" d="M44 53h70l15-26L51 44Z" />
      <path d="M55 49h44m-38-2 23-6 22 2" />
    </>
  ),
  doubleLumen: (
    <>
      <path d="M44 29c18 0 22 7 30 13m-30 14c18 0 22-7 30-13m0 0c24 0 31 23 60 17m-60-15c23 0 32 24 60 18" />
      <path
        className="cart-art-fill"
        d="M23 24h21v10H23zm0 27h21v10H23zm43 14 7-22-7-5m0 0 7 5-7 10"
      />
      <path d="M15 23v12m0 15v12" />
    </>
  ),
  singleLumen: (
    <>
      <path d="M43 43h23c25 0 41 25 67 17m-67-14c25 0 41 25 67 17m-59-21-6-10m0 16-6 7" />
      <path className="cart-art-fill" d="M24 36h19v13H24Z" />
      <path d="M16 35v15" />
    </>
  ),
  suture: (
    <>
      <path d="M74 45c20 8 36-1 42-15l-4-2c-10 10-21 15-36 12Z" />
      <path d="M75 44c-39-14-47 16-18 19 24 2 33-22 14-31" />
    </>
  ),
  needle: (
    <>
      <path className="cart-art-fill" d="M30 37h28l11 6v6l-11 6H30Z" />
      <path d="M39 38v15m30-8h64l-10 4H69" />
    </>
  ),
  vial: (
    <>
      <path className="cart-art-fill" d="M70 15h20v15l9 11v30H61V41l9-11Z" />
      <path d="M70 23h20M61 48h38m-38 13h38m-30-7h22" />
    </>
  ),
  transfer: (
    <>
      <path
        className="cart-art-fill"
        d="M72 29l8-15 8 15v11l7 5-7 5v11l-8 16-8-16V50l-7-5 7-5Z"
      />
      <path d="M65 45h30" />
    </>
  ),
  cover: (
    <>
      <path className="cart-art-fill" d="M39 28h69l11 7v21l-11 7H39l-8-6V34Z" />
      <path d="M45 37h63m-63 17h63m-51-17-7 17m15-17-7 17m15-17-7 17" />
    </>
  ),
  gastric: (
    <>
      <path className="cart-art-fill" d="M26 24h18v10H26Z" />
      <path d="M44 28c25 0 62-4 75 12 14 18-7 36-30 26-24-10-16-26 4-24" />
      <path d="M44 32c24 0 59-4 72 11 10 14-7 28-26 20-17-7-15-17 3-17m12 15 3-2m-11 1 2-2" />
    </>
  ),
  collector: (
    <>
      <path className="cart-art-fill" d="M54 33h52l-3 41H57Z" />
      <path d="M52 33v-8h56v8m-38-8v-8h-9m26 8V13h22m-43 34h12m-9 8h9m-12 8h12" />
    </>
  ),
  hairCover: (
    <>
      <path
        className="cart-art-fill"
        d="M42 61Q36 48 47 45q-3-16 13-17 4-12 21-7 10-5 21 6 14-1 15 14 13 1 10 20Z"
      />
      <path d="M42 61q42 10 85 0m-78 2v4m14-2v4m15-3v4m15-4v4m15-5v4m13-6v4" />
    </>
  ),
  endotracheal: (
    <>
      <path
        className="cart-art-fill"
        d="M27 22h20v12H27zm20 3c39 0 47 12 58 30l15 15-3 6-17-16C89 41 80 32 47 32Z"
      />
      <ellipse
        className="cart-art-fill"
        cx="105"
        cy="60"
        rx="10"
        ry="6"
        transform="rotate(44 105 60)"
      />
      <path d="M103 56c9-6 15-19 3-23h-8m-1 0v-6h-15v6Z" />
    </>
  ),
  pads: (
    <>
      <rect
        className="cart-art-fill"
        x="38"
        y="23"
        width="33"
        height="32"
        rx="9"
      />
      <rect
        className="cart-art-fill"
        x="88"
        y="27"
        width="33"
        height="32"
        rx="9"
      />
      <path d="M53 55c0 21 28 8 28 23m22-19c0 17-22 3-22 19m-6 0h13v6H75Z" />
      <path d="M50 38h9m45-4v10m-5-5h10" />
    </>
  ),
  laryngeal: (
    <>
      <path
        className="cart-art-fill"
        d="M39 24h16v12H39zm16 2c33-1 42 11 50 24l-5 5C90 43 82 34 55 34Z"
      />
      <path
        className="cart-art-fill"
        d="M101 52c12-3 24 4 25 17 0 9-10 15-19 12-14-4-19-23-6-29Z"
      />
      <path d="M104 59c6-3 14 3 15 10s-5 8-9 6c-7-3-10-13-6-16Z" />
    </>
  ),
  suction: (
    <>
      <path
        className="cart-art-fill"
        d="M27 26h22v13H27Zm22 4c63 0 81 22 59 33-13 7-30 3-41-6l3-5c11 8 24 10 34 5 18-9-11-21-55-23Z"
      />
      <path d="M72 57h4m4 3h4" />
    </>
  ),
  oxygen: (
    <>
      <path
        className="cart-art-fill"
        d="M75 21h11v6c9 3 14 10 14 20v26H60V47c0-10 5-17 15-20Z"
      />
      <path d="M74 21v-7h13v7m-7-7V9m-8 0h16m-21 42h25" />
      <path d="M74 48a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm8 7c0-4 7-5 7-1l-6 5h6" />
    </>
  ),
  board: (
    <>
      <rect
        className="cart-art-fill"
        x="40"
        y="21"
        width="80"
        height="48"
        rx="10"
      />
      <rect x="48" y="37" width="18" height="8" rx="4" />
      <rect x="94" y="37" width="18" height="8" rx="4" />
    </>
  ),
};

export function CartMaterialArt({ item }: { item: CartItem }) {
  const { artwork } = cartMaterialProfile(item);
  if (!artwork)
    return (
      <p className="cart-art-unavailable">
        Ilustração pendente de confirmação da apresentação.
      </p>
    );

  return (
    <svg
      className="cart-material-art"
      viewBox="0 0 160 90"
      role="img"
      aria-label={`Ilustração esquemática · ${item.item}`}
    >
      {art[artwork]}
    </svg>
  );
}
