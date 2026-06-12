#!/bin/bash

echo "=== Pokédex Microfrontends ==="
echo ""
echo "Starting all applications..."
echo ""

# Build and start MF1 (port 3001)
echo "[MF1] Building & starting on http://localhost:3001..."
cd mfe-detail
npm run build 2>/dev/null
npm run preview -- --port 3001 &
MF1_PID=$!
cd ..

# Build and start MF2 (port 3002)
echo "[MF2] Building & starting on http://localhost:3002..."
cd mfe-history
npm run build 2>/dev/null
npm run preview -- --port 3002 &
MF2_PID=$!
cd ..

# Wait for remotes to be ready
sleep 2

# Start Shell (port 3000)
echo "[Shell] Starting on http://localhost:3000..."
cd shell
npm run dev -- --port 3000 &
SHELL_PID=$!
cd ..

echo ""
echo "=== All applications running ==="
echo "  Shell:    http://localhost:3000"
echo "  MF1 (Detail): http://localhost:3001"
echo "  MF2 (History): http://localhost:3002"
echo ""
echo "Press Ctrl+C to stop all services"

trap "kill $MF1_PID $MF2_PID $SHELL_PID 2>/dev/null; exit 0" SIGINT SIGTERM

wait
