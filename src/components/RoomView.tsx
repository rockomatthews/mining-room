"use client";

import Image from "next/image";
import {
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
  Box,
  type ChipProps,
} from "@mui/material";
import { useMiningRoomStore } from "@/store/useMiningRoomStore";

const slotLabels = ["A1", "A2", "A3", "B1", "B2", "B3"];

export function RoomView() {
  const miners = useMiningRoomStore((state) => state.miners);
  const globalRisk = useMiningRoomStore((state) => state.stats.heatRisk);

  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Stack spacing={2}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h5">Mining Room</Typography>
            <Chip
              label={`Heat Risk ${(globalRisk * 100).toFixed(0)}%`}
              color={globalRisk > 0.5 ? "error" : globalRisk > 0.25 ? "warning" : "primary"}
            />
          </Box>
          <Box
            sx={{
              position: "relative",
              borderRadius: 3,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.08)",
              minHeight: 320,
            }}
          >
            <Image
              src="/room.svg"
              alt="Mining room blueprint"
              width={800}
              height={600}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gridTemplateRows: "repeat(2, 1fr)",
                gap: 2,
                p: 4,
              }}
            >
              {slotLabels.map((slot, index) => {
                const miner = miners[index];
                const statusColor: ChipProps["color"] =
                  miner?.status === "Fried"
                    ? "error"
                    : miner?.status === "Cooling Down"
                    ? "warning"
                    : "success";

                return (
                  <Box
                    key={slot}
                    sx={{
                      border: "1px dashed rgba(255,255,255,0.3)",
                      borderRadius: 2,
                      backdropFilter: "blur(4px)",
                      background:
                        "linear-gradient(135deg, rgba(57,255,136,0.08), rgba(91,192,248,0.05))",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      p: 2,
                    }}
                  >
                    <Typography variant="overline">{slot}</Typography>
                    {miner ? (
                      <>
                        <Typography variant="subtitle1">{miner.model}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          Power {miner.power} kW • Cooling {miner.cooling}%
                        </Typography>
                        <Chip
                          label={miner.status}
                          color={statusColor}
                          size="small"
                          sx={{ width: "fit-content" }}
                        />
                      </>
                    ) : (
                      <Typography variant="body2" color="text.secondary">
                        Empty slot — tap + to deploy
                      </Typography>
                    )}
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}

