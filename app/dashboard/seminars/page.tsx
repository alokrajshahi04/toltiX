"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Users, Calendar, Video, Mic, Hand, BarChart3, Play } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const upcomingSeminars = [
  {
    id: "1",
    title: "Intro to Product Management",
    host: "Sarah Chen",
    scheduledAt: "2024-03-25T14:00:00",
    duration: 60,
    attendees: 45,
    maxAttendees: 100,
    status: "scheduled",
  },
  {
    id: "2",
    title: "React Best Practices Workshop",
    host: "Alex Rivera",
    scheduledAt: "2024-03-26T10:00:00",
    duration: 90,
    attendees: 32,
    maxAttendees: 50,
    status: "scheduled",
  },
  {
    id: "3",
    title: "Design Systems Q&A",
    host: "Jordan Kim",
    scheduledAt: "2024-03-24T16:00:00",
    duration: 45,
    attendees: 67,
    maxAttendees: 100,
    status: "live",
  },
];

const pastSeminars = [
  {
    id: "4",
    title: "Getting Started with Next.js 14",
    host: "Taylor Morgan",
    date: "2024-03-20",
    duration: 75,
    attendees: 89,
    hasRecording: true,
  },
  {
    id: "5",
    title: "Team Building Workshop",
    host: "Casey Johnson",
    date: "2024-03-18",
    duration: 60,
    attendees: 56,
    hasRecording: true,
  },
];

export default function SeminarsPage() {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });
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
            <h1 className="text-2xl font-bold font-outfit">Seminar Hall</h1>
            <p className="text-space-400">Host and attend workshops</p>
          </div>
        </div>
        <Button>
          <Video className="w-4 h-4 mr-2" />
          Host Seminar
        </Button>
      </div>

      {/* Stats */}
      <Stagger>
        <StaggerItem>
          <div className="grid sm:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-space-400 text-sm">Total Seminars</p>
                    <p className="text-3xl font-bold font-outfit">24</p>
                  </div>
                  <Video className="w-8 h-8 text-cosmic-purple" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-space-400 text-sm">Total Attendees</p>
                    <p className="text-3xl font-bold font-outfit">1,247</p>
                  </div>
                  <Users className="w-8 h-8 text-cosmic-teal" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-space-400 text-sm">Hours Hosted</p>
                    <p className="text-3xl font-bold font-outfit">48h</p>
                  </div>
                  <Calendar className="w-8 h-8 text-cosmic-orange" />
                </div>
              </CardContent>
            </Card>
          </div>
        </StaggerItem>
      </Stagger>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Live now */}
          {upcomingSeminars.some((s) => s.status === "live") && (
            <Reveal>
              <Card className="border-rose-500/50 glow-orange">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500 animate-pulse" />
                    Live Now
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {upcomingSeminars
                    .filter((s) => s.status === "live")
                    .map((seminar) => (
                      <div
                        key={seminar.id}
                        className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-lg">{seminar.title}</h3>
                          <Badge variant="danger">LIVE</Badge>
                        </div>
                        <p className="text-space-400 mb-4">Hosted by {seminar.host}</p>
                        <div className="flex items-center gap-4 text-sm text-space-400 mb-4">
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {seminar.attendees} attending
                          </span>
                          <span>{seminar.duration} min</span>
                        </div>
                        <Button>Join Now</Button>
                      </div>
                    ))}
                </CardContent>
              </Card>
            </Reveal>
          )}

          {/* Upcoming seminars */}
          <Reveal direction="up" delay={0.1}>
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Seminars</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {upcomingSeminars
                  .filter((s) => s.status === "scheduled")
                  .map((seminar) => (
                    <motion.div
                      key={seminar.id}
                      whileHover={{ scale: 1.01 }}
                      className="p-4 rounded-xl bg-space-700/50 border border-space-600 hover:border-cosmic-purple/30 transition-all cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold">{seminar.title}</h4>
                          <p className="text-sm text-space-400">Hosted by {seminar.host}</p>
                        </div>
                        <Badge variant="info">
                          {seminar.attendees}/{seminar.maxAttendees}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-space-400 mb-4">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {formatDate(seminar.scheduledAt)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Video className="w-4 h-4" />
                          {seminar.duration} min
                        </span>
                      </div>
                      <Button variant="secondary" size="sm">
                        <Calendar className="w-4 h-4 mr-2" />
                        Set Reminder
                      </Button>
                    </motion.div>
                  ))}
              </CardContent>
            </Card>
          </Reveal>

          {/* Past recordings */}
          <Reveal direction="up" delay={0.2}>
            <Card>
              <CardHeader>
                <CardTitle>Past Recordings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {pastSeminars.map((seminar) => (
                  <div
                    key={seminar.id}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-space-700/50 transition-colors"
                  >
                    <div>
                      <h4 className="font-medium">{seminar.title}</h4>
                      <p className="text-sm text-space-400">
                        {seminar.host} • {seminar.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-space-400">
                        {seminar.attendees} views
                      </span>
                      {seminar.hasRecording && (
                        <Button variant="ghost" size="sm">
                          <Play className="w-4 h-4 mr-1" />
                          Watch
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </Reveal>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Host controls preview */}
          <Reveal direction="up" delay={0.1}>
            <Card>
              <CardHeader>
                <CardTitle>Host Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <button className="w-full p-3 rounded-lg bg-space-700/50 hover:bg-space-700 flex items-center gap-3 transition-colors">
                  <Mic className="w-5 h-5 text-cosmic-teal" />
                  <span className="text-left">
                    <p className="font-medium">Mute All</p>
                    <p className="text-xs text-space-400">Silence all participants</p>
                  </span>
                </button>
                <button className="w-full p-3 rounded-lg bg-space-700/50 hover:bg-space-700 flex items-center gap-3 transition-colors">
                  <Video className="w-5 h-5 text-cosmic-purple" />
                  <span className="text-left">
                    <p className="font-medium">Stop Video</p>
                    <p className="text-xs text-space-400">Turn off all cameras</p>
                  </span>
                </button>
                <button className="w-full p-3 rounded-lg bg-space-700/50 hover:bg-space-700 flex items-center gap-3 transition-colors">
                  <Hand className="w-5 h-5 text-cosmic-orange" />
                  <span className="text-left">
                    <p className="font-medium">Q&A</p>
                    <p className="text-xs text-space-400">Manage questions</p>
                  </span>
                </button>
                <button className="w-full p-3 rounded-lg bg-space-700/50 hover:bg-space-700 flex items-center gap-3 transition-colors">
                  <BarChart3 className="w-5 h-5 text-cosmic-teal" />
                  <span className="text-left">
                    <p className="font-medium">Polls</p>
                    <p className="text-xs text-space-400">Create live polls</p>
                  </span>
                </button>
              </CardContent>
            </Card>
          </Reveal>

          {/* Quick tips */}
          <Reveal direction="up" delay={0.2}>
            <Card>
              <CardHeader>
                <CardTitle>Hosting Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg bg-cosmic-teal/10">
                  <p className="font-medium text-sm mb-1">Engage Your Audience</p>
                  <p className="text-xs text-space-400">
                    Use polls and Q&A to keep attendees involved
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-cosmic-purple/10">
                  <p className="font-medium text-sm mb-1">Test Everything</p>
                  <p className="text-xs text-space-400">
                    Check audio and video before going live
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-cosmic-orange/10">
                  <p className="font-medium text-sm mb-1">Record Sessions</p>
                  <p className="text-xs text-space-400">
                    Enable recording for those who can't attend live
                  </p>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
