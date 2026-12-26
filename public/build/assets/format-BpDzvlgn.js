function e(e) {
    return new Intl.NumberFormat(`id-ID`, {
        style: `currency`,
        currency: `IDR`,
        maximumFractionDigits: 0,
    }).format(e);
}
function t(e) {
    return e
        ? new Intl.DateTimeFormat(`id-ID`, {
              dateStyle: `medium`,
              timeStyle: `short`,
          }).format(new Date(e))
        : `-`;
}
function n(e) {
    return new Intl.NumberFormat(`id-ID`, { maximumFractionDigits: 2 }).format(
        e / 1e3,
    );
}
export { e as n, n as r, t };
