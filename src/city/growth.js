export function growthTarget(group, month) {
  if (group.heightByMonth) return group.heightByMonth[month];
  if (group.month > month) return 0;
  return group.kind === "y" ? group.height : 1;
}

export function stepGrowth(current, groups, month, factor) {
  groups.forEach((group, i) => {
    current[i] += (growthTarget(group, month) - current[i]) * factor;
  });
}

export function settleGrowth(current, groups, month) {
  groups.forEach((group, i) => {
    current[i] = growthTarget(group, month);
  });
}
