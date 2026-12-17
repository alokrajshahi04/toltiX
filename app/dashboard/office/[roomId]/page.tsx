"use client";

import { useState } from "react";
import { rooms } from "@/lib/rooms";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Users, Lock, Mic } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";

const team = [
  { id: "1", name: "Sarah Chen", role: "Product Designer", status: "available" },
  { id: "2", name: "Alex Rivera", role: "Frontend Developer", status: "in-a-call" },
  { id: "3", name: "Jordan Kim", role: "UX Researcher", status: "available" },
  { id: "4", name: "Taylor Morgan", role: "Backend Developer", status: "focusing" },
  { id: "5", name: "Casey Johnson", role: "DevOps Engineer", status: "available" },
];

export default function OfficePage({ params }: { params: { roomId: string } }) {
  const [joined, setJoined] = useState(false);
  const [zoom, setZoom] = useState(1);
  const selected = rooms.find(r => r.id === params.roomId);
  if (!selected) return (
    <div><h1 className="mb-4 text-2xl">Room not found</h1>
      <Link href="/dashboard/office" className="text-cosmic-teal">Browse rooms</Link></div>
  );
  const room = {
    ...selected, capacity: selected.maxUsers, currentUsers: selected.users + Number(joined),
    isPublic: true, description: "Demo space · " + selected.type,
  };
  const users = team.slice(0, selected.users);
  if (joined) users.push({ id: "guest", name: "You", role: "Demo guest", status: "available" });
  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col">
      {/* Header */}
      <div className="flex flex-wrap gap-4 items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/office">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          </Link>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold font-outfit">{room.name}</h1>
              <Badge variant={room.isPublic ? "info" : "default"}>
                {room.isPublic ? "Public" : "Private"}
              </Badge>
            </div>
            <p className="text-space-400">{room.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-space-400">
            <Users className="w-4 h-4" />
            <span>{room.currentUsers}/{room.capacity}</span>
          </div>
          <Button onClick={() => setJoined(!joined)} aria-pressed={joined}>
            {joined ? "Leave demo room" : "Join demo room"}
          </Button>
        </div>
      </div>

      <div className="flex-1 grid lg:grid-cols-4 gap-6">
        {/* Canvas area */}
        <div className="lg:col-span-3">
          <Reveal>
            <Card className="h-[600px] relative overflow-hidden">
              <CardContent className="p-0 h-full">
                {/* Canvas placeholder */}
                <div className="absolute inset-0 bg-space-900">
                  {/* Grid pattern */}
                  <div 
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `radial-gradient(circle, #64748B 1px, transparent 1px)`,
                      backgroundSize: '40px 40px'
                    }}
                  />
                  
                  {/* Demo room layout */}
                  <div style={{ transform: "scale(" + zoom + ")" }} className="absolute inset-4 sm:inset-16 transition-transform border-2 border-dashed border-space-600 rounded-3xl">
                    {/* Open office area */}
                    <div className="absolute inset-x-3 top-32 bottom-8">
                      <div className="text-space-500 text-sm mb-4">Open Office Area</div>
                      
                      {/* User avatars */}
                      <div className="grid grid-cols-2 min-[480px]:grid-cols-3 gap-y-4">
                        {users.map((user, index) => (
                          <motion.div
                            key={user.id}
                            className="relative"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ 
                              opacity: 1, 
                              scale: 1,
                            }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <div className="flex flex-col items-center">
                              <div className={`relative w-14 h-14 rounded-full bg-gradient-to-br from-cosmic-teal to-cosmic-purple flex items-center justify-center text-white font-medium
                                ${user.status === 'focusing' ? 'ring-2 ring-amber-500' : ''}
                                ${user.status === 'in-a-call' ? 'ring-2 ring-cosmic-purple animate-pulse' : ''}
                              `}>
                                {user.name.split(' ').map(n => n[0]).join('')}
                                {user.status === 'in-a-call' && (
                                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-cosmic-purple flex items-center justify-center">
                                    <Mic className="w-3 h-3" />
                                  </div>
                                )}
                              </div>
                              <span className="mt-1 text-xs text-space-300">{user.name.split(' ')[0]}</span>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                    
                    {/* Meeting rooms */}
                    <div className="absolute top-4 right-4 w-32 h-24 bg-space-700/50 rounded-xl border border-space-600">
                      <div className="text-xs text-space-400 p-2">Meeting Room A</div>
                    </div>
                    <div className="absolute bottom-4 right-4 w-32 h-24 bg-space-700/50 rounded-xl border border-space-600">
                      <div className="text-xs text-space-400 p-2">Meeting Room B</div>
                    </div>
                    
                    {/* Phone booths */}
                    <div className="absolute top-4 left-4 w-16 h-16 bg-space-700/50 rounded-lg border border-space-600">
                      <div className="text-xs text-space-400 p-2">☕</div>
                    </div>
                  </div>
                </div>
                
                <p role="status" className="absolute bottom-5 inset-x-3 text-center text-sm text-space-300">
                  {joined ? "You joined locally. Camera and mic are off." : "Preview only · no camera or mic"}
                </p>
                {/* Zoom controls */}
                <div className="absolute top-4 right-4 flex items-center gap-2 glass-dark rounded-lg px-2 py-1">
                  <Button aria-label="Zoom in" disabled={zoom >= 1.1} onClick={() => setZoom(z => Math.min(1.1, z + .1))} variant="ghost" size="sm" className="w-8 h-8 p-0">
                    +
                  </Button>
                  <span className="text-sm text-space-300 px-2">{Math.round(zoom * 100)}%</span>
                  <Button aria-label="Zoom out" disabled={zoom <= .7} onClick={() => setZoom(z => Math.max(.7, z - .1))} variant="ghost" size="sm" className="w-8 h-8 p-0">
                    -
                  </Button>
                </div>
              </CardContent>
            </Card>
          </Reveal>
        </div>
        
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Room info */}
          <Reveal direction="up" delay={0.1}>
            <Card>
              <CardHeader>
                <CardTitle>Room Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Type</span>
                  <Badge variant="info">Office</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Capacity</span>
                  <span>{room.capacity} users</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-space-400">Access</span>
                  <div className="flex items-center gap-1">
                    {room.isPublic ? <Lock className="w-4 h-4 text-emerald-500" /> : <Lock className="w-4 h-4 text-amber-500" />}
                    <span>{room.isPublic ? 'Public' : 'Private'}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Reveal>
          
          {/* Participants */}
          <Reveal direction="up" delay={0.2}>
            <Card>
              <CardHeader>
                <CardTitle>Sample participants ({users.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {users.map((user) => (
                  <div key={user.id} className="flex flex-wrap items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cosmic-teal to-cosmic-purple flex items-center justify-center text-white text-sm font-medium">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{user.name}</p>
                      <p className="text-xs text-space-400">{user.role}</p>
                    </div>
                    <Badge 
                      variant={
                        user.status === 'available' ? 'success' :
                        user.status === 'focusing' ? 'warning' :
                        user.status === 'in-a-call' ? 'info' : 'default'
                      }
                      size="sm"
                    >
                      {user.status.replace('-', ' ')}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
