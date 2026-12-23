const paths = {
  arrow: "M5 19 19 5M5 5h14v14",
  download: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  mail: "M3 5h18v14H3z M3 6l9 7 9-7",
  pin: "M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  github: "M9 22v-3c-4 1-4-2-6-2m12 5v-4a3.5 3.5 0 0 0-1-2.5c3-.4 6-1.5 6-6a5 5 0 0 0-1.5-3.7A5 5 0 0 0 18.4 2S17 1.6 14.5 3.4a11 11 0 0 0-5 0C7 1.6 5.6 2 5.6 2a5 5 0 0 0-.1 3.8A5 5 0 0 0 4 9.5c0 4.5 3 5.6 6 6A3.5 3.5 0 0 0 9 18v1",
  linkedin: "M4 9v11M4 4v.2M10 20V9m0 5a5 5 0 0 1 10 0v6",
  leetcode: "M15 2 5 12q-2 2 0 4l4 4q3 3 6 0l2-2M10 7q3-3 6 0l2 2m-7 5h10",
  chat: "M21 11a9 9 0 0 1-9 9 10 10 0 0 1-4-.9L3 21l1.5-5A9 9 0 1 1 21 11ZM8 10h8m-8 4h5",
  layers: "m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
  file: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h5",
  menu: "M3 7h18M3 17h18",
  close: "M5 5l14 14M19 5 5 19",
  sun: "M12 1v5m0 12v5M1 12h5m12 0h5M4 4l4 4m8 8 4 4M4 20l4-4m8-8 4-4",
};
export function Icon({name, size=20}: {name: keyof typeof paths; size?: number}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={name === "linkedin" ? 3.1 : 1.85} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>;
}
