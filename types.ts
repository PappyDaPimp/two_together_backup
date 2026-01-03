
export interface Position {
  x: number;
  y: number;
}

export interface Level {
  id: number;
  gridSize: number;
  player1Start: Position;
  player2Start: Position;
  goal1: Position;
  goal2: Position;
  walls: Position[];
}

export interface PlayerStats {
  damageDealt: number;
  enemiesDefeated: number;
  revives: number;
  downs: number;
}

export interface PlayerPersistence {
  gamepadIndex: number | null;
  hp: number;
  maxHp: number;
  xp: number;
  level: number;
  currency: number;
  damage: number;
  fireRate: number;
  // New Progression Fields
  damageUpgrades: number; // Count of damage upgrades purchased (for scaling costs/range)
  skillPoints: number;    // Currency for the Skill Shop
  perks: string[];        // IDs of acquired perks
  equippedSlots?: { l1: string | null, r1: string | null }; // Track selected active skills
}
