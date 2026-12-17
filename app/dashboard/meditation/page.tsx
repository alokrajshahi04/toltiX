"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Play, Pause, Volume2, Wind, Brain, Moon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";

const wellnessRooms = [
  {
    id: "4",
    name: "Zen Garden",
    description: "A shaded corner for a quiet break",
    type: "meditation",
    users: 3,
    maxUsers: 15,
    ambient: "forest",
  },
  {
    id: "ocean",
    name: "Ocean Waves",
    description: "Take a break by an imaginary coastline",
    type: "meditation",
    users: 2,
    maxUsers: 15,
    ambient: "ocean",
  },
  {
    id: "focus",
    name: "Focus Room",
    description: "Quiet space for deep work",
    type: "focus",
    users: 5,
    maxUsers: 20,
    ambient: "silence",
  },
  {
    id: "breathing",
    name: "Breathing Lab",
    description: "Guided breathing exercises",
    type: "breathing",
    users: 1,
    maxUsers: 10,
    ambient: "white-noise",
  },
];

const ambientSounds = [
  { id: "forest", name: "Forest", icon: "🌲" },
  { id: "ocean", name: "Ocean", icon: "🌊" },
  { id: "rain", name: "Rain", icon: "🌧️" },
  { id: "fire", name: "Fireplace", icon: "🔥" },
  { id: "wind", name: "Wind", icon: "💨" },
];

export default function MeditationPage() {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [selectedSound, setSelectedSound] = useState("forest");
  const [isPlaying, setIsPlaying] = useState(false);
  const [sessionTime, setSessionTime] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const started = Date.now();
    const initial = sessionTime;
    const update = () => setSessionTime(initial + Math.floor((Date.now() - started) / 1000));
    const timer = window.setInterval(update, 250);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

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
            <h1 className="text-2xl font-bold font-outfit">Meditation Center</h1>
            <p className="text-space-400">Find your peace and focus</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main meditation area */}
        <div className="lg:col-span-2 space-y-6">
          <Reveal>
            <Card className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cosmic-purple/20 via-space-800 to-cosmic-teal/20" />
              <CardContent className="relative py-16 text-center">
                {/* Breathing visualization */}
                <div className="mb-8">
                  <div className="transition-transform duration-1000 motion-reduce:transition-none" style={{transform: "scale(" + (0.8 + 0.05 * Math.min(sessionTime % 8, 8 - sessionTime % 8)) + ")"}}>
                    <div className="w-40 h-40 mx-auto rounded-full bg-gradient-to-br from-cosmic-purple to-cosmic-teal flex items-center justify-center">
                      <div className="w-32 h-32 rounded-full bg-space-800/50 flex items-center justify-center">
                        <span className="text-5xl">{ambientSounds.find(sound => sound.id === selectedSound)?.icon}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <h2 className="text-2xl font-bold font-outfit mb-2">
                  {!isSessionActive ? "Ready to Begin?" : !isPlaying ? "Paused" : sessionTime % 8 < 4 ? "Breathe in" : "Breathe out"}
                </h2>
                <p className="text-space-400 mb-8">
                  {isSessionActive
                    ? "Inhale deeply through your nose, exhale slowly"
                    : "Start a wellness session to improve focus and reduce stress"}
                </p>

                {/* Timer */}
                {isSessionActive && (
                  <div className="mb-8">
                    <p className="text-4xl font-mono font-bold text-cosmic-teal">
                      {formatTime(sessionTime)}
                    </p>
                  </div>
                )}

                {/* Controls */}
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {!isSessionActive ? (
                    <Button
                      size="lg"
                      onClick={() => {
                        setIsSessionActive(true);
                        setIsPlaying(true);
                      }}
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Start Session
                    </Button>
                  ) : (
                    <>
                      <Button
                        size="lg"
                        variant="secondary"
                        onClick={() => setIsPlaying(!isPlaying)}
                      >
                        {isPlaying ? (
                          <Pause className="w-5 h-5 mr-2" />
                        ) : (
                          <Play className="w-5 h-5 mr-2" />
                        )}
                        {isPlaying ? "Pause" : "Resume"}
                      </Button>
                      <Button
                        size="lg"
                        variant="danger"
                        onClick={() => {
                          setIsSessionActive(false);
                          setIsPlaying(false);
                          setSessionTime(0);
                        }}
                      >
                        End Session
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </Reveal>

          {/* Ambient sounds */}
          <Reveal direction="up" delay={0.2}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Volume2 className="w-5 h-5 text-cosmic-teal" />
                  Visual cues · silent
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-3">
                  {ambientSounds.map((sound) => (
                    <button
                      key={sound.id}
                      aria-pressed={selectedSound === sound.id}
                      onClick={() => setSelectedSound(sound.id)}
                      className={`px-4 py-2 rounded-full transition-all ${
                        selectedSound === sound.id
                          ? "bg-cosmic-teal text-white"
                          : "bg-space-700 text-space-300 hover:bg-space-600"
                      }`}
                    >
                      <span className="mr-2">{sound.icon}</span>
                      {sound.name}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick stats */}
          <Reveal direction="up" delay={0.1}>
            <Card>
              <CardHeader>
                <CardTitle>Example wellness log</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Total Time</span>
                  <span className="font-mono text-cosmic-teal">45m</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Sessions</span>
                  <span className="font-mono">3</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Streak</span>
                  <div className="flex items-center gap-1">
                    <Moon className="w-4 h-4 text-amber-500" />
                    <span>7 days</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Reveal>

          {/* Wellness rooms */}
          <Reveal direction="up" delay={0.2}>
            <Card>
              <CardHeader>
                <CardTitle>Wellness Rooms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {wellnessRooms.map((room) => (
                  <Link key={room.id} href={`/dashboard/office/${room.id}`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="p-3 rounded-xl bg-space-700/50 hover:bg-space-700 transition-all cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium">{room.name}</h4>
                        <Badge variant="success" size="sm">
                          {room.users}/{room.maxUsers}
                        </Badge>
                      </div>
                      <p className="text-sm text-space-400 mb-2">{room.description}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant="info" size="sm">
                          {room.type}
                        </Badge>
                        <span className="text-xs text-space-500">
                          {room.ambient.replace("-", " ")}
                        </span>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
