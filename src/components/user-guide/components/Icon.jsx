const PATHS = {
  flag: 'M5 21V4m0 1h11l-2 4 2 4H5', home: 'M4 11l8-7 8 7v9H4zM10 20v-5h4v5',
  box: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9', layers: 'M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5',
  swap: 'M4 8h14l-4-4M20 16H6l4 4', help: 'M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9.5a2.5 2.5 0 114 2c-1 .7-1.5 1.2-1.5 2.3M12 17h.01',
  search: 'M11 18a7 7 0 100-14 7 7 0 000 14zM20 20l-4-4', print: 'M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7z',
};

export default function Icon({ name }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}
