import { create } from "zustand";

export type Miner = {
  id: number;
  model: "Basic" | "Advanced" | "Hyperscale";
  power: number; // kilowatts
  cooling: number; // percentage
  risk: number; // 0-1
  status: "Idle" | "Mining" | "Cooling Down" | "Fried";
};

type PortfolioStats = {
  solBalance: number;
  mrcBalance: number;
  hashBalance: number;
  coverRatio: number;
  insuranceReserve: number;
  heatRisk: number;
  emissionsWindow: number;
};

type MiningRoomState = {
  miners: Miner[];
  stats: PortfolioStats;
  lastEvent?: string;
  simulateCooldown: (id: number) => void;
  overclockMiner: (id: number) => void;
  upgradeCooling: (id: number) => void;
  executeSwap: (from: string, to: string, amount: number) => void;
};

export const useMiningRoomStore = create<MiningRoomState>((set) => ({
  miners: [
    {
      id: 1,
      model: "Basic",
      power: 12,
      cooling: 68,
      risk: 0.18,
      status: "Mining",
    },
    {
      id: 2,
      model: "Advanced",
      power: 22,
      cooling: 74,
      risk: 0.24,
      status: "Mining",
    },
    {
      id: 3,
      model: "Hyperscale",
      power: 35,
      cooling: 82,
      risk: 0.31,
      status: "Cooling Down",
    },
  ],
  stats: {
    solBalance: 18.3,
    mrcBalance: 4820,
    hashBalance: 1250,
    coverRatio: 1.22,
    insuranceReserve: 0.41,
    heatRisk: 0.27,
    emissionsWindow: 0.73,
  },
  lastEvent: undefined,
  simulateCooldown: (id) =>
    set((state) => ({
      miners: state.miners.map((miner) =>
        miner.id === id
          ? {
              ...miner,
              cooling: Math.min(miner.cooling + 6, 98),
              risk: Math.max(miner.risk - 0.08, 0.05),
              status: "Cooling Down",
            }
          : miner
      ),
      lastEvent: `Miner #${id} routed to cooling loop.`,
      stats: {
        ...state.stats,
        heatRisk: Math.max(state.stats.heatRisk - 0.03, 0.05),
      },
    })),
  overclockMiner: (id) =>
    set((state) => {
      let overheated = false;

      const updatedMiners = state.miners.map((miner) => {
        if (miner.id !== id) return miner;
        const roll = Math.random();
        overheated = roll <= miner.risk;
        return {
          ...miner,
          power: miner.power + 4,
          risk: Math.min(miner.risk + 0.15, 0.9),
          status: overheated ? "Fried" : "Mining",
        };
      });

      return {
        miners: updatedMiners,
        lastEvent: `Miner #${id} ${overheated ? "fried its board" : "survived the gamble"}.`,
        stats: {
          ...state.stats,
          heatRisk: Math.min(state.stats.heatRisk + 0.08, 0.95),
        },
      };
    }),
  upgradeCooling: (id) =>
    set((state) => ({
      miners: state.miners.map((miner) =>
        miner.id === id
          ? {
              ...miner,
              cooling: Math.min(miner.cooling + 10, 99),
              risk: Math.max(miner.risk - 0.1, 0.02),
            }
          : miner
      ),
      lastEvent: `Installed graphene piping on miner #${id}.`,
      stats: {
        ...state.stats,
        mrcBalance: Math.max(state.stats.mrcBalance - 180, 0),
      },
    })),
  executeSwap: (from, to, amount) =>
    set((state) => {
      if (from === to) return state;
      const fee = amount * 0.005;
      const net = amount - fee;

      const rateMatrix: Record<string, Record<string, number>> = {
        SOL: { MRC: 420, HASH: 80 },
        MRC: { SOL: 1 / 420, HASH: 0.18 },
        HASH: { SOL: 1 / 80, MRC: 5 },
      };

      const convert = rateMatrix[from]?.[to] ?? 1;
      const creditedAmount = net * convert;

      const balances = { ...state.stats };
      const mutate = (token: string, delta: number) => {
        if (token === "SOL") balances.solBalance = Math.max(balances.solBalance + delta, 0);
        if (token === "MRC") balances.mrcBalance = Math.max(balances.mrcBalance + delta, 0);
        if (token === "HASH") balances.hashBalance = Math.max(balances.hashBalance + delta, 0);
      };

      mutate(from, -amount);
      mutate(to, creditedAmount);

      return {
        stats: balances,
        lastEvent: `Swapped ${amount.toFixed(2)} ${from} → ${to} (fee ${fee.toFixed(
          3
        )}).`,
      };
    }),
}));

