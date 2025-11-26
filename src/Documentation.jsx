import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, ArrowLeft, Code, Settings, Zap, Key, CheckCircle } from 'lucide-react';

const Documentation = ({ onBack }) => {
  const Section = ({ title, children, icon: Icon }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-12"
    >
      <div className="flex items-center gap-3 mb-4">
        {Icon && <Icon className="w-6 h-6 text-violet-400" />}
        <h2 className="text-3xl font-bold">{title}</h2>
      </div>
      <div className="prose prose-invert max-w-none">
        {children}
      </div>
    </motion.div>
  );

  const CodeBlock = ({ children, language = "bash" }) => (
    <div className="bg-gray-950 rounded-lg border border-gray-800 overflow-hidden my-4">
      <div className="px-4 py-2 bg-gray-900 border-b border-gray-800 text-sm text-gray-400">
        {language}
      </div>
      <pre className="p-4 overflow-x-auto">
        <code className="text-sm text-gray-300">{children}</code>
      </pre>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-purple-500/5 to-fuchsia-500/5" />
      </div>

      {/* Header */}
      <div className="relative z-10 border-b border-gray-800/50 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            CommitCraft Documentation
          </h1>
          <p className="text-xl text-gray-400">
            Everything you need to know about using CommitCraft
          </p>
        </motion.div>

        <Section title="✨ Features" icon={Sparkles}>
          <div className="grid md:grid-cols-2 gap-4 not-prose">
            {[
              '🤖 AI-Generated Commits - Uses Google Gemini to analyze your changes',
              '⚡ Lightning Fast - Generate professional commit messages in seconds',
              '📝 Conventional Commits - Follows best practices automatically',
              '🎨 Beautiful CLI - Clean, colorful interface with spinner animations',
              '⚙️ Simple Setup - Just add your Gemini API key and go'
            ].map((feature, i) => (
              <div key={i} className="flex items-start gap-2 text-gray-300">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="🚀 Installation" icon={Terminal}>
          <p className="text-gray-300 mb-4">
            Install CommitCraft globally using npm:
          </p>
          <CodeBlock>npm install -g commitcraft-cli</CodeBlock>
          <div className="bg-violet-500/10 border border-violet-500/20 rounded-lg p-4 my-4">
            <p className="text-violet-300 text-sm">
              <strong>Note:</strong> Node.js version 14.0.0 or higher is required.
            </p>
          </div>
        </Section>

        <Section title="📖 Usage" icon={Code}>
          <h3 className="text-2xl font-semibold mb-3 text-white">Initial Setup</h3>
          <p className="text-gray-300 mb-4">
            Before using CommitCraft, you need to configure it with your Google Gemini API key:
          </p>
          <CodeBlock>commitcraft init</CodeBlock>
          <p className="text-gray-300 mb-4">
            This will prompt you to enter your Google Gemini API key. Get your free API key at:{' '}
            <a 
              href="https://aistudio.google.com/app/apikey" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-violet-400 hover:text-violet-300 underline"
            >
              https://aistudio.google.com/app/apikey
            </a>
          </p>

          <h3 className="text-2xl font-semibold mb-3 mt-8 text-white">Generate Commit Messages</h3>
          <ol className="list-decimal list-inside space-y-4 text-gray-300">
            <li>
              <strong className="text-white">Stage your changes:</strong>
              <CodeBlock>git add .</CodeBlock>
              <p className="ml-6 text-sm text-gray-400">Or stage specific files: git add src/feature.js</p>
            </li>
            <li>
              <strong className="text-white">Generate commit message:</strong>
              <CodeBlock>commitcraft</CodeBlock>
              <p className="ml-6 text-sm text-gray-400">CommitCraft will analyze your staged changes and generate a commit message.</p>
            </li>
            <li>
              <strong className="text-white">Review and commit:</strong>
              <p className="ml-6 text-sm text-gray-400">Choose to accept or cancel the generated message from the interactive prompt.</p>
            </li>
          </ol>

          <h3 className="text-2xl font-semibold mb-3 mt-8 text-white">Auto-Commit</h3>
          <p className="text-gray-300 mb-4">
            Skip the confirmation and commit automatically:
          </p>
          <CodeBlock>commitcraft --auto</CodeBlock>
          <p className="text-gray-300 mb-2">Or use the shorthand:</p>
          <CodeBlock>commitcraft -a</CodeBlock>
        </Section>

        <Section title="🎨 Example" icon={Zap}>
          <p className="text-gray-300 mb-4">
            Here's what a typical CommitCraft session looks like:
          </p>
          <div className="bg-gray-950 rounded-lg border border-gray-800 p-6 font-mono text-sm">
            <div className="text-green-400">$ git add src/features/auth.js</div>
            <div className="text-green-400 mt-2">$ commitcraft</div>
            <div className="mt-4 text-violet-400">🎯 COMMITCRAFT</div>
            <div className="text-gray-500">════════════════════════════════════════════════════════════</div>
            <div className="mt-4 text-green-400">✔ Done!</div>
            <div className="mt-4 text-white">📝 COMMIT MESSAGE:</div>
            <div className="mt-2 text-violet-300">feat(auth): Add JWT token validation middleware</div>
            <div className="mt-4 text-gray-400">? Action? <span className="text-green-400">✓ Commit</span></div>
            <div className="mt-2 text-green-400">✓ Committed! 🎉</div>
          </div>
        </Section>

        <Section title="⚙️ Configuration" icon={Settings}>
          <p className="text-gray-300 mb-4">
            CommitCraft stores your configuration in <code className="text-violet-400 bg-gray-900 px-2 py-1 rounded">~/.commitcraftrc</code>
          </p>
          <h3 className="text-xl font-semibold mb-3 text-white">Default Settings:</h3>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li><strong className="text-white">Provider:</strong> gemini</li>
            <li><strong className="text-white">Model:</strong> gemini-2.5-flash</li>
            <li><strong className="text-white">Temperature:</strong> 0.7</li>
            <li><strong className="text-white">Max Tokens:</strong> 1000</li>
          </ul>
        </Section>

        <Section title="🔑 API Key" icon={Key}>
          <p className="text-gray-300 mb-4">
            CommitCraft uses Google Gemini API. Follow these steps to get your free API key:
          </p>
          <ol className="list-decimal list-inside space-y-3 text-gray-300">
            <li>
              Visit{' '}
              <a 
                href="https://aistudio.google.com/app/apikey" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-violet-400 hover:text-violet-300 underline"
              >
                https://aistudio.google.com/app/apikey
              </a>
            </li>
            <li>Sign in with your Google account</li>
            <li>Create a new API key</li>
            <li>Run <code className="text-violet-400 bg-gray-900 px-2 py-1 rounded">commitcraft init</code> and paste your key</li>
          </ol>
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-4 mt-4">
            <p className="text-yellow-300 text-sm">
              <strong>Security:</strong> Your API key is stored locally in your home directory and never shared.
            </p>
          </div>
        </Section>

        <Section title="📋 Requirements">
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li><strong className="text-white">Node.js:</strong> {'>'}= 14.0.0</li>
            <li><strong className="text-white">Git:</strong> Must be in a Git repository</li>
            <li><strong className="text-white">API Key:</strong> Google Gemini API key (free tier available)</li>
          </ul>
        </Section>

        <Section title="🙏 Credits">
          <p className="text-gray-300 mb-4">
            Built with ❤️ using:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-300">
            <li>Google Gemini AI</li>
            <li>Commander.js</li>
            <li>Inquirer.js</li>
            <li>Chalk</li>
            <li>Ora</li>
          </ul>
          <p className="text-gray-400 mt-6 italic">
            Made by Pawan, for developers 🚀
          </p>
        </Section>

        <div className="mt-12 p-6 bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 rounded-lg">
          <h3 className="text-xl font-semibold mb-2 text-white">Need Help?</h3>
          <p className="text-gray-300 mb-4">
            If you encounter any issues or have questions, feel free to:
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://github.com/Cintu07/commitcraft/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gray-900 hover:bg-gray-800 rounded-lg border border-gray-800 transition-colors"
            >
              Open an Issue
            </a>
            <a
              href="mailto:pawankalyan1892@gmail.com"
              className="px-4 py-2 bg-gray-900 hover:bg-gray-800 rounded-lg border border-gray-800 transition-colors"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Documentation;
