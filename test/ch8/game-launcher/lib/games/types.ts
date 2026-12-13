// lib/games/types.ts

export interface GameResult {
  winnerId: string | null;
  loserId: string | null;
  isDraw: boolean;
  moves?: number;
  scores?: Record<string, number>;
}

// 상대가 보낸 액션·스트림을 받는 함수의 모양
export type RelayHandler = (type: string, payload: unknown, senderId: string) => void;

export interface GameBridge {
  sendAction: (type: string, payload: Record<string, unknown>) => void;
  onAction: (handler: RelayHandler) => () => void;
  sendStream: (type: string, payload: Record<string, unknown>) => void;
  onStream: (handler: RelayHandler) => () => void;
  emitLog: (text: string, level?: "info" | "warn" | "win" | "action") => void;
  reportResult: (result: GameResult) => void;
  close: () => void;
}

export interface GameMountOptions {
  roomId: string;
  playerId: string;
  role: string;
  nickname: string;
  defaultColor?: string;
}

export interface GameInstance {
  setInputEnabled: (enabled: boolean) => void;
  destroy: () => void;
}

export interface GameModule {
  mount: (
    container: HTMLElement,
    bridge: GameBridge,
    options?: Partial<GameMountOptions>
  ) => GameInstance;
}

export interface GameManifest {
  id: string;
  title: string;
  engine: "Vanilla Canvas" | "Konva.js" | "Phaser 3";
  description: string;
  minPlayers: number;
  maxPlayers: number;
  entryFee: number;
  badgeColor: string;
  loader: () => Promise<GameModule>;
}
