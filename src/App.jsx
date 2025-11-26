import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Sparkles, Code, GitBranch, Zap, Github, CheckCircle2, ArrowRight, Copy, Check } from 'lucide-react';
import Documentation from './Documentation';

// Animated Grid Background Component
const GridBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-purple-500/5 to-fuchsia-500/5" />
      <div 
        className="absolute inset-0" 
        style={{
          backgroundImage: `
            linear-gradient(to right, rgb(139 92 246 / 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgb(139 92 246 / 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  );
};

// Typing Animation Component
const TypingText = ({ texts, className = "" }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const text = texts[currentTextIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (currentText.length < text.length) {
          setCurrentText(text.slice(0, currentText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (currentText.length > 0) {
          setCurrentText(currentText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentTextIndex((currentTextIndex + 1) % texts.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentTextIndex, texts]);

  return (
    <span className={className}>
      {currentText}
      <motion.span
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity }}
        className="inline-block w-0.5 h-8 bg-violet-500 ml-1"
      />
    </span>
  );
};

// Feature Card Component
const FeatureCard = ({ icon: Icon, title, description, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 rounded-2xl p-6 hover:border-violet-500/50 transition-all duration-300 h-full flex flex-col">
        <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center mb-4">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

// Shimmer Text Component
const ShimmerText = ({ children, className = "" }) => {
  return (
    <span className={`relative inline-block ${className}`}>
      <span className="relative z-10 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent bg-[length:200%_auto] animate-shimmer">
        {children}
      </span>
    </span>
  );
};

// Code Preview Component
const CodePreview = () => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative max-w-2xl mx-auto"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-violet-500/20 to-fuchsia-500/20 rounded-xl blur-2xl" />
      <div className="relative bg-gray-950 rounded-xl border border-gray-800 overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <span className="text-sm text-gray-500 ml-4">terminal</span>
        </div>
        <div className="p-6 font-mono text-sm">
          <motion.div 
            className="flex items-center gap-2 text-green-400"
            animate={{ opacity: isHovered ? [1, 0.7, 1] : 1 }}
            transition={{ duration: 1, repeat: isHovered ? Infinity : 0 }}
          >
            <span>$</span>
            <span>commitcraft</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-gray-400"
          >
            <div className="flex items-start gap-2">
              <Sparkles className="w-4 h-4 mt-1 text-violet-400" />
              <div>
                <div className="text-violet-400 mb-2">AI is analyzing your changes...</div>
                <div className="text-green-400 mt-2">✓ Generated commit message:</div>
                <div className="mt-2 text-white bg-gray-900 rounded p-3 border border-gray-800">
                  <div className="text-violet-400">feat(auth): implement OAuth2 authentication flow</div>
                  <div className="text-gray-500 mt-2 text-xs">
                    - Add Google and GitHub OAuth providers<br />
                    - Implement JWT token generation<br />
                    - Add user session management
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

function App() {
  const [showDocs, setShowDocs] = useState(false);
  const [copied, setCopied] = useState(false);
  
  const handleCopy = () => {
    navigator.clipboard.writeText('npm install -g commitcraft-cli');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (showDocs) {
    return <Documentation onBack={() => setShowDocs(false)} />;
  }

  const commitExamples = [
    "feat: add user authentication",
    "fix: resolve memory leak in cache",
    "refactor: optimize database queries",
    "docs: update API documentation",
  ];

  const features = [
    {
      icon: Sparkles,
      title: "Google Gemini AI",
      description: "Powered by Google Gemini 2.5 Flash to analyze your code changes and generate meaningful commit messages.",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Generate professional commit messages in seconds with a beautiful CLI interface and spinner animations.",
    },
    {
      icon: Code,
      title: "Conventional Commits",
      description: "Automatically follows conventional commit best practices to keep your commit history clean and organized.",
    },
    {
      icon: GitBranch,
      title: "Simple Setup",
      description: "Just add your Gemini API key and go. Works seamlessly with any Git repository.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <GridBackground />
      
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="relative z-10 border-b border-gray-800/50 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Terminal className="w-6 h-6 text-violet-400" />
              <span className="text-xl font-bold">CommitCraft</span>
            </div>
            <motion.a
              href="https://github.com/Cintu07"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-gray-800 rounded-lg border border-gray-800 transition-colors"
            >
              <Github className="w-5 h-5" />
              <span>GitHub</span>
            </motion.a>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-500/10 border border-violet-500/20 rounded-full text-sm text-violet-400 mb-8">
                <Sparkles className="w-4 h-4" />
                <span>AI-Powered Commit Messages</span>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-6xl md:text-7xl font-bold mb-6 leading-tight"
            >
              Never Write a{' '}
              <ShimmerText>
                Commit Message
              </ShimmerText>
              {' '}Again
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto"
            >
              CommitCraft analyzes your code changes and generates perfect, conventional commit messages using AI. 
              Save time and maintain a clean commit history.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20"
            >
              <motion.a
                href="#install"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-lg font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-violet-500/50 transition-all"
              >
                <Terminal className="w-5 h-5" />
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <motion.a
                href="https://github.com/Cintu07/commitcraft"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gray-900 hover:bg-gray-800 rounded-lg font-semibold border border-gray-800 transition-colors"
              >
                View on GitHub
              </motion.a>
            </motion.div>

            <CodePreview />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why <ShimmerText>CommitCraft</ShimmerText>?
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Powerful features that make your Git workflow smoother and more productive
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Installation Section */}
      <section id="install" className="relative z-10 py-32 px-6 bg-gradient-to-b from-transparent to-gray-950/50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get Started in <ShimmerText>Seconds</ShimmerText>
            </h2>
            <p className="text-xl text-gray-400">
              Install CommitCraft with a single command
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gray-950 rounded-xl border border-gray-800 overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-violet-400" />
                <span className="text-sm text-gray-400">Installation</span>
              </div>
              <button 
                onClick={handleCopy}
                className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-green-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
            <div className="p-6 font-mono text-lg">
              <div className="text-green-400">$ npm install -g commitcraft-cli</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-12 grid gap-4"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-1">Configure Google Gemini API</h3>
                <p className="text-gray-400">Set up your free Google Gemini API key to power the AI commit generation</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-1">Stage your changes</h3>
                <p className="text-gray-400">Use git add to stage the files you want to commit</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-1">Run commitcraft</h3>
                <p className="text-gray-400">Let AI generate the perfect commit message for your changes</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-gray-800/50 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-violet-400" />
              <span className="font-semibold">CommitCraft</span>
              <span className="text-gray-600">•</span>
              <span className="text-gray-400 text-sm">AI-Powered Commits</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-400">
              <a href="https://github.com/Cintu07/commitcraft" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                GitHub
              </a>
              <button onClick={() => setShowDocs(true)} className="hover:text-white transition-colors">
                Documentation
              </button>
              <a href="mailto:pawankalyan1892@gmail.com" className="hover:text-white transition-colors">
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
