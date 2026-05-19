import { useEffect, useMemo, useState } from "react";
import {
  Activity,
  Cpu,
  Mic,
  Radar,
  Scan,
  Shield,
  Terminal,
  Wifi,
  BrainCircuit,
} from "lucide-react";

const metrics = [
  { label: "CPU", value: 62 },
  { label: "MEMORY", value: 78 },
  { label: "NETWORK", value: 91 },
  { label: "GPU", value: 84 },
];

// =========================
// REALTIME SYSTEM CONFIG
// =========================

// =========================
// REALTIME ENGINE
// =========================

const WEBSOCKET_URL = 'wss://echo.websocket.events';

const API_ENDPOINTS = {
  weather: "https://api.openweathermap.org/data/2.5/weather",
  search: "https://api.duckduckgo.com/",
};

const logs = [
  "Processing neural request...",
  "Analyzing tactical systems...",
  "Quantum link synchronized.",
  "Biometric scan complete.",
  "Defense grid operational.",
];

const statuses = ["LISTENING", "THINKING", "ANALYZING", "CONNECTED"];

// =====================================================
// DEPLOYMENT READY JARVIS AI HUD SYSTEM
// =====================================================
// FRAMEWORK: React / Next.js Compatible
// DEPLOYMENT: Vercel / Netlify / Firebase
// REALTIME: WebSocket + GPS + Camera + Simulation
// =====================================================

export default function JarvisMotionAnimation() {
  const [time, setTime] = useState("");
  const [statusIndex, setStatusIndex] = useState(0);
  const [gps, setGps] = useState({
    lat: null,
    lon: null,
    city: 'LOCATING...',
  });

  const [scanState, setScanState] = useState('IDLE');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [socketStatus, setSocketStatus] = useState('DISCONNECTED');
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [streamData, setStreamData] = useState('INITIALIZING...');
  const [simulationMode, setSimulationMode] = useState(true);
  const [threatLevel, setThreatLevel] = useState('LOW');
  const [detectedObjects, setDetectedObjects] = useState([]);

  useEffect(() => {
    const clock = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    const stateCycle = setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % statuses.length);
    }, 4000);

    return () => {
      clearInterval(clock);
      clearInterval(stateCycle);
    };
  }, []);

  // =========================
  // REALTIME GPS TRACKING
  // =========================

  useEffect(() => {
    if (!navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        setGps({
          lat: latitude.toFixed(5),
          lon: longitude.toFixed(5),
          city: 'TRACKING ACTIVE',
        });
      },
      (error) => console.error(error),
      {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 5000,
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // =========================
  // REALTIME SCAN ENGINE
  // =========================

  useEffect(() => {
    const scanner = setInterval(() => {
      const states = [
        'SCANNING ENVIRONMENT',
        'ANALYZING SIGNALS',
        'TRACKING OBJECTS',
        'NEURAL DETECTION ACTIVE',
      ];

      const random = Math.floor(Math.random() * states.length);
      setScanState(states[random]);
    }, 2500);

    return () => clearInterval(scanner);
  }, []);

  // =========================
  // SEARCH ENGINE
  // =========================

  const runSearch = async () => {
    if (!searchQuery) return;

    try {
      const response = await fetch(
        `https://api.duckduckgo.com/?q=${searchQuery}&format=json`
      );

      const data = await response.json();
      setSearchResults(data.RelatedTopics?.slice(0, 5) || []);
    } catch (err) {
      console.error(err);
    }
  };

  // =========================
  // WEBSOCKET REALTIME ENGINE
  // =========================

  useEffect(() => {
    const socket = new WebSocket(WEBSOCKET_URL);

    socket.onopen = () => {
      setSocketStatus('CONNECTED');
      socket.send('JARVIS realtime link established');
    };

    socket.onmessage = (event) => {
      setStreamData(event.data);
    };

    socket.onerror = () => {
      setSocketStatus('ERROR');
    };

    socket.onclose = () => {
      setSocketStatus('DISCONNECTED');
    };

    return () => socket.close();
  }, []);

  // =========================
  // CAMERA / REALTIME SCAN
  // =========================

  const enableCamera = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: false,
      });

      setCameraEnabled(true);
      setScanState('VISION AI ACTIVE');
    } catch (err) {
      console.error(err);
      setCameraEnabled(false);
    }
  };

  // =========================
  // AI REALTIME SIMULATION
  // =========================

  useEffect(() => {
    if (!simulationMode) return;

    const simulation = setInterval(() => {
      const threats = ['LOW', 'MEDIUM', 'HIGH'];
      const objects = [
        'HUMAN DETECTED',
        'VEHICLE TRACKED',
        'MOTION DETECTED',
        'SIGNAL FOUND',
        'DRONE IDENTIFIED',
      ];

      const randomThreat =
        threats[Math.floor(Math.random() * threats.length)];

      const randomObjects = Array.from({ length: 3 }, () => {
        return objects[Math.floor(Math.random() * objects.length)];
      });

      setThreatLevel(randomThreat);
      setDetectedObjects(randomObjects);

      setStreamData(
        `SCAN_${Math.floor(Math.random() * 9999)} ACTIVE`
      );
    }, 2200);

    return () => clearInterval(simulation);
  }, [simulationMode]);

  const bars = useMemo(
    () => [55, 85, 60, 100, 75, 95, 65, 88],
    []
  );

  return (
    <div
      data-testid="jarvis-root"
      className="relative min-h-screen overflow-hidden bg-[#050508] text-white"
      style={{
        backgroundImage:
          "radial-gradient(circle at center, rgba(0,240,255,0.08) 0%, transparent 45%), linear-gradient(to bottom, #050508, #090b10)",
      }}
    >
      <div className="absolute inset-0 bg-black/50" />

      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,240,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.08) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            animation: "gridPulse 8s ease-in-out infinite",
          }}
        />
      </div>

      <div
        data-testid="scanner-beam"
        className="pointer-events-none absolute left-0 right-0 h-32"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,240,255,0), rgba(0,240,255,0.18), rgba(0,240,255,0))",
          animation: "scannerSweep 3s linear infinite",
          mixBlendMode: "screen",
        }}
      />

      <header className="relative z-20 flex items-center justify-between border-b border-cyan-400/10 px-8 py-5 backdrop-blur-xl">
        <div>
          <h1 className="font-['Unbounded'] text-2xl uppercase tracking-[0.25em] text-cyan-300">
            J.A.R.V.I.S OS
          </h1>
          <p className="mt-1 font-mono text-xs tracking-[0.3em] text-cyan-100/60">
            TERMINAL LUXE AI CORE
          </p>
        </div>

        <div className="flex items-center gap-6 font-mono text-sm text-cyan-100">
          <div className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-cyan-300">
            WS: {socketStatus}
          </div>
          <div className="flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <Wifi size={16} className="text-cyan-300" />
            CONNECTED
          </div>

          <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2">
            {time}
          </div>
        </div>
      </header>

      <div className="relative z-20 flex items-center justify-center px-6 pt-6">
        <button
          onClick={() => setSimulationMode((prev) => !prev)}
          className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-6 py-3 font-mono text-sm tracking-[0.2em] text-cyan-200 transition hover:scale-105 hover:bg-cyan-400/20"
        >
          {simulationMode ? 'SIMULATION ACTIVE' : 'START SIMULATION'}
        </button>
      </div>

      <main className="relative z-10 grid grid-cols-1 gap-6 p-6 md:grid-cols-3 lg:grid-cols-4">
        <section
          data-testid="system-panel"
          className="rounded-2xl border border-cyan-400/20 bg-[rgba(10,12,16,0.65)] p-6 backdrop-blur-xl"
          style={{
            boxShadow: "0 0 30px rgba(0,240,255,0.08)",
            animation: "panelEntrance 0.6s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">
                System Status
              </p>
              <h2 className="mt-2 font-['Unbounded'] text-xl uppercase text-white">
                Core Metrics
              </h2>
            </div>

            <Cpu className="text-cyan-300" />
          </div>

          <div className="mt-8 space-y-5">
            {metrics.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between font-mono text-sm text-white">
                  <span>{item.label}</span>
                  <span>{item.value}%</span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-cyan-400"
                    style={{
                      width: `${item.value}%`,
                      animation: "dataPulse 2s ease-in-out infinite",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section
          data-testid="voice-core"
          className="relative col-span-1 flex min-h-[520px] items-center justify-center rounded-3xl border border-cyan-400/20 bg-[rgba(10,12,16,0.65)] backdrop-blur-xl md:col-span-2"
          style={{
            boxShadow: "0 0 50px rgba(0,240,255,0.12)",
            animation: "panelEntrance 0.8s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <div
            className="absolute h-[360px] w-[360px] rounded-full border border-cyan-400/20"
            style={{ animation: "rotateClockwise 12s linear infinite" }}
          />

          <div
            className="absolute h-[280px] w-[280px] rounded-full border border-cyan-300/30"
            style={{ animation: "rotateCounter 8s linear infinite" }}
          />

          <div
            className="absolute h-[220px] w-[220px] rounded-full border border-cyan-400/40"
            style={{ animation: "pulseRing 2s ease-out infinite" }}
          />

          <div
            className="absolute h-[180px] w-[180px] rounded-full border border-cyan-400/50"
            style={{ animation: "pulseRing 2s ease-out infinite 1s" }}
          />

          <div
            className="relative flex h-44 w-44 items-center justify-center rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(0,240,255,0.95) 0%, rgba(0,240,255,0.35) 45%, transparent 70%)",
              animation: "corePulse 1.5s ease-in-out infinite",
              boxShadow: "0 0 60px rgba(0,240,255,0.45)",
            }}
          >
            <BrainCircuit className="text-cyan-100" size={60} />
          </div>

          <div className="absolute bottom-12 text-center">
            <p className="font-mono text-sm uppercase tracking-[0.4em] text-cyan-300">
              {statuses[statusIndex]}
            </p>

            <p
              className="mt-3 font-mono text-white"
              style={{ animation: "typewriter 4s steps(40) infinite" }}
            >
              Awaiting voice command...
            </p>
          </div>
        </section>

        <section
          data-testid="ai-log-panel"
          className="rounded-2xl border border-cyan-400/20 bg-[rgba(10,12,16,0.65)] p-6 backdrop-blur-xl"
          style={{
            boxShadow: "0 0 30px rgba(0,240,255,0.08)",
            animation: "panelEntrance 1s cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">
                AI Response
              </p>

              <h2 className="mt-2 font-['Unbounded'] text-xl uppercase text-white">
                Neural Logs
              </h2>
            </div>

            <Terminal className="text-cyan-300" />
          </div>

          <div className="mt-8 space-y-4 font-mono text-sm text-cyan-100">
            {logs.map((line, index) => (
              <div
                key={line}
                className="overflow-hidden whitespace-nowrap border-r border-cyan-300"
                style={{
                  animation: `typing 4s steps(40) infinite ${index * 0.3}s`,
                }}
              >
                {line}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-cyan-400/20 bg-[rgba(10,12,16,0.65)] p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">
                Security
              </p>
              <h2 className="mt-2 font-['Unbounded'] text-lg uppercase text-white">
                Defense Grid
              </h2>
            </div>
            <Shield className="text-cyan-300" />
          </div>

          <div className="mt-6 space-y-4">
            {[
              "Firewall Active",
              "Threat Scan Complete",
              "Biometric Access Enabled",
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-4 font-mono text-sm text-cyan-100"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-cyan-400/20 bg-[rgba(10,12,16,0.65)] p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">
                Network
              </p>
              <h2 className="mt-2 font-['Unbounded'] text-lg uppercase text-white">
                Data Streams
              </h2>
            </div>
            <Activity className="text-cyan-300" />
          </div>

          <div className="mt-8 flex items-end gap-2">
            {bars.map((height, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-full bg-cyan-400"
                style={{
                  height: `${height}px`,
                  opacity: 0.8,
                  animation: `dataPulse ${1 + index * 0.2}s ease-in-out infinite`,
                }}
              />
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-cyan-400/20 bg-[rgba(10,12,16,0.65)] p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">
                Voice AI
              </p>
              <h2 className="mt-2 font-['Unbounded'] text-lg uppercase text-white">
                Assistant State
              </h2>
            </div>

            <Mic className="text-cyan-300" />
          </div>

          <div className="mt-8 flex items-center justify-center">
            <div
              className="flex h-28 w-28 items-center justify-center rounded-full border border-cyan-400/40"
              style={{
                animation: "corePulse 1.8s ease-in-out infinite",
                boxShadow: "0 0 30px rgba(0,240,255,0.2)",
              }}
            >
              <Mic className="text-cyan-300" size={38} />
            </div>
          </div>

          <p className="mt-6 text-center font-mono text-sm tracking-[0.3em] text-cyan-100">
            {statuses[statusIndex]}
          </p>
        </section>

        <section className="rounded-2xl border border-cyan-400/20 bg-[rgba(10,12,16,0.65)] p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">
                Diagnostics
              </p>
              <h2 className="mt-2 font-['Unbounded'] text-lg uppercase text-white">
                Live Scan
              </h2>
            </div>

            <Scan className="text-cyan-300" />
          </div>

          <div className="relative mt-8 h-44 overflow-hidden rounded-2xl border border-cyan-400/10 bg-black/40">
            <div
              className="absolute inset-x-0 h-12"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(0,240,255,0), rgba(0,240,255,0.25), rgba(0,240,255,0))",
                animation: "scannerSweep 2.5s linear infinite",
              }}
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative h-24 w-24 rounded-full border border-cyan-300/30">
                <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-cyan-400/30" />
                <div className="absolute top-1/2 h-px w-full -translate-y-1/2 bg-cyan-400/30" />
                <Radar className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-cyan-300" />
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-cyan-400/20 bg-[rgba(10,12,16,0.65)] p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">
                GPS SYSTEM
              </p>

              <h2 className="mt-2 font-['Unbounded'] text-lg uppercase text-white">
                Live Tracking
              </h2>
            </div>

            <Radar className="text-cyan-300" />
          </div>

          <div className="mt-8 space-y-4 font-mono text-sm text-cyan-100">
            <div className="rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-4">
              LATITUDE: {gps.lat || '--'}
            </div>

            <div className="rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-4">
              LONGITUDE: {gps.lon || '--'}
            </div>

            <div className="rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-4 text-cyan-300">
              {gps.city}
            </div>
          </div>
        </section>

        <section className="col-span-1 rounded-2xl border border-cyan-400/20 bg-[rgba(10,12,16,0.65)] p-6 backdrop-blur-xl md:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">
                SEARCH ENGINE
              </p>

              <h2 className="mt-2 font-['Unbounded'] text-lg uppercase text-white">
                Neural Web Search
              </h2>
            </div>

            <Terminal className="text-cyan-300" />
          </div>

          <div className="mt-6 flex gap-3">
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search anything..."
              className="flex-1 rounded-xl border border-cyan-400/20 bg-black/40 px-4 py-3 font-mono text-sm text-cyan-100 outline-none"
            />

            <button
              onClick={runSearch}
              className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-5 py-3 font-mono text-sm text-cyan-200 transition hover:scale-105 hover:bg-cyan-400/20"
            >
              SEARCH
            </button>
          </div>

          <div className="mt-6 space-y-3">
            {searchResults.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-4"
              >
                <p className="font-mono text-sm text-cyan-100">
                  {item.Text || 'No data available'}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-cyan-400/20 bg-[rgba(10,12,16,0.65)] p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-300">
                LIVE SCAN
              </p>

              <h2 className="mt-2 font-['Unbounded'] text-lg uppercase text-white">
                Scan Engine
              </h2>
            </div>

            <Scan className="text-cyan-300" />
          </div>

          <div className="mt-8 flex items-center justify-center">
            <div
              className="flex h-32 w-32 items-center justify-center rounded-full border border-cyan-400/30"
              style={{
                animation: 'rotateClockwise 8s linear infinite',
                boxShadow: '0 0 30px rgba(0,240,255,0.2)',
              }}
            >
              <Radar className="text-cyan-300" size={42} />
            </div>
          </div>

          <p className="mt-6 text-center font-mono text-sm tracking-[0.2em] text-cyan-100">
            {scanState}
          </p>

          <button
            onClick={enableCamera}
            className="mt-6 w-full rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 font-mono text-sm text-cyan-200 transition hover:scale-[1.02] hover:bg-cyan-400/20"
          >
            {cameraEnabled ? 'CAMERA ACTIVE' : 'ENABLE CAMERA'}
          </button>

          <div className="mt-4 rounded-xl border border-cyan-400/10 bg-black/30 p-4 font-mono text-xs text-cyan-300">
            STREAM: {streamData}
          </div>

          <div className="mt-4 rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              Threat Level
            </p>

            <h3 className="mt-2 font-['Unbounded'] text-xl text-white">
              {threatLevel}
            </h3>
          </div>

          <div className="mt-4 space-y-2">
            {detectedObjects.map((object, index) => (
              <div
                key={index}
                className="rounded-lg border border-cyan-400/10 bg-cyan-400/5 p-3 font-mono text-xs text-cyan-100"
              >
                {object}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* ===================================================== */}
      {/* WEBSITE DEPLOYMENT INFO */}
      {/* ===================================================== */}

      <div className="relative z-20 px-6 pb-10">
        <div className="rounded-2xl border border-cyan-400/20 bg-[rgba(10,12,16,0.65)] p-6 backdrop-blur-xl">
          <h2 className="font-['Unbounded'] text-xl uppercase tracking-[0.2em] text-cyan-300">
            WEBSITE DEPLOYMENT
          </h2>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                Framework
              </p>
              <p className="mt-2 font-mono text-sm text-cyan-100">
                Next.js + Tailwind CSS
              </p>
            </div>

            <div className="rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                Hosting
              </p>
              <p className="mt-2 font-mono text-sm text-cyan-100">
                Vercel Realtime Edge Hosting
              </p>
            </div>

            <div className="rounded-xl border border-cyan-400/10 bg-cyan-400/5 p-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                Features
              </p>
              <p className="mt-2 font-mono text-sm text-cyan-100">
                GPS + Vision + WebSocket + AI HUD
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-cyan-400/10 bg-black/40 p-4 font-mono text-xs text-cyan-300">
            DEPLOY COMMANDS:
            <br />
            npm install
            <br />
            npm run dev
            <br />
            vercel deploy
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes corePulse {
          0%,
          100% {
            transform: scale(1);
            filter: brightness(1);
          }
          50% {
            transform: scale(1.08);
            filter: brightness(1.4);
          }
        }

        @keyframes rotateClockwise {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes rotateCounter {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        @keyframes scannerSweep {
          0% {
            top: -10%;
          }
          100% {
            top: 110%;
          }
        }

        @keyframes pulseRing {
          0% {
            transform: scale(0.7);
            opacity: 0.8;
          }
          100% {
            transform: scale(1.4);
            opacity: 0;
          }
        }

        @keyframes panelEntrance {
          from {
            opacity: 0;
            transform: translateY(30px);
            filter: blur(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0px);
          }
        }

        @keyframes dataPulse {
          0%,
          100% {
            opacity: 0.7;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes gridPulse {
          0%,
          100% {
            opacity: 0.08;
          }
          50% {
            opacity: 0.16;
          }
        }

        @keyframes typing {
          0% {
            width: 0;
          }
          50% {
            width: 100%;
          }
          100% {
            width: 100%;
          }
        }

        @keyframes typewriter {
          0% {
            opacity: 0.4;
          }
          50% {
            opacity: 1;
          }
          100% {
            opacity: 0.4;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}
