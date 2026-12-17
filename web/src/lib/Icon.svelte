<!-- Icon.svelte - line icons from Lucide (lucide.dev, ISC license), drawn inline so they follow the text color.
     The app uses its own short names; each maps to one Lucide icon, so every icon shares the same 24px grid, 2px
     stroke and corner style. Only the coin is our own: the gold currency mark.
     Drafted with help from Claude (AI); reviewed and modified by the team. -->
<script>
  import {
    House, Gamepad2, RefreshCw, GraduationCap, BookOpen, Trophy, Settings, Info, Users, Bot, User, Zap, Lightbulb,
    PlayingCardsFan, Puzzle, Link, Brain, Flame, Star, Target, Eye, EyeOff, Lock, Check, X, ArrowRight, ChevronLeft,
    ChevronRight, Search, Sun, Moon, Monitor, Type, Contrast, LogOut, Sparkles, Globe, Bookmark, Folder, Plus, Pencil,
    Trash2, ChevronDown, WandSparkles, Ellipsis, Clock, Gift, CircleAlert, Smartphone, Copy, KeyRound,
    MessageSquareWarning, Bug, Send, Layers,
    Atom, Cog, FlaskConical, Cpu, Ruler, Calculator, Code, Dna, HeartPulse, Microscope, Rocket, Magnet, Leaf, Mountain,
    Music, Palette, Coffee, Wrench, Telescope, Feather, Heart, Library, Gem, Store,
  } from "lucide";

  let { name, size = 20, stroke = 2 } = $props();

  const ICONS = {
    home: House, play: Gamepad2, refresh: RefreshCw, cap: GraduationCap, book: BookOpen, trophy: Trophy,
    gear: Settings, info: Info, users: Users, bot: Bot, user: User, bolt: Zap,
    quiz: Lightbulb, cards: PlayingCardsFan, match: Puzzle, link: Link, brain: Brain,
    flame: Flame, star: Star, target: Target, eye: Eye, "eye-off": EyeOff, lock: Lock, check: Check, x: X,
    arrow: ArrowRight, back: ChevronLeft, chevron: ChevronRight, down: ChevronDown, search: Search,
    sun: Sun, moon: Moon, monitor: Monitor, letter: Type, half: Contrast, door: LogOut, sparkle: Sparkles,
    globe: Globe, bookmark: Bookmark, "bookmark-fill": Bookmark, folder: Folder, plus: Plus, pencil: Pencil,
    trash: Trash2, wand: WandSparkles, more: Ellipsis, clock: Clock, gift: Gift, alert: CircleAlert, phone: Smartphone, copy: Copy, key: KeyRound,
    feedback: MessageSquareWarning, bug: Bug, send: Send, layers: Layers,
    // Avatar icons and badges (server/looks.js names them).
    atom: Atom, cog: Cog, flask: FlaskConical, cpu: Cpu, ruler: Ruler, calculator: Calculator, bulb: Lightbulb, code: Code,
    dna: Dna, "heart-pulse": HeartPulse, microscope: Microscope, rocket: Rocket, zap: Zap, magnet: Magnet, leaf: Leaf,
    mountain: Mountain, music: Music, palette: Palette, puzzle: Puzzle, coffee: Coffee, wrench: Wrench, telescope: Telescope,
    feather: Feather, heart: Heart, library: Library, gem: Gem, store: Store,
  };
  const nodes = $derived(ICONS[name] || []);
  // Callers pass strokes tuned for the old icons (1.8 normal, 2.2-3 bold); Lucide reads best at 2, a little heavier when asked.
  const width = $derived(stroke >= 2.4 ? 2.5 : stroke > 2 ? 2.25 : 2);
</script>

<svg class="icon" width={size} height={size} viewBox="0 0 24 24" fill={name === "bookmark-fill" ? "currentColor" : "none"}
  stroke="currentColor" stroke-width={width} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  {#if name === "coin"}
    <circle cx="12" cy="12" r="9" fill="#f5c542" stroke="#c99a2e" stroke-width="1.6" />
    <circle cx="12" cy="12" r="5" fill="none" stroke="#c99a2e" stroke-width="1.6" />
  {:else}
    {#each nodes as [tag, attrs]}
      <svelte:element this={tag} {...attrs} />
    {/each}
  {/if}
</svg>

<style>
  .icon { flex: none; display: block; }
</style>
