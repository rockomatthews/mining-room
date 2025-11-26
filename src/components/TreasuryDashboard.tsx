"use client";

import {
  Card,
  CardContent,
  Typography,
  Stack,
  LinearProgress,
  Chip,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import { useMiningRoomStore } from "@/store/useMiningRoomStore";

export function TreasuryDashboard() {
  const stats = useMiningRoomStore((state) => state.stats);

  const statBlocks = [
    {
      label: "Cover Ratio",
      value: `${(stats.coverRatio * 100).toFixed(0)}%`,
      progress: Math.min(stats.coverRatio / 1.3, 1) * 100,
      caption: "Target 120%+ for aggressive emissions.",
    },
    {
      label: "Insurance Buffer",
      value: `${(stats.insuranceReserve * 100).toFixed(0)}%`,
      progress: stats.insuranceReserve * 100,
      caption: "Backstops HASH peg + hardware burns.",
    },
    {
      label: "Emission Window",
      value: `${(stats.emissionsWindow * 100).toFixed(0)}%`,
      progress: stats.emissionsWindow * 100,
      caption: "Resets every 24h. Higher = faster claims.",
    },
  ];

  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Stack spacing={2}>
          <Typography variant="h5">Treasury Dashboard</Typography>
          <Typography variant="body2" color="text.secondary">
            Track liquidity health before launching bigger drops. HASH stays stable
            so long as cover ratio &gt; 1.1 and insurance buffer remains funded.
          </Typography>
          <Grid container spacing={2}>
            {statBlocks.map((stat) => (
              <Grid xs={12} md={4} key={stat.label}>
                <Stack spacing={1.5}>
                  <Typography variant="subtitle2" color="text.secondary">
                    {stat.label}
                  </Typography>
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Typography variant="h4">{stat.value}</Typography>
                    {stat.label === "Cover Ratio" && stats.coverRatio < 1.1 && (
                      <Chip color="warning" size="small" label="Throttle" />
                    )}
                  </Stack>
                  <LinearProgress
                    variant="determinate"
                    value={stat.progress}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    {stat.caption}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Stack>
      </CardContent>
    </Card>
  );
}

