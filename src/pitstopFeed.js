export const PITSTOP_FRONT_LIMIT = 10;

export function pitstopItemEdition(item, pitstop) {
  return {
    editionNumber: item.editionNumber ?? pitstop.editionNumber,
    editionDate: item.editionDate ?? pitstop.editionDate
  };
}

export function sortedPitstopItems(pitstop) {
  return pitstop.items
    .map((item, index) => ({ item, index, ...pitstopItemEdition(item, pitstop) }))
    .sort((left, right) => {
      if (left.editionDate !== right.editionDate) {
        return left.editionDate < right.editionDate ? 1 : -1;
      }
      return left.index - right.index;
    })
    .map((entry) => entry.item);
}

export function frontPitstopItems(pitstop) {
  return sortedPitstopItems(pitstop).slice(0, PITSTOP_FRONT_LIMIT);
}

export function archivePitstopItems(pitstop) {
  return sortedPitstopItems(pitstop).slice(PITSTOP_FRONT_LIMIT);
}

export function groupPitstopItemsByEdition(items, pitstop) {
  const groups = [];
  for (const item of items) {
    const edition = pitstopItemEdition(item, pitstop);
    const last = groups[groups.length - 1];
    if (!last || last.editionNumber !== edition.editionNumber || last.editionDate !== edition.editionDate) {
      groups.push({ ...edition, items: [item] });
    } else {
      last.items.push(item);
    }
  }
  return groups;
}
