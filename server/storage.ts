// Minimal storage stub - not used in production (static site)
// Kept for Replit development environment compatibility

export interface IStorage {}

export class MemStorage implements IStorage {}

export const storage = new MemStorage();
