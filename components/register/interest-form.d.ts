export interface InterestTrip { id: string; name: string; detail?: string; scene?: string }
export interface InterestConfig {
  site: string; home: string; privacy?: string; optOut?: boolean; logo: string; logoLight: string; assets: string;
  subscribe: string; sheet: string; web3key: string; whatsapp: string; dial: string; phoneExample: string;
  trips: InterestTrip[]; nextTrip: { name: string; detail: string }; cities: string[];
  fullDetail: string; landDetail: string;
}
export function shellHTML(config: InterestConfig): string;
export function mountInterestForm(root: HTMLElement, config: InterestConfig): () => void;
