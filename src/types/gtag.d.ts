
declare global {
  function gtag(command: 'config' | 'event' | 'js', targetId: string | Date, parameters?: any): void;
  interface Window {
    dataLayer: any[];
  }
}

export {};
