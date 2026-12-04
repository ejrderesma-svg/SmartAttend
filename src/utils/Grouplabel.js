// src/utils/groupLabel.js
// Shared helper so every screen groups students the same way.
export const NO_GROUP = "No Program / Year Level / Section";

export const groupLabel = (student) => {
  const programAndYearLevel = (student?.programAndYearLevel || "").trim();
  const section = (student?.section || "").trim();

  if (!programAndYearLevel && !section) return NO_GROUP;
  return [programAndYearLevel, section].filter(Boolean).join(" - ");
};

// Sort group names naturally, with the "no group" bucket last.
export const sortGroupNames = (names) =>
  [...names].sort((a, b) => {
    if (a === NO_GROUP) return 1;
    if (b === NO_GROUP) return -1;
    return a.localeCompare(b, undefined, { numeric: true });
  });