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

const weeklyData = [
  { day: "Mon", hours: 6.5 },
  { day: "Tue", hours: 8.2 },
  { day: "Wed", hours: 7.1 },
  { day: "Thu", hours: 9.0 },
  { day: "Fri", hours: 5.5 },
  { day: "Sat", hours: 2.0 },
  { day: "Sun", hours: 0 },
];

const recentEntries = [
  { id: "1", activity: "Focusing", room: "Engineering", duration: "2h 15m", time: "9:00 AM" },
  { id: "2", activity: "Meeting", room: "Main Office", duration: "45m", time: "2:00 PM" },
  { id: "3", activity: "Focusing", room: "Focus Room", duration: "1h 30m", time: "3:00 PM" },
];

export default function WorkingPage() {
  const [isTracking, setIsTracking] = useState(false);
  const [currentStatus, setCurrentStatus] = useState("available");
  const [trackingTime, setTrackingTime] = useState(0);
  const [selectedActivity, setSelectedActivity] = useState("focusing");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTracking) {
      interval = setInterval(() => {
        setTrackingTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTracking]);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${mins}m`;
    return `${mins}m`;
  };

  const maxHours = Math.max(...weeklyData.map((d) => d.hours), 8);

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

                <div className="flex items-center justify-center gap-4">
                  {!isTracking ? (
                    <Button
                      size="lg"
                      onClick={() => setIsTracking(true)}
                    >
                      <Play className="w-5 h-5 mr-2" />
                      Start Tracking
                    </Button>
                  ) : (
                    <>
                      <Button
                        size="lg"
                        variant="secondary"
                        onClick={() => setIsTracking(false)}
                      >
                        <Pause className="w-5 h-5 mr-2" />
                        Pause
                      </Button>
                      <Button
                        size="lg"
                        variant="danger"
                        onClick={() => {
                          setIsTracking(false);
                          setTrackingTime(0);
                        }}
                      >
                        Stop & Save
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </Reveal>

          {/* Weekly chart */}
          <Reveal direction="up" delay={0.2}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-cosmic-teal" />
                  Weekly Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between h-48 gap-2">
                  {weeklyData.map((day, index) => (
                    <div key={day.day} className="flex-1 flex flex-col items-center">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${(day.hours / maxHours) * 100}%` }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="w-full bg-gradient-to-t from-cosmic-teal to-cosmic-tealLight rounded-t-lg relative group"
                      >
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-space-700 px-2 py-1 rounded text-xs">
                          {day.hours}h
                        </div>
                      </motion.div>
                      <span className="text-xs text-space-400 mt-2">{day.day}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-space-700">
                  <span className="text-space-400">Total this week</span>
                  <span className="font-mono font-bold text-cosmic-teal">38.3h</span>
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
                  <span className="font-mono text-cosmic-teal">5h 30m</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Focus Time</span>
                  <span className="font-mono">3h 45m</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Meetings</span>
                  <span className="font-mono">1h 45m</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Sessions</span>
                  <span className="font-mono">4</span>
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
                {recentEntries.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between p-2 rounded-lg hover:bg-space-700/50 transition-colors"
                  >
                    <div>
                      <p className="font-medium text-sm">{entry.activity}</p>
                      <p className="text-xs text-space-400">{entry.room}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm text-cosmic-teal">
                        {entry.duration}
                      </p>
                      <p className="text-xs text-space-400">{entry.time}</p>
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
                <Link href="/dashboard/office/1">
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
