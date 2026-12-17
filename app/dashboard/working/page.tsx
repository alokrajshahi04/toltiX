"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Play, Pause, Clock, Calendar, TrendingUp, Coffee, MessageSquare, Focus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const activityStatuses = [
  { id: "available", label: "Available", icon: Calendar, color: "emerald" },
  { id: "in-a-call", label: "In a Call", icon: MessageSquare, color: "cosmic-teal" },
  { id: "focusing", label: "Focusing", icon: Focus, color: "amber" },
  { id: "away", label: "Away", icon: Coffee, color: "space-400" },
];

type Entry = { id: number; activity: string; seconds: number };
const sessionKey = "tolti:work-log:v1";
const activities = ["focusing", "meeting", "collaboration", "break"];

function readEntries(): Entry[] {
  const raw = JSON.parse(localStorage.getItem(sessionKey) ?? "[]");
  if (!Array.isArray(raw) || !raw.every(row => row && Number.isSafeInteger(row.id) &&
      row.id > 0 && row.id <= 8640000000000000 && activities.includes(row.activity) &&
      Number.isSafeInteger(row.seconds) && row.seconds > 0)) {
    throw new Error("Invalid saved log");
  }
  return raw.slice(0, 200);
}

export default function WorkingPage() {
  const [isTracking, setIsTracking] = useState(false);
  const [currentStatus, setCurrentStatus] = useState("available");
  const [trackingTime, setTrackingTime] = useState(0);
  const [selectedActivity, setSelectedActivity] = useState("focusing");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [notice, setNotice] = useState("");
  const [started, setStarted] = useState(0);

  useEffect(() => {
    function load() {
      try { setEntries(readEntries()); }
      catch { setNotice("Storage unavailable or log unreadable. Nothing was overwritten."); }
    }
    load();
    window.addEventListener("storage", load);
    return () => window.removeEventListener("storage", load);
  }, []);

  useEffect(() => {
    if (!isTracking) return;
    const timer = window.setInterval(() => {
      setTrackingTime(Math.max(0, Math.floor((Date.now() - started) / 1000)));
    }, 250);
    return () => window.clearInterval(timer);
  }, [isTracking, started]);

  function saveSession() {
    const seconds = isTracking ? Math.max(0, Math.floor((Date.now() - started) / 1000)) : trackingTime;
    if (seconds < 1) return;
    setIsTracking(false);
    setTrackingTime(seconds);
    const entry = { id: Date.now(), activity: selectedActivity, seconds };
    try {
      const next = [entry, ...readEntries()].slice(0, 200);
      localStorage.setItem(sessionKey, JSON.stringify(next));
      setEntries(next);
      setTrackingTime(0);
      setNotice("Saved on this device.");
    } catch {
      setNotice("Could not save on this device. Your timer is paused. Try saving again.");
    }
  }

  function clearLog() {
    if (!window.confirm("Remove all saved work sessions on this device?")) return;
    try {
      localStorage.removeItem(sessionKey);
      setEntries([]);
      setNotice("Saved work sessions removed.");
    } catch { setNotice("Could not clear this browser’s storage."); }
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const total = (rows: Entry[]) => rows.reduce((sum, row) => sum + row.seconds, 0);
  const dayKey = (day: Date) => day.toDateString();
  const forDay = (day: Date) => entries.filter(row => dayKey(new Date(row.id)) === dayKey(day));
  const today = forDay(new Date());
  const weeklyData = Array.from({ length: 7 }, (_, index) => {
    const day = new Date();
    day.setDate(day.getDate() - (6 - index));
    return { day: day.toLocaleDateString("en-US", { weekday: "short" }), seconds: total(forDay(day)) };
  });
  const maxSeconds = Math.max(1, ...weeklyData.map(day => day.seconds));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold font-outfit">Working Center</h1>
            <p className="text-space-400">Track your productivity</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main tracking area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Status selector & timer */}
          <Stagger>
            <StaggerItem>
              <Card>
                <CardHeader>
                  <CardTitle>Current Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    {activityStatuses.map((status) => (
                      <button
                        key={status.id}
                        onClick={() => setCurrentStatus(status.id)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
                          currentStatus === status.id
                            ? status.color === "emerald"
                              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/50"
                              : status.color === "cosmic-teal"
                              ? "bg-cosmic-teal/20 text-cosmic-teal border border-cosmic-teal/50"
                              : status.color === "amber"
                              ? "bg-amber-500/20 text-amber-400 border border-amber-500/50"
                              : "bg-space-500/20 text-space-300 border border-space-500/50"
                            : "bg-space-700 text-space-300 hover:bg-space-600"
                        }`}
                      >
                        <status.icon className="w-4 h-4" />
                        {status.label}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          </Stagger>

          {/* Timer */}
          <Reveal direction="up" delay={0.1}>
            <Card className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cosmic-teal/10 via-space-800 to-amber-500/10" />
              <CardContent className="relative py-12 text-center">
                <h2 className="text-lg font-medium text-space-300 mb-2">
                  {isTracking ? "Time Tracking Active" : "Start Time Tracking"}
                </h2>
                
                <p className="text-6xl font-mono font-bold text-cosmic-teal mb-8">
                  {formatTime(trackingTime)}
                </p>

                <div className="flex items-center justify-center gap-4 mb-6">
                  <select
                    disabled={isTracking || trackingTime > 0}
                    aria-label="Session activity"
                    value={selectedActivity}
                    onChange={(e) => setSelectedActivity(e.target.value)}
                    className="px-4 py-2 bg-space-700 border border-space-600 rounded-lg text-white"
                  >
                    <option value="focusing">Focusing</option>
                    <option value="meeting">Meeting</option>
                    <option value="collaboration">Collaboration</option>
                    <option value="break">Break</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Button size="lg" variant={isTracking ? "secondary" : "primary"}
                    onClick={() => {
                      if (!isTracking) {
                        setNotice("");
                        setStarted(Date.now() - trackingTime * 1000);
                      } else {
                        setTrackingTime(Math.max(0, Math.floor((Date.now() - started) / 1000)));
                      }
                      setIsTracking(!isTracking);
                    }}>
                    {isTracking ? <Pause className="w-5 h-5 mr-2" /> : <Play className="w-5 h-5 mr-2" />}
                    {isTracking ? "Pause" : trackingTime ? "Resume" : "Start Tracking"}
                  </Button>
                  {(isTracking || trackingTime > 0) && (
                    <Button size="lg" disabled={!trackingTime} onClick={saveSession}>Stop & Save</Button>
                  )}
                </div>
                <p className="mt-5 text-sm text-space-300">Save before leaving this screen. The last 200 sessions are stored here, grouped by the day you save.</p>
                <p className="mt-2 text-sm text-cosmic-teal" role="status">{notice}</p>
              </CardContent>
            </Card>
          </Reveal>

          {/* Weekly chart */}
          <Reveal direction="up" delay={0.2}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-cosmic-teal" />
                  Last 7 days
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between h-48 gap-2">
                  {weeklyData.map((day, index) => (
                    <div key={day.day} className="flex-1 flex flex-col items-center justify-end h-full min-w-0">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${(day.seconds / maxSeconds) * 100}%` }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="w-full bg-gradient-to-t from-cosmic-teal to-cosmic-tealLight rounded-t-lg relative group"
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-space-700 px-2 py-1 rounded text-xs">
                          {day.seconds ? Math.ceil(day.seconds / 60) + "m" : ""}
                        </div>
                      </motion.div>
                      <span className="text-xs text-space-400 mt-2">{day.day}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-space-700">
                  <span className="text-space-400">Total over 7 days</span>
                  <span className="font-mono font-bold text-cosmic-teal">{formatTime(weeklyData.reduce((sum, item) => sum + item.seconds, 0))}</span>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Today's summary */}
          <Reveal direction="up" delay={0.1}>
            <Card>
              <CardHeader>
                <CardTitle>Today's Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Total Time</span>
                  <span className="font-mono text-cosmic-teal">{formatTime(total(today))}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Focus Time</span>
                  <span className="font-mono">{formatTime(total(today.filter(row => row.activity === "focusing")))}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Meetings</span>
                  <span className="font-mono">{formatTime(total(today.filter(row => row.activity === "meeting")))}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Sessions</span>
                  <span className="font-mono">{today.length}</span>
                </div>
              </CardContent>
            </Card>
          </Reveal>

          {/* Recent entries */}
          <Reveal direction="up" delay={0.2}>
            <Card>
              <CardHeader>
                <CardTitle>Recent Entries</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {!entries.length && <p className="text-sm text-space-300">No sessions saved yet.</p>}
                {entries.length > 0 && <Button variant="secondary" size="sm" onClick={clearLog}>Clear saved log</Button>}
                {entries.slice(0, 10).map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-space-700/50 transition-colors"
                  >
                    <div>
                      <p className="font-medium text-sm capitalize">{entry.activity}</p>
                      <p className="text-xs text-space-400">{new Date(entry.id).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm text-cosmic-teal">
                        {formatTime(entry.seconds)}
                      </p>
                      <p className="text-xs text-space-400">{new Date(entry.id).toLocaleTimeString()}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </Reveal>

          {/* Focus rooms */}
          <Reveal direction="up" delay={0.3}>
            <Card>
              <CardHeader>
                <CardTitle>Focus Rooms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg bg-space-700/50">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium">Deep Work</h4>
                    <Badge variant="success" size="sm">3 online</Badge>
                  </div>
                  <p className="text-xs text-space-400">Quiet space for focused work</p>
                </div>
                <div className="p-3 rounded-lg bg-space-700/50">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="font-medium">Pomodoro Session</h4>
                    <Badge variant="info" size="sm">1 online</Badge>
                  </div>
                  <p className="text-xs text-space-400">25 min focus, 5 min break</p>
                </div>
                <Link href="/dashboard/office/focus">
                  <Button variant="secondary" size="sm" className="w-full mt-2">
                    Join Focus Room
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
