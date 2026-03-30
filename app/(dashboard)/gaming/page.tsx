"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Trophy, Users, Plus, Crown, Gamepad2, Ghost, Club } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

const games = [
  { id: "chess", name: "Chess", icon: Ghost, players: 124, type: "strategy" },
  { id: "cards", name: "Card Games", icon: Club, players: 89, type: "cards" },
  { id: "quiz", name: "Quiz Bowl", icon: Trophy, players: 56, type: "quiz" },
];

const activeRooms = [
  {
    id: "1",
    name: "Friday Chess Club",
    game: "Chess",
    players: ["Alice", "Bob", "Charlie", "David"],
    maxPlayers: 4,
    status: "waiting",
    host: "Alice",
  },
  {
    id: "2",
    name: "Card Game Night",
    game: "Card Games",
    players: ["Eve", "Frank", "Grace"],
    maxPlayers: 6,
    status: "playing",
    host: "Eve",
  },
  {
    id: "3",
    name: "Quick Quiz",
    game: "Quiz Bowl",
    players: ["Hank", "Ivy", "Jack", "Kate", "Leo"],
    maxPlayers: 8,
    status: "waiting",
    host: "Hank",
  },
];

const leaderboard = [
  { rank: 1, name: "GrandMaster99", score: 2450, games: 156, avatar: "GM" },
  { rank: 2, name: "ChessChamp", score: 2280, games: 142, avatar: "CC" },
  { rank: 3, name: "CardShark", score: 2150, games: 134, avatar: "CS" },
  { rank: 4, name: "QuizMaster", score: 1980, games: 98, avatar: "QM" },
  { rank: 5, name: "GameNinja", score: 1850, games: 87, avatar: "GN" },
];

export default function GamingPage() {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);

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
            <h1 className="text-2xl font-bold font-outfit">Gaming Center</h1>
            <p className="text-space-400">Team bonding through games</p>
          </div>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Room
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Games & Active Rooms */}
        <div className="lg:col-span-2 space-y-6">
          {/* Game selection */}
          <Stagger>
            <StaggerItem>
              <Card>
                <CardHeader>
                  <CardTitle>Available Games</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid sm:grid-cols-3 gap-4">
                    {games.map((game) => (
                      <motion.button
                        key={game.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedGame(game.id)}
                        className={`p-6 rounded-xl border transition-all ${
                          selectedGame === game.id
                            ? "bg-cosmic-orange/20 border-cosmic-orange"
                            : "bg-space-700/50 border-space-600 hover:border-cosmic-orange/50"
                        }`}
                      >
                        <game.icon className="w-10 h-10 mx-auto mb-3 text-cosmic-orange" />
                        <h3 className="font-semibold mb-1">{game.name}</h3>
                        <p className="text-sm text-space-400">{game.players} players</p>
                      </motion.button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          </Stagger>

          {/* Active rooms */}
          <Reveal direction="up" delay={0.1}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-cosmic-orange" />
                  Active Game Rooms
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeRooms.map((room) => (
                  <motion.div
                    key={room.id}
                    whileHover={{ scale: 1.01 }}
                    className="p-4 rounded-xl bg-space-700/50 border border-space-600 hover:border-cosmic-orange/30 transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold flex items-center gap-2">
                          {room.name}
                          {room.status === "playing" && (
                            <Badge variant="success" size="sm">
                              Live
                            </Badge>
                          )}
                        </h4>
                        <p className="text-sm text-space-400">
                          {room.game} • Hosted by {room.host}
                        </p>
                      </div>
                      <Button size="sm">
                        {room.status === "playing" ? "Spectate" : "Join"}
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {room.players.map((player, i) => (
                          <div
                            key={i}
                            className="w-8 h-8 rounded-full bg-gradient-to-br from-cosmic-teal to-cosmic-purple flex items-center justify-center text-white text-xs font-medium border-2 border-space-700"
                          >
                            {player[0]}
                          </div>
                        ))}
                      </div>
                      <span className="text-sm text-space-400">
                        {room.players.length}/{room.maxPlayers}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </Reveal>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Leaderboard */}
          <Reveal direction="up" delay={0.2}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  Leaderboard
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {leaderboard.map((user, index) => (
                  <div
                    key={user.rank}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-space-700/50 transition-colors"
                  >
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        user.rank === 1
                          ? "bg-amber-500 text-black"
                          : user.rank === 2
                          ? "bg-slate-300 text-black"
                          : user.rank === 3
                          ? "bg-amber-700 text-white"
                          : "bg-space-600 text-space-300"
                      }`}
                    >
                      {user.rank}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm flex items-center gap-1">
                        {user.name}
                        {user.rank === 1 && (
                          <Crown className="w-3 h-3 text-amber-500" />
                        )}
                      </p>
                      <p className="text-xs text-space-400">{user.games} games</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono font-bold text-cosmic-orange">
                        {user.score.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </Reveal>

          {/* Your stats */}
          <Reveal direction="up" delay={0.3}>
            <Card>
              <CardHeader>
                <CardTitle>Your Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Games Played</span>
                  <span className="font-mono">42</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Win Rate</span>
                  <span className="font-mono text-emerald-500">68%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Current Rank</span>
                  <span className="font-mono">#127</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Total Score</span>
                  <span className="font-mono text-cosmic-orange">1,840</span>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
