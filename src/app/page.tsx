"use client";

import Link from "next/link";
import {
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import Grid from "@mui/material/Grid2";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import BoltIcon from "@mui/icons-material/Bolt";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import CurrencyExchangeIcon from "@mui/icons-material/CurrencyExchange";
import { RoomView } from "@/components/RoomView";
import { ControlPanel } from "@/components/ControlPanel";
import { SwapDesk } from "@/components/SwapDesk";
import { TreasuryDashboard } from "@/components/TreasuryDashboard";
import { useMiningRoomStore } from "@/store/useMiningRoomStore";
import { WalletButton } from "@/components/WalletButton";

export default function Home() {
  const stats = useMiningRoomStore((state) => state.stats);

  return (
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Stack spacing={5}>
        <Box
          sx={{
            borderRadius: 4,
            p: { xs: 4, md: 6 },
            border: "1px solid rgba(255,255,255,0.08)",
            background:
              "linear-gradient(135deg, rgba(57,255,136,0.18), rgba(91,192,248,0.1))",
          }}
        >
          <Stack spacing={3}>
            <Chip
              label="Solana-native mining management"
              color="secondary"
              sx={{ width: "fit-content" }}
            />
            <Typography variant="h3">
              Mining Room Console · Deploy miners, balance MRC/HASH, dodge the heat.
            </Typography>
            <Typography variant="body1" color="text.secondary" maxWidth={640}>
              Jump into a simulated mining suite where every SOL deposit feeds the
              treasury, HASH stays pegged to $1, and overclock gambles feel like a
              Solana Game Derby win streak (with way better EV).
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center">
              <WalletButton />
              <Button
                component={Link}
                href="https://solana.com"
                target="_blank"
                rel="noreferrer"
                startIcon={<RocketLaunchIcon />}
                color="secondary"
                variant="outlined"
              >
                View docs draft
              </Button>
            </Stack>
            <Grid container spacing={2}>
              {[
                { label: "HASH Cover", value: `${(stats.coverRatio * 100).toFixed(0)}%` },
                { label: "Insurance", value: `${(stats.insuranceReserve * 100).toFixed(0)}%` },
                { label: "Heat Risk", value: `${(stats.heatRisk * 100).toFixed(0)}%` },
              ].map((metric) => (
                <Grid xs={12} sm={4} key={metric.label}>
                  <Stack spacing={0.5}>
                    <Typography variant="overline">{metric.label}</Typography>
                    <Typography variant="h5">{metric.value}</Typography>
                  </Stack>
                </Grid>
              ))}
            </Grid>
          </Stack>
        </Box>

        <Grid container spacing={3}>
          <Grid xs={12} md={7}>
            <RoomView />
          </Grid>
          <Grid xs={12} md={5}>
            <ControlPanel />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid xs={12} md={6}>
            <SwapDesk />
          </Grid>
          <Grid xs={12} md={6}>
            <TreasuryDashboard />
          </Grid>
        </Grid>

        <Divider />

        <Grid container spacing={3}>
          {[
            {
              title: "Overclock with intent",
              icon: <BoltIcon color="primary" />,
              copy:
                "Risk boosts payout weight but can fry miners. Cooling + insurance keeps the EV positive.",
            },
            {
              title: "Cooling + insurance",
              icon: <WaterDropIcon color="secondary" />,
              copy:
                "Route miners to the cooling loop or set auto-insurance to avoid catastrophic losses.",
            },
            {
              title: "Swap instantly",
              icon: <CurrencyExchangeIcon color="info" />,
              copy:
                "In-app SOL ⇄ MRC ⇄ HASH swaps charge 50 bps that recycle back into burn + insurance.",
            },
          ].map((card) => (
            <Grid xs={12} md={4} key={card.title}>
              <Box
                sx={{
                  p: 3,
                  borderRadius: 3,
                  border: "1px solid rgba(255,255,255,0.08)",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 1.5,
                }}
              >
                {card.icon}
                <Typography variant="h6">{card.title}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {card.copy}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Stack>
    </Container>
  );
}
