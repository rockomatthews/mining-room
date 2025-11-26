"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Stack,
  TextField,
  MenuItem,
  Button,
  Divider,
  Box,
} from "@mui/material";
import { useMiningRoomStore } from "@/store/useMiningRoomStore";

const tokens = ["SOL", "MRC", "HASH"] as const;
type Token = (typeof tokens)[number];

export function SwapDesk() {
  const [from, setFrom] = useState<Token>("SOL");
  const [to, setTo] = useState<Token>("MRC");
  const [amount, setAmount] = useState(1);
  const executeSwap = useMiningRoomStore((state) => state.executeSwap);
  const stats = useMiningRoomStore((state) => state.stats);

  const handleSwap = () => {
    if (from === to || amount <= 0) return;
    executeSwap(from, to, amount);
  };

  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Stack spacing={2}>
          <Typography variant="h5">Swap Desk</Typography>
          <Typography variant="body2" color="text.secondary">
            Convert SOL ⇄ MRC ⇄ HASH without external LPs. 50 bps of each trade
            routes into burn + insurance so payouts stay solvent.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <TextField
              select
              fullWidth
              label="From"
              value={from}
              onChange={(e) => setFrom(e.target.value as Token)}
            >
              {tokens.map((token) => (
                <MenuItem key={token} value={token}>
                  {token}
                </MenuItem>
              ))}
            </TextField>
            <TextField
              select
              fullWidth
              label="To"
              value={to}
              onChange={(e) => setTo(e.target.value as Token)}
            >
              {tokens.map((token) => (
                <MenuItem key={token} value={token}>
                  {token}
                </MenuItem>
              ))}
            </TextField>
          </Stack>
          <TextField
            type="number"
            label="Amount"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            inputProps={{ min: 0, step: 0.1 }}
            fullWidth
          />
          <Button variant="contained" color="secondary" onClick={handleSwap}>
            Execute swap
          </Button>
          <Divider />
          <Box>
            <Typography variant="subtitle2" gutterBottom>
              Balances
            </Typography>
            <Stack direction="row" spacing={3} flexWrap="wrap">
              <Typography variant="body2">SOL: {stats.solBalance.toFixed(2)}</Typography>
              <Typography variant="body2">MRC: {stats.mrcBalance.toFixed(0)}</Typography>
              <Typography variant="body2">HASH: {stats.hashBalance.toFixed(0)}</Typography>
            </Stack>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}

