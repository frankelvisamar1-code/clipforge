import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Scissors, PlayCircle, Wand2, CalendarDays, TrendingUp, Plus, Trash2, Video, Layers3, ArrowRight, CheckCircle2, Flame, Clock3, Copy, Upload, UserPlus, DollarSign } from "lucide-react";

const STORAGE_KEY = "clipforge-v1";

const starterProjects = [
  {
    id: crypto.randomUUID(),
    title: "Podcast Episode 14",
    format: "Podcast",
    source: "45 min interview",
    status: "Ready to Clip",
    clips: 7,
  },
  {
    id: crypto.randomUUID(),
    title: "Stream Highlights",
    format: "Livestream",
    source: "2.5 hour gaming stream",
    status: "In Review",
    clips: 11,
  },
  {
    id: crypto.randomUUID(),
    title: "Founder Vlog",
    format: "Vlog",
    source: "18 minute video",
    status: "Published",
    clips: 5,
  },
];

const starterIdeas = [
  {
    id: crypto.randomUUID(),
    hook: "Nobody tells creators this about short-form growth",
    platform: "TikTok",
    score: 91,
    status: "High Potential",
  },
  {
    id: crypto.randomUUID(),
    hook: "This one editing trick keeps viewers watching",
    platform: "Instagram Reels",
    score: 87,
    status: "Ready",
  },
  {
    id: crypto.randomUUID(),
    hook: "How I turned one stream into 12 clips",
    platform: "YouTube Shorts",
    score: 94,
    status: "Posted",
  },
];

const starterQueue = [
  { id: crypto.randomUUID(), text: "Upload one long-form video", done: true },
  { id: crypto.randomUUID(), text: "Generate 10 new hooks", done: false },
  { id: crypto.randomUUID(), text: "Pick top 3 clips for this week", done: false },
  { id: crypto.randomUUID(), text: "Post one clip per platform", done: false },
  { id: crypto.randomUUID(), text: "Track views and save winners", done: false },
];

function loadState() {
  const fallback = {
    projects: starterProjects,
    ideas: starterIdeas,
    queue: starterQueue,
    monthlyRevenue: 780,
    revenueGoal: 5000,
    activeUsers: 23,
    clipsCreated: 96,
  };

  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function ClipForgeApp() {
  const [view, setView] = useState("landing");
  const [state, setState] = useState(loadState());
  const { projects, ideas, queue, monthlyRevenue, revenueGoal, activeUsers, clipsCreated } = state;

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const revenueProgress = revenueGoal ? Math.min(100, Math.round((monthlyRevenue / revenueGoal) * 100)) : 0;
  const queueProgress = useMemo(() => {
    const done = queue.filter((item) => item.done).length;
    return queue.length ? Math.round((done / queue.length) * 100) : 0;
  }, [queue]);

  const addProject = (project) => {
    setState({ ...state, projects: [{ id: crypto.randomUUID(), ...project }, ...projects] });
  };

  const addIdea = (idea) => {
    setState({ ...state, ideas: [{ id: crypto.randomUUID(), ...idea }, ...ideas] });
  };

  const addQueueItem = (text) => {
    if (!text.trim()) return;
    setState({ ...state, queue: [...queue, { id: crypto.randomUUID(), text, done: false }] });
  };

  const toggleQueueItem = (id) => {
    setState({
      ...state,
      queue: queue.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    });
  };

  const deleteQueueItem = (id) => {
    setState({ ...state, queue: queue.filter((item) => item.id !== id) });
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_25%),radial-gradient(circle_at_top_right,rgba(168,85,247,0.15),transparent_30%)]" />
      <div className="relative">
        <header className="sticky top-0 z-40 border-b border-white/10 bg-zinc-950/80 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-zinc-950 font-bold">C</div>
              <div>
                <div className="text-sm text-zinc-400">ClipForge</div>
                <div className="font-semibold">Creator SaaS</div>
              </div>
            </div>
            <nav className="hidden items-center gap-6 md:flex">
              <button onClick={() => setView("landing")} className="text-sm text-zinc-300 hover:text-white">Home</button>
              <button onClick={() => setView("dashboard")} className="text-sm text-zinc-300 hover:text-white">Dashboard</button>
              <a href="#features" className="text-sm text-zinc-300 hover:text-white">Features</a>
              <a href="#pricing" className="text-sm text-zinc-300 hover:text-white">Pricing</a>
            </nav>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="hidden border-white/15 bg-transparent text-white hover:bg-white/10 md:inline-flex" onClick={() => setView("dashboard")}>Preview App</Button>
              <Button className="rounded-2xl">Start Free Trial</Button>
            </div>
          </div>
        </header>

        {view === "landing" ? (
          <Landing onPreview={() => setView("dashboard")} />
        ) : (
          <Dashboard
            state={state}
            setState={setState}
            projects={projects}
            ideas={ideas}
            queue={queue}
            revenueProgress={revenueProgress}
            queueProgress={queueProgress}
            activeUsers={activeUsers}
            clipsCreated={clipsCreated}
            addProject={addProject}
            addIdea={addIdea}
            addQueueItem={addQueueItem}
            toggleQueueItem={toggleQueueItem}
            deleteQueueItem={deleteQueueItem}
            goHome={() => setView("landing")}
          />
        )}
      </div>
    </div>
  );
}

function Landing({ onPreview }) {
  return (
    <main>
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 md:px-6 lg:grid-cols-2 lg:py-24">
        <div className="flex flex-col justify-center gap-6">
          <Badge className="w-fit rounded-full border border-white/10 bg-white/10 px-4 py-1 text-white">Built for creators, streamers, and editors</Badge>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl text-4xl font-bold leading-tight md:text-6xl"
          >
            Turn one long video into a full week of short-form content.
          </motion.h1>
          <p className="max-w-xl text-lg text-zinc-300">
            ClipForge helps creators organize source videos, generate clip hooks, rank ideas, and manage a publishing queue so content becomes a repeatable system.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button className="rounded-2xl px-6 py-6 text-base" onClick={onPreview}>
              Preview Product <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" className="rounded-2xl border-white/15 bg-transparent px-6 py-6 text-base text-white hover:bg-white/10">
              <PlayCircle className="mr-2 h-4 w-4" /> Watch Demo
            </Button>
          </div>
          <div className="flex flex-wrap gap-6 pt-2 text-sm text-zinc-400">
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> 14-day free trial</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Simple creator workflow</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> SaaS-ready design</div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-[28px] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <MetricMini icon={<Video className="h-5 w-5" />} title="Source Videos" value="18" subtext="Ready for repurposing" />
            <MetricMini icon={<Flame className="h-5 w-5" />} title="High-Score Hooks" value="34" subtext="Ranked by potential" />
            <MetricMini icon={<CalendarDays className="h-5 w-5" />} title="Posts Scheduled" value="12" subtext="Across 3 platforms" />
            <MetricMini icon={<TrendingUp className="h-5 w-5" />} title="Publishing Velocity" value="+41%" subtext="This month" />
          </div>
          <div className="mt-4 rounded-[24px] border border-white/10 bg-zinc-900/80 p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-sm text-zinc-400">Today’s workflow</div>
                <div className="text-lg font-semibold">Upload, score, and schedule winning clips</div>
              </div>
              <Badge className="bg-emerald-500/20 text-emerald-300">System On</Badge>
            </div>
            <Progress value={74} />
            <div className="mt-4 grid gap-3 text-sm text-zinc-300">
              <div className="rounded-2xl border border-white/10 p-3">3 podcast clips ready for TikTok</div>
              <div className="rounded-2xl border border-white/10 p-3">2 stream highlight hooks need review</div>
              <div className="rounded-2xl border border-white/10 p-3">1 YouTube Short ready to post tonight</div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-16">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-3xl font-bold md:text-4xl">Everything needed to run a clip system</h2>
          <p className="mt-3 text-zinc-400">ClipForge is positioned like a premium micro-SaaS for creators who want better output without messy spreadsheets and scattered notes.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <FeatureCard icon={<Upload className="h-5 w-5" />} title="Project Intake" description="Track source videos, formats, and status in one clean workspace." />
          <FeatureCard icon={<Wand2 className="h-5 w-5" />} title="Hook Generator" description="Store hook ideas and rank which ones deserve to become clips first." />
          <FeatureCard icon={<Scissors className="h-5 w-5" />} title="Clip Workflow" description="Move from source content to publishable short-form faster." />
          <FeatureCard icon={<CalendarDays className="h-5 w-5" />} title="Publishing Queue" description="Plan what goes out this week across Shorts, Reels, and TikTok." />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <TestimonialCard name="Jalen K." role="Streamer" quote="This made my content workflow feel like an actual business instead of random clips." />
          <TestimonialCard name="Nina R." role="Podcast Producer" quote="I finally had one place to organize source videos, hooks, and posting plans." />
          <TestimonialCard name="Marcus T." role="Editor" quote="It feels clean, fast, and simple enough that clients would actually use it." />
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-16">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">Simple pricing that is easy to sell</h2>
          <p className="mt-3 text-zinc-400">Start with a clean freemium structure, then add AI and team features later.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <PricingCard name="Starter" price="Free" description="For solo creators testing the workflow" features={["2 active projects", "Basic clip queue", "Manual hook tracking"]} cta="Start Free" />
          <PricingCard highlighted name="Pro" price="$19/mo" description="Best for creators publishing weekly" features={["Unlimited projects", "Hook scoring", "Content queue", "Analytics-ready workflow"]} cta="Start Trial" />
          <PricingCard name="Studio" price="$49/mo" description="For editors and creator teams" features={["Multiple workspaces", "Client-ready workflow", "Team seats", "Priority support"]} cta="Book Demo" />
        </div>
      </section>
    </main>
  );
}

function Dashboard({ state, setState, projects, ideas, queue, revenueProgress, queueProgress, activeUsers, clipsCreated, addProject, addIdea, addQueueItem, toggleQueueItem, deleteQueueItem, goHome }) {
  const metrics = [
    { title: "Monthly Revenue", value: `$${state.monthlyRevenue.toLocaleString()}`, icon: <DollarSign className="h-5 w-5" />, subtext: "Recurring revenue" },
    { title: "Active Users", value: activeUsers, icon: <UserPlus className="h-5 w-5" />, subtext: "Current creator accounts" },
    { title: "Clips Created", value: clipsCreated, icon: <Scissors className="h-5 w-5" />, subtext: "Across all projects" },
    { title: "Content Velocity", value: "3.4x", icon: <TrendingUp className="h-5 w-5" />, subtext: "Faster clip production" },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-sm uppercase tracking-[0.2em] text-zinc-400">ClipForge</div>
          <h1 className="text-3xl font-bold md:text-4xl">Creator Dashboard</h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" className="border-white/15 bg-transparent text-white hover:bg-white/10" onClick={goHome}>Back to Site</Button>
          <AddProjectDialog onAdd={addProject} />
          <AddIdeaDialog onAdd={addIdea} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.title} className="rounded-[24px] border-white/10 bg-white/5 text-white">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-sm text-zinc-400">{metric.title}</div>
                  <div className="mt-2 text-3xl font-bold">{metric.value}</div>
                  <div className="mt-1 text-sm text-zinc-500">{metric.subtext}</div>
                </div>
                <div className="rounded-2xl bg-white/10 p-3">{metric.icon}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="rounded-[24px] border-white/10 bg-white/5 text-white xl:col-span-2">
          <CardHeader>
            <CardTitle>Revenue Goal Tracker</CardTitle>
            <CardDescription className="text-zinc-400">Use this to measure traction and early growth.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Progress value={revenueProgress} />
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <Input className="border-white/10 bg-zinc-900 text-white" type="number" value={state.monthlyRevenue} onChange={(e) => setState({ ...state, monthlyRevenue: Number(e.target.value) })} />
              <Input className="border-white/10 bg-zinc-900 text-white" type="number" value={state.revenueGoal} onChange={(e) => setState({ ...state, revenueGoal: Number(e.target.value) })} />
            </div>
            <div className="text-sm text-zinc-400">Current progress: {revenueProgress}% of monthly target.</div>
          </CardContent>
        </Card>

        <Card className="rounded-[24px] border-white/10 bg-white/5 text-white">
          <CardHeader>
            <CardTitle>Weekly Queue</CardTitle>
            <CardDescription className="text-zinc-400">{queueProgress}% complete</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Progress value={queueProgress} />
            {queue.map((item) => (
              <div key={item.id} className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 p-3">
                <button onClick={() => toggleQueueItem(item.id)} className={`text-left text-sm ${item.done ? "line-through text-zinc-500" : "text-zinc-200"}`}>
                  {item.text}
                </button>
                <button onClick={() => deleteQueueItem(item.id)} className="text-zinc-500 hover:text-white"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
            <AddInlineItem onAdd={addQueueItem} placeholder="Add workflow step..." />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="projects" className="mt-6">
        <TabsList className="grid w-full grid-cols-3 rounded-2xl bg-white/5">
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="ideas">Hook Ideas</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="mt-4">
          <Card className="rounded-[24px] border-white/10 bg-white/5 text-white">
            <CardHeader>
              <CardTitle>Source Projects</CardTitle>
              <CardDescription className="text-zinc-400">Track all long-form content ready for clipping.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {projects.map((project) => (
                <div key={project.id} className="grid grid-cols-1 gap-3 rounded-2xl border border-white/10 p-4 md:grid-cols-5 md:items-center">
                  <div>
                    <div className="font-semibold">{project.title}</div>
                    <div className="text-sm text-zinc-500">{project.source}</div>
                  </div>
                  <div><Badge className="bg-white/10 text-zinc-100">{project.format}</Badge></div>
                  <div className="text-sm text-zinc-300">{project.status}</div>
                  <div className="font-semibold">{project.clips} clips</div>
                  <div className="text-right text-emerald-300">Active</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ideas" className="mt-4">
          <Card className="rounded-[24px] border-white/10 bg-white/5 text-white">
            <CardHeader>
              <CardTitle>Hook Library</CardTitle>
              <CardDescription className="text-zinc-400">Save the ideas most likely to turn into strong clips.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {ideas.map((idea) => (
                <div key={idea.id} className="flex flex-col gap-3 rounded-2xl border border-white/10 p-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="font-semibold">{idea.hook}</div>
                    <div className="text-sm text-zinc-500">{idea.platform}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className="bg-white/10 text-zinc-100">{idea.status}</Badge>
                    <div className="rounded-xl bg-emerald-500/15 px-3 py-1 text-sm text-emerald-300">Score {idea.score}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="mt-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <SystemCard icon={<Layers3 className="h-5 w-5" />} title="Collect" text="Upload or log each long-form source piece so nothing gets lost." />
            <SystemCard icon={<Sparkles className="h-5 w-5" />} title="Score" text="Rank hooks and clip concepts before spending time editing." />
            <SystemCard icon={<Clock3 className="h-5 w-5" />} title="Publish" text="Use the queue to keep output consistent across platforms." />
          </div>
        </TabsContent>
      </Tabs>
    </main>
  );
}

function MetricMini({ icon, title, value, subtext }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-zinc-400">{title}</div>
          <div className="mt-2 text-2xl font-bold">{value}</div>
          <div className="mt-1 text-sm text-zinc-500">{subtext}</div>
        </div>
        <div className="rounded-2xl bg-white/10 p-3">{icon}</div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <Card className="rounded-[24px] border-white/10 bg-white/5 text-white">
      <CardContent className="p-6">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">{icon}</div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-zinc-400">{description}</p>
      </CardContent>
    </Card>
  );
}

function TestimonialCard({ name, role, quote }) {
  return (
    <Card className="rounded-[24px] border-white/10 bg-white/5 text-white">
      <CardContent className="p-6">
        <div className="mb-4 flex text-amber-300">
          <StarRow />
        </div>
        <p className="text-zinc-300">“{quote}”</p>
        <div className="mt-5">
          <div className="font-semibold">{name}</div>
          <div className="text-sm text-zinc-500">{role}</div>
        </div>
      </CardContent>
    </Card>
  );
}

function StarRow() {
  return <div className="flex gap-1">{Array.from({ length: 5 }).map((_, i) => <Sparkles key={i} className="h-4 w-4" />)}</div>;
}

function PricingCard({ name, price, description, features, cta, highlighted = false }) {
  return (
    <Card className={`rounded-[28px] border ${highlighted ? "border-violet-400/40 bg-violet-500/10" : "border-white/10 bg-white/5"} text-white`}>
      <CardContent className="p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="text-xl font-semibold">{name}</div>
            <div className="mt-1 text-sm text-zinc-400">{description}</div>
          </div>
          {highlighted && <Badge className="bg-violet-500/20 text-violet-200">Best Value</Badge>}
        </div>
        <div className="mb-6 text-4xl font-bold">{price}</div>
        <div className="space-y-3">
          {features.map((feature) => (
            <div key={feature} className="flex items-center gap-2 text-sm text-zinc-300">
              <CheckCircle2 className="h-4 w-4 text-emerald-300" /> {feature}
            </div>
          ))}
        </div>
        <Button className="mt-6 w-full rounded-2xl">{cta}</Button>
      </CardContent>
    </Card>
  );
}

function SystemCard({ icon, title, text }) {
  return (
    <Card className="rounded-[24px] border-white/10 bg-white/5 text-white">
      <CardContent className="p-6">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">{icon}</div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-zinc-400">{text}</p>
      </CardContent>
    </Card>
  );
}

function AddInlineItem({ onAdd, placeholder }) {
  const [value, setValue] = useState("");
  return (
    <div className="flex gap-2">
      <Input value={value} onChange={(e) => setValue(e.target.value)} className="border-white/10 bg-zinc-900 text-white" placeholder={placeholder} />
      <Button onClick={() => { onAdd(value); setValue(""); }}><Plus className="h-4 w-4" /></Button>
    </div>
  );
}

function AddProjectDialog({ onAdd }) {
  const [title, setTitle] = useState("");
  const [format, setFormat] = useState("Podcast");
  const [source, setSource] = useState("");
  const [status, setStatus] = useState("Ready to Clip");
  const [clips, setClips] = useState("5");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="rounded-2xl"><Plus className="mr-2 h-4 w-4" /> New Project</Button>
      </DialogTrigger>
      <DialogContent className="border-white/10 bg-zinc-950 text-white">
        <DialogHeader>
          <DialogTitle>Add Source Project</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Project title" className="border-white/10 bg-zinc-900 text-white" />
          <Select value={format} onValueChange={setFormat}>
            <SelectTrigger className="border-white/10 bg-zinc-900 text-white"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Podcast">Podcast</SelectItem>
              <SelectItem value="Livestream">Livestream</SelectItem>
              <SelectItem value="Vlog">Vlog</SelectItem>
              <SelectItem value="Interview">Interview</SelectItem>
            </SelectContent>
          </Select>
          <Input value={source} onChange={(e) => setSource(e.target.value)} placeholder="Source description" className="border-white/10 bg-zinc-900 text-white" />
          <Input value={status} onChange={(e) => setStatus(e.target.value)} placeholder="Status" className="border-white/10 bg-zinc-900 text-white" />
          <Input value={clips} onChange={(e) => setClips(e.target.value)} placeholder="Estimated clips" className="border-white/10 bg-zinc-900 text-white" />
          <Button className="w-full" onClick={() => onAdd({ title, format, source, status, clips: Number(clips) || 0 })}>Save Project</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function AddIdeaDialog({ onAdd }) {
  const [hook, setHook] = useState("");
  const [platform, setPlatform] = useState("TikTok");
  const [score, setScore] = useState("85");
  const [status, setStatus] = useState("Ready");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline" className="rounded-2xl border-white/15 bg-transparent text-white hover:bg-white/10"><Plus className="mr-2 h-4 w-4" /> New Hook</Button>
      </DialogTrigger>
      <DialogContent className="border-white/10 bg-zinc-950 text-white">
        <DialogHeader>
          <DialogTitle>Add Hook Idea</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <Textarea value={hook} onChange={(e) => setHook(e.target.value)} placeholder="Enter hook idea" className="min-h-[120px] border-white/10 bg-zinc-900 text-white" />
          <Select value={platform} onValueChange={setPlatform}>
            <SelectTrigger className="border-white/10 bg-zinc-900 text-white"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="TikTok">TikTok</SelectItem>
              <SelectItem value="Instagram Reels">Instagram Reels</SelectItem>
              <SelectItem value="YouTube Shorts">YouTube Shorts</SelectItem>
            </SelectContent>
          </Select>
          <Input value={score} onChange={(e) => setScore(e.target.value)} placeholder="Score" className="border-white/10 bg-zinc-900 text-white" />
          <Input value={status} onChange={(e) => setStatus(e.target.value)} placeholder="Status" className="border-white/10 bg-zinc-900 text-white" />
          <Button className="w-full" onClick={() => onAdd({ hook, platform, score: Number(score) || 0, status })}>Save Hook</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
