"use client";

import {
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  LinearProgress,
  Box,
  Chip,
} from "@mui/material";
import { useMiningRoomStore } from "@/store/useMiningRoomStore";

export function ControlPanel() {
  const miners = useMiningRoomStore((state) => state.miners);
  const lastEvent = useMiningRoomStore((state) => state.lastEvent);
  const overclock = useMiningRoomStore((state) => state.overclockMiner);
  const cooldown = useMiningRoomStore((state) => state.simulateCooldown);
  const upgradeCooling = useMiningRoomStore((state) => state.upgradeCooling);

  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Stack spacing={2}>
          <Typography variant="h5">Control Panel</Typography>
          <Typography variant="body2" color="text.secondary">
            Push miners into the red to chase higher HASH output, or cool them off to
            protect capital. Riskier settings mimic Solana Game Derby odds but with
            higher expected yield.
          </Typography>
          <Stack spacing={2}>
            {miners.map((miner) => (
              <Box
                key={miner.id}
                sx={{
                  p: 2,
                  borderRadius: 2,
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Stack>
                    <Typography variant="subtitle1">
                      #{miner.id} • {miner.model}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Power {miner.power} kW · Cooling {miner.cooling}%
                    </Typography>
                  </Stack>
                  <Chip
                    label={`Risk ${(miner.risk * 100).toFixed(0)}%`}
                    color={miner.risk > 0.6 ? "error" : miner.risk > 0.3 ? "warning" : "primary"}
                  />
                </Stack>
                <LinearProgress
                  sx={{ mt: 2, height: 8, borderRadius: 4 }}
                  variant="determinate"
                  value={Math.min(miner.power * 2.3, 100)}
                />
                <Stack direction="row" spacing={1.5} mt={2} flexWrap="wrap">
                  <Button
                    variant="contained"
                    color="primary"
                    onClick={() => overclock(miner.id)}
                  >
                    Overclock
                  </Button>
                  <Button
                    variant="outlined"
                    color="secondary"
                    onClick={() => upgradeCooling(miner.id)}
                  >
                    Upgrade Cooling
                  </Button>
                  <Button onClick={() => cooldown(miner.id)}>Route to Cooling Loop</Button>
                </Stack>
              </Box>
            ))}
          </Stack>
          {lastEvent && (
            <Chip
              variant="outlined"
              color="secondary"
              label={lastEvent}
              sx={{ alignSelf: "flex-start" }}
            />
          )}
        </Stack>
      </CardContent>
    </Card>
  );
}

