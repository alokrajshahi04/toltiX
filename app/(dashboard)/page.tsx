"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Building2,
  Headphones,
  Gamepad2,
  Clock,
  Users,
  TrendingUp,
  UserPlus,
  Activity,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

// Demo data
const stats = [
  { label: "Online Users", value: "24", icon: Users, color: "teal" },
  { label: "Active Rooms", value: "8", icon: Building2, color: "purple" },
  { label: "Hours Today", value: "156", icon: Clock, color: "orange" },
  { label: "Focus Time", value: "89h", icon: TrendingUp, color: "teal" },
];

const rooms = [
  { id: "1", name: "Main Office", type: "office", users: 12, maxUsers: 50 },
  { id: "2", name: "Design Team", type: "office", users: 4, maxUsers: 20 },
  { id: "3", name: "Engineering", type: "office", users: 8, maxUsers: 30 },
  { id: "4", name: "Zen Garden", type: "wellness", users: 2, maxUsers: 15 },
  { id: "5", name: "Game Lounge", type: "gaming", users: 6, maxUsers: 20 },
  { id: "6", name: "All Hands", type: "seminar", users: 45, maxUsers: 100 },
];

const onlineUsers = [
  { id: "1", name: "Sarah Chen", status: "online", room: "Main Office" },
  { id: "2", name: "Alex Rivera", status: "online", room: "Engineering" },
  { id: "3", name: "Jordan Kim", status: "away", room: "Zen Garden" },
  { id: "4", name: "Taylor Morgan", status: "busy", room: "Design Team" },
  { id: "5", name: "Casey Johnson", status: "online", room: "Game Lounge" },
];

const quickActions = [
  { label: "Join Main Office", href: "/dashboard/office/1", icon: Building2 },
  { label: "Start Focus Session", href: "/dashboard/working", icon: Clock },
  { label: "Join Meditation", href: "/dashboard/meditation", icon: Headphones },
  { label: "Browse Games", href: "/dashboard/gaming", icon: Gamepad2 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Welcome section */}
      <Reveal direction="up">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-outfit mb-1">
              Welcome back, John! 👋
            </h1>
            <p className="text-space-400">
              Here's what's happening in your virtual space today.
            </p>
          </div>
          <div className="flex gap-3">
            {quickActions.slice(0, 2).map((action) => (
              <Link key={action.href} href={action.href}>
                <Button variant="secondary" size="sm">
                  <action.icon className="w-4 h-4 mr-2" />
                  {action.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Stats */}
      <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <StaggerItem key={index}>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      stat.color === "teal"
                        ? "bg-cosmic-teal/20 text-cosmic-teal"
                        : stat.color === "purple"
                        ? "bg-cosmic-purple/20 text-cosmic-purple"
                        : "bg-cosmic-orange/20 text-cosmic-orange"
                    }`}
                  >
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                </div>
                <div className="mt-4">
                  <p className="text-3xl font-bold font-outfit">{stat.value}</p>
                  <p className="text-sm text-space-400">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Rooms grid */}
        <div className="lg:col-span-2">
          <Reveal direction="up" delay={0.2}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Active Rooms</CardTitle>
                  <Link href="/dashboard/office">
                    <Button variant="ghost" size="sm">
                      View All
                    </Button>
                  </Link>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 gap-4">
                  {rooms.map((room) => (
                    <Link key={room.id} href={`/dashboard/office/${room.id}`}>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="p-4 rounded-xl bg-space-700/50 border border-space-600/50 hover:border-cosmic-teal/50 transition-all cursor-pointer"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              room.type === "office"
                                ? "bg-cosmic-teal/20 text-cosmic-teal"
                                : room.type === "wellness"
                                ? "bg-cosmic-purple/20 text-cosmic-purple"
                                : room.type === "gaming"
                                ? "bg-cosmic-orange/20 text-cosmic-orange"
                                : "bg-amber-500/20 text-amber-500"
                            }`}
                          >
                            {room.type === "office" && <Building2 className="w-5 h-5" />}
                            {room.type === "wellness" && <Headphones className="w-5 h-5" />}
                            {room.type === "gaming" && <Gamepad2 className="w-5 h-5" />}
                            {room.type === "seminar" && <Users className="w-5 h-5" />}
                          </div>
                          <Badge
                            variant={
                              room.users > 0 ? "success" : "default"
                            }
                            size="sm"
                          >
                            {room.users}/{room.maxUsers}
                          </Badge>
                        </div>
                        <h3 className="font-medium mb-1">{room.name}</h3>
                        <p className="text-sm text-space-400 capitalize">
                          {room.type === "office" && "Virtual Office"}
                          {room.type === "wellness" && "Wellness Room"}
                          {room.type === "gaming" && "Gaming Area"}
                          {room.type === "seminar" && "Seminar Hall"}
                        </p>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>

        {/* Online users */}
        <div>
          <Reveal direction="up" delay={0.3}>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Online Now</CardTitle>
                  <Badge variant="success">{onlineUsers.length}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {onlineUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-space-700/50 transition-colors"
                  >
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cosmic-teal to-cosmic-purple flex items-center justify-center text-white text-sm font-medium">
                        {user.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <span
                        className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-space-800 ${
                          user.status === "online"
                            ? "bg-emerald-500"
                            : user.status === "away"
                            ? "bg-amber-500"
                            : "bg-rose-500"
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{user.name}</p>
                      <p className="text-xs text-space-400 truncate">{user.room}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>

      {/* Quick actions */}
      <Reveal direction="up" delay={0.4}>
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action) => (
                <Link key={action.href} href={action.href}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-4 rounded-xl bg-space-700/50 border border-space-600/50 hover:border-cosmic-teal/50 transition-all cursor-pointer text-center"
                  >
                    <action.icon className="w-8 h-8 mx-auto mb-2 text-cosmic-teal" />
                    <p className="font-medium">{action.label}</p>
                  </motion.div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      </Reveal>
    </div>
  );
}
