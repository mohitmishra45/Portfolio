import React, { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CodingProfile from './components/CodingProfile';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

const API_BASE = 'http://localhost:5000/api';

function App() {
  const [data, setData] = useState(null);
  const [liveStats, setLiveStats] = useState({ leetcode: null, hackerrank: null, gfg: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch static portfolio data
    fetch(`${API_BASE}/portfolio`)
      .then(res => res.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(err => { console.error("Portfolio fetch error:", err); setLoading(false); });

    // Fetch live LeetCode stats
    fetch(`${API_BASE}/live/leetcode`)
      .then(res => res.json())
      .then(stats => {
        if (!stats.error) setLiveStats(prev => ({ ...prev, leetcode: stats }));
      })
      .catch(() => { });

    // Fetch live HackerRank stats
    fetch(`${API_BASE}/live/hackerrank`)
      .then(res => res.json())
      .then(stats => {
        if (!stats.error) setLiveStats(prev => ({ ...prev, hackerrank: stats }));
      })
      .catch(() => { });

    // Fetch live GFG stats
    fetch(`${API_BASE}/live/gfg`)
      .then(res => res.json())
      .then(stats => {
        if (!stats.error) setLiveStats(prev => ({ ...prev, gfg: stats }));
      })
      .catch(() => { });
  }, []);

  // Merge live stats into coding data
  const codingData = data?.coding ? { ...data.coding } : {};
  if (liveStats.leetcode) {
    codingData.leetcode = {
      solved: liveStats.leetcode.solved,
      easy: liveStats.leetcode.easy,
      med: liveStats.leetcode.med,
      hard: liveStats.leetcode.hard,
    };
  }
  if (liveStats.hackerrank) {
    codingData.hackerrank = {
      ...codingData.hackerrank,
      solved: liveStats.hackerrank.solved,
      badges: liveStats.hackerrank.badges,
      skills: liveStats.hackerrank.skills || codingData.hackerrank?.skills,
    };
  }
  if (liveStats.gfg) {
    codingData.gfg = {
      ...codingData.gfg,
      solved: liveStats.gfg.solved,
    };
  }

  // Compute total problems solved
  const totalSolved = (codingData.leetcode?.solved || 0) +
    (codingData.hackerrank?.solved || 0) +
    (codingData.gfg?.solved || 0);

  const aboutData = data?.about ? {
    ...data.about,
    stats: {
      ...data.about.stats,
      problemsSolved: String(totalSolved || data?.about?.stats?.problemsSolved || '244'),
    }
  } : data?.about;

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f]">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-400 text-lg">Loading portfolio...</p>
      </div>
    </div>
  );

  return (
    <>
      <ParticleBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero data={data?.hero} />
        <About data={aboutData} />
        <Experience data={data?.experience} />
        <Skills data={data?.skills} />
        <CodingProfile data={codingData} liveStats={liveStats} />
        <Projects data={data?.projects} />
        <Achievements achievementsData={data?.achievements} certsData={data?.certifications} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
