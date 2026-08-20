import { Suspense, useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Text3D, Center, Float, Environment, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Users, Trophy, Sparkles as SparklesIcon } from 'lucide-react';
import ParticleNetwork from '@/components/ParticleNetwork';
import ScrollReveal from '@/components/ScrollReveal';
import fontJson from '@/assets/helvetiker_bold.typeface.json';

/**
 * Home Page — The 3D Launch Experience.
 *
 * Hero sequence:
 *   1. "Innovate." types/fades in
 *   2. "Create." types/fades in
 *   3. Both morph/explode into a massive 3D "ITSA" logo
 *   4. Full name renders below in interactive 3D-reactive text
 *
 * Background: interactive particle network following cursor / scroll.
 */

// ─── 3D Hero Scene ──────────────────────────────────────────────

const STAGES = {
  INNOVATE: 0,
  CREATE: 1,
  MORPH: 2,
  LOGO: 3,
} as const;

type Stage = (typeof STAGES)[keyof typeof STAGES];

function MorphingHero() {
  const groupRef = useRef<THREE.Group>(null);
  const innovadeRef = useRef<THREE.Group>(null);
  const createRef = useRef<THREE.Group>(null);
  const logoRef = useRef<THREE.Group>(null);
  const fullNameRef = useRef<THREE.Group>(null);
  const [stage, setStage] = useState<Stage>(STAGES.INNOVATE);
  const { viewport } = useThree();

  // Stage progression timeline
  useEffect(() => {
    const timers = [
      setTimeout(() => setStage(STAGES.CREATE), 1800),
      setTimeout(() => setStage(STAGES.MORPH), 3600),
      setTimeout(() => setStage(STAGES.LOGO), 5200),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  // Mouse reactivity
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 0.5;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 0.3;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      // Subtle parallax following mouse
      groupRef.current.rotation.y += (mouse.current.x - groupRef.current.rotation.y) * 0.05;
      groupRef.current.rotation.x += (-mouse.current.y - groupRef.current.rotation.x) * 0.05;
    }

    // Stage-based animations
    const innovadeOpacity = stage <= STAGES.CREATE ? 1 : Math.max(0, 1 - (stage - STAGES.CREATE));
    const createOpacity = stage === STAGES.CREATE ? 1 : stage >= STAGES.MORPH ? 0 : stage === STAGES.INNOVATE ? 0 : 1;
    const logoOpacity = stage >= STAGES.MORPH ? Math.min(1, (stage - STAGES.MORPH) * 2) : 0;
    const fullNameOpacity = stage >= STAGES.LOGO ? Math.min(1, (stage - STAGES.LOGO) * 2) : 0;

    if (innovadeRef.current) {
      innovadeRef.current.scale.setScalar(innovadeOpacity);
      innovadeRef.current.position.y = 1.2 + (1 - innovadeOpacity) * 3;
    }
    if (createRef.current) {
      createRef.current.scale.setScalar(createOpacity);
      createRef.current.position.y = -0.8 + (1 - createOpacity) * -3;
    }
    if (logoRef.current) {
      const targetScale = logoOpacity;
      logoRef.current.scale.setScalar(targetScale);
      // Gentle floating
      logoRef.current.position.y = Math.sin(t * 0.8) * 0.15;
    }
    if (fullNameRef.current) {
      fullNameRef.current.scale.setScalar(fullNameOpacity);
    }
  });

  // Scale text based on viewport for responsiveness
  const baseScale = Math.min(viewport.width / 8, 1);

  return (
    <group ref={groupRef} scale={baseScale}>
      {/* Innovate */}
      <group ref={innovadeRef}>
        <Center>
          <Text3D
            font={fontJson as unknown as string}
            size={0.8}
            height={0.15}
            curveSegments={12}
            bevelEnabled
            bevelThickness={0.02}
            bevelSize={0.02}
            bevelSegments={5}
          >
            Innovate.
            <meshStandardMaterial
              color="#00f0ff"
              emissive="#00f0ff"
              emissiveIntensity={0.4}
              metalness={0.8}
              roughness={0.2}
            />
          </Text3D>
        </Center>
      </group>

      {/* Create */}
      <group ref={createRef}>
        <Center>
          <Text3D
            font={fontJson as unknown as string}
            size={0.8}
            height={0.15}
            curveSegments={12}
            bevelEnabled
            bevelThickness={0.02}
            bevelSize={0.02}
            bevelSegments={5}
          >
            Create.
            <meshStandardMaterial
              color="#00ff9d"
              emissive="#00ff9d"
              emissiveIntensity={0.4}
              metalness={0.8}
              roughness={0.2}
            />
          </Text3D>
        </Center>
      </group>

      {/* ITSA Logo */}
      <group ref={logoRef} scale={0}>
        <Center>
          <Text3D
            font={fontJson as unknown as string}
            size={1.6}
            height={0.3}
            curveSegments={16}
            bevelEnabled
            bevelThickness={0.04}
            bevelSize={0.04}
            bevelSegments={8}
          >
            ITSA
            <meshStandardMaterial
              color="#00f0ff"
              emissive="#3b82f6"
              emissiveIntensity={0.5}
              metalness={0.9}
              roughness={0.1}
            />
          </Text3D>
        </Center>
      </group>

      {/* Full Name */}
      <group ref={fullNameRef} position={[0, -1.8, 0]} scale={0}>
        <Center>
          <Text3D
            font={fontJson as unknown as string}
            size={0.28}
            height={0.06}
            curveSegments={8}
            bevelEnabled
            bevelThickness={0.01}
            bevelSize={0.01}
            bevelSegments={3}
          >
            Information Technology
            <meshStandardMaterial
              color="#ffffff"
              emissive="#00f0ff"
              emissiveIntensity={0.2}
              metalness={0.6}
              roughness={0.3}
            />
          </Text3D>
        </Center>
        <Center position={[0, -0.5, 0]}>
          <Text3D
            font={fontJson as unknown as string}
            size={0.28}
            height={0.06}
            curveSegments={8}
            bevelEnabled
            bevelThickness={0.01}
            bevelSize={0.01}
            bevelSegments={3}
          >
            Student Association
            <meshStandardMaterial
              color="#ffffff"
              emissive="#00ff9d"
              emissiveIntensity={0.2}
              metalness={0.6}
              roughness={0.3}
            />
          </Text3D>
        </Center>
      </group>
    </group>
  );
}

function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00f0ff" />
      <pointLight position={[-10, -10, 5]} intensity={0.6} color="#00ff9d" />
      <spotLight position={[0, 5, 5]} intensity={0.8} angle={0.3} penumbra={1} color="#3b82f6" />

      <Suspense fallback={null}>
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <MorphingHero />
        </Float>
        <Sparkles count={60} scale={8} size={3} speed={0.4} color="#00f0ff" opacity={0.6} />
        <Environment preset="night" />
      </Suspense>
    </Canvas>
  );
}

// ─── Feature Cards ──────────────────────────────────────────────

const features = [
  { icon: Calendar, title: 'Events', desc: 'Hackathons, workshops, and tech talks that push boundaries.', link: '/events' },
  { icon: Users, title: 'Team', desc: 'A passionate community of innovators and creators.', link: '/team' },
  { icon: Trophy, title: 'Achievements', desc: 'Recognized excellence at national and state levels.', link: '/achievements' },
  { icon: SparklesIcon, title: 'Gallery', desc: 'Moments captured from our journey of innovation.', link: '/gallery' },
];

// ─── Stats ──────────────────────────────────────────────────────

const stats = [
  { value: '500+', label: 'Members' },
  { value: '50+', label: 'Events Hosted' },
  { value: '20+', label: 'Awards Won' },
  { value: '5', label: 'Years Active' },
];

// ─── Page Component ─────────────────────────────────────────────

export default function Home() {
  return (
    <div className="relative min-h-screen">
      {/* Particle Background */}
      <div className="fixed inset-0 z-0">
        <ParticleNetwork />
      </div>

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center">
        <div className="absolute inset-0 z-10">
          <HeroScene />
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-float">
          <span className="text-white/40 text-xs font-mono uppercase tracking-widest">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
            <div className="w-1 h-2 rounded-full bg-neon-cyan animate-bounce" />
          </div>
        </div>
      </section>

      {/* Full Name Section (HTML fallback for SEO + accessibility) */}
      <section className="relative z-10 py-20 px-4 text-center">
        <ScrollReveal>
          <p className="text-white/40 font-mono text-sm uppercase tracking-[0.3em] mb-4">PCCOE presents</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl gradient-text mb-3">
            Information Technology Student Association
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            We are a community of dreamers, builders, and innovators. From competitive programming to
            groundbreaking hackathons, ITSA is where passion meets technology.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link to="/about" className="btn-primary" data-cursor="link">
              Discover ITSA <ArrowRight size={18} />
            </Link>
            <Link to="/events" className="btn-ghost" data-cursor="link">
              Upcoming Events
            </Link>
          </div>
        </ScrollReveal>
      </section>

      {/* Stats */}
      <section className="relative z-10 py-12 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <ScrollReveal key={s.label} delay={i * 0.1}>
              <div className="glass p-6 text-center hover:border-neon-cyan/40 transition-all duration-300 group">
                <p className="font-display font-bold text-3xl sm:text-4xl gradient-text group-hover:scale-110 transition-transform">
                  {s.value}
                </p>
                <p className="text-white/50 text-sm mt-2 uppercase tracking-wider">{s.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Feature Cards */}
      <section className="relative z-10 py-16 px-4 sm:px-6">
        <ScrollReveal>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-center mb-12">
            What We <span className="gradient-text">Do</span>
          </h3>
        </ScrollReveal>
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 0.1}>
              <Link to={f.link} data-cursor="link" className="block group h-full">
                <div className="glass p-6 h-full hover:border-neon-cyan/40 hover:shadow-[0_0_30px_rgba(0,240,255,0.15)] transition-all duration-300 hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-blue/20 flex items-center justify-center mb-4 group-hover:from-neon-cyan/30 group-hover:to-neon-blue/30 transition-all">
                    <f.icon size={24} className="text-neon-cyan" />
                  </div>
                  <h4 className="font-display font-semibold text-lg mb-2 group-hover:text-neon-cyan transition-colors">
                    {f.title}
                  </h4>
                  <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-20 px-4 sm:px-6">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto glass-strong p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-neon-cyan/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-neon-green/20 blur-3xl" />
            <h3 className="font-display font-bold text-2xl sm:text-3xl mb-4 relative">
              Ready to <span className="gradient-text">Innovate</span> with us?
            </h3>
            <p className="text-white/60 mb-6 relative">
              Join ITSA and be part of a community that turns ideas into reality.
            </p>
            <Link to="/contact" className="btn-primary relative" data-cursor="link">
              Get in Touch <ArrowRight size={18} />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
