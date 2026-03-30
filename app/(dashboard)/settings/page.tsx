"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, User, Bell, Shield, Palette, Globe, Key } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Reveal } from "@/components/ui/Reveal";

const settingsSections = [
  {
    id: "profile",
    title: "Profile",
    description: "Manage your personal information",
    icon: User,
  },
  {
    id: "notifications",
    title: "Notifications",
    description: "Configure notification preferences",
    icon: Bell,
  },
  {
    id: "security",
    title: "Security",
    description: "Password and authentication settings",
    icon: Shield,
  },
  {
    id: "appearance",
    title: "Appearance",
    description: "Customize the look and feel",
    icon: Palette,
  },
  {
    id: "language",
    title: "Language & Region",
    description: "Language and timezone settings",
    icon: Globe,
  },
  {
    id: "integrations",
    title: "Integrations",
    description: "Connect with other services",
    icon: Key,
  },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold font-outfit">Settings</h1>
          <p className="text-space-400">Manage your account preferences</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar navigation */}
        <div>
          <Card>
            <CardContent className="p-2">
              {settingsSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
                    activeSection === section.id
                      ? "bg-cosmic-teal/20 text-cosmic-teal"
                      : "text-space-300 hover:bg-space-700 hover:text-white"
                  }`}
                >
                  <section.icon className="w-5 h-5" />
                  <div className="text-left">
                    <p className="font-medium">{section.title}</p>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeSection === "profile" && (
            <Reveal>
              <Card>
                <CardHeader>
                  <CardTitle>Profile Settings</CardTitle>
                  <CardDescription>
                    Manage your personal information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Avatar */}
                  <div className="flex items-center gap-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cosmic-teal to-cosmic-purple flex items-center justify-center text-3xl font-bold text-white">
                      JD
                    </div>
                    <div>
                      <Button variant="secondary" size="sm">
                        Change Avatar
                      </Button>
                      <p className="text-xs text-space-400 mt-2">
                        JPG, PNG or GIF. Max 2MB.
                      </p>
                    </div>
                  </div>

                  {/* Form */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input
                      label="Full Name"
                      defaultValue="John Doe"
                    />
                    <Input
                      label="Email"
                      type="email"
                      defaultValue="john@example.com"
                    />
                    <Input
                      label="Job Title"
                      defaultValue="Software Engineer"
                    />
                    <Input
                      label="Department"
                      defaultValue="Engineering"
                    />
                  </div>

                  <div className="flex justify-end">
                    <Button>Save Changes</Button>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          )}

          {activeSection === "notifications" && (
            <Reveal>
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>
                    Choose what notifications you receive
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { label: "Room invites", description: "When someone invites you to a room" },
                    { label: "Mentions", description: "When someone mentions you" },
                    { label: "Seminar reminders", description: "Reminders before scheduled seminars" },
                    { label: "Weekly summary", description: "Weekly productivity summary" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg bg-space-700/50"
                    >
                      <div>
                        <p className="font-medium">{item.label}</p>
                        <p className="text-sm text-space-400">{item.description}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-space-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cosmic-teal"></div>
                      </label>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </Reveal>
          )}

          {activeSection === "security" && (
            <Reveal>
              <Card>
                <CardHeader>
                  <CardTitle>Security Settings</CardTitle>
                  <CardDescription>
                    Manage your account security
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Change password */}
                  <div className="p-4 rounded-lg bg-space-700/50">
                    <h4 className="font-medium mb-4">Change Password</h4>
                    <div className="space-y-4">
                      <Input
                        label="Current Password"
                        type="password"
                        placeholder="••••••••"
                      />
                      <Input
                        label="New Password"
                        type="password"
                        placeholder="••••••••"
                      />
                      <Input
                        label="Confirm New Password"
                        type="password"
                        placeholder="••••••••"
                      />
                      <Button>Update Password</Button>
                    </div>
                  </div>

                  {/* Two-factor */}
                  <div className="p-4 rounded-lg bg-space-700/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">Two-Factor Authentication</h4>
                        <p className="text-sm text-space-400">
                          Add an extra layer of security to your account
                        </p>
                      </div>
                      <Button variant="secondary" size="sm">
                        Enable
                      </Button>
                    </div>
                  </div>

                  {/* Sessions */}
                  <div className="p-4 rounded-lg bg-space-700/50">
                    <h4 className="font-medium mb-4">Active Sessions</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-2 rounded bg-space-800">
                        <div>
                          <p className="font-medium">Chrome on macOS</p>
                          <p className="text-xs text-space-400">Current session</p>
                        </div>
                        <span className="text-xs text-emerald-500">Active now</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          )}

          {activeSection === "appearance" && (
            <Reveal>
              <Card>
                <CardHeader>
                  <CardTitle>Appearance</CardTitle>
                  <CardDescription>
                    Customize how Tolti Labs looks
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Theme */}
                  <div>
                    <h4 className="font-medium mb-4">Theme</h4>
                    <div className="grid sm:grid-cols-3 gap-3">
                      {["Dark", "Light", "System"].map((theme) => (
                        <button
                          key={theme}
                          className={`p-4 rounded-lg border transition-all ${
                            theme === "Dark"
                              ? "border-cosmic-teal bg-cosmic-teal/10"
                              : "border-space-600 hover:border-space-500"
                          }`}
                        >
                          {theme}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Accent color */}
                  <div>
                    <h4 className="font-medium mb-4">Accent Color</h4>
                    <div className="flex gap-3">
                      {["#14B8A6", "#7C3AED", "#F97316", "#10B981", "#EF4444"].map(
                        (color) => (
                          <button
                            key={color}
                            className={`w-10 h-10 rounded-full border-2 transition-all ${
                              color === "#14B8A6"
                                ? "border-white scale-110"
                                : "border-transparent hover:scale-110"
                            }`}
                            style={{ backgroundColor: color }}
                          />
                        )
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          )}

          {activeSection === "language" && (
            <Reveal>
              <Card>
                <CardHeader>
                  <CardTitle>Language & Region</CardTitle>
                  <CardDescription>
                    Set your language and timezone preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-space-300 mb-2">
                        Language
                      </label>
                      <select className="w-full px-4 py-3 bg-space-800 border border-space-600 rounded-xl text-white">
                        <option>English (US)</option>
                        <option>Spanish</option>
                        <option>French</option>
                        <option>German</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-space-300 mb-2">
                        Timezone
                      </label>
                      <select className="w-full px-4 py-3 bg-space-800 border border-space-600 rounded-xl text-white">
                        <option>Pacific Time (PT)</option>
                        <option>Mountain Time (MT)</option>
                        <option>Central Time (CT)</option>
                        <option>Eastern Time (ET)</option>
                      </select>
                    </div>
                  </div>
                  <Button>Save Preferences</Button>
                </CardContent>
              </Card>
            </Reveal>
          )}

          {activeSection === "integrations" && (
            <Reveal>
              <Card>
                <CardHeader>
                  <CardTitle>Integrations</CardTitle>
                  <CardDescription>
                    Connect with other services
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { name: "Slack", description: "Get notifications in Slack", connected: false },
                    { name: "Google Calendar", description: "Sync your calendar events", connected: true },
                    { name: "Toggl", description: "Import time tracking data", connected: false },
                    { name: "Notion", description: "Link Notion pages", connected: false },
                  ].map((integration, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-lg bg-space-700/50"
                    >
                      <div>
                        <p className="font-medium">{integration.name}</p>
                        <p className="text-sm text-space-400">{integration.description}</p>
                      </div>
                      <Button
                        variant={integration.connected ? "secondary" : "primary"}
                        size="sm"
                      >
                        {integration.connected ? "Disconnect" : "Connect"}
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </Reveal>
          )}
        </div>
      </div>
    </div>
  );
}
