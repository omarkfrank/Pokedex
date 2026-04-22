export function renderSkeleton(qtd) {
  return Array(qtd)
    .fill(0)
    .map(
      () => `
        <div class="skeleton-card"></div>
    `,
    )
    .join("");
}
