import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, MessageCircle } from 'lucide-react';

interface Message {
  id: string;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
}

const CHALLENGES = [
  'Generating more leads',
  'Managing operations',
  'Customer support',
  'Automating workflows',
  'Building software',
  'Improving online presence',
  'Something else'
];

const INITIAL_MESSAGE = `Welcome to ThreeCircuits.

Before recommending any solution, we'd like to understand your business better.

What challenge are you currently facing?`;

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: INITIAL_MESSAGE,
      timestamp: new Date(),
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [selectedChallenge, setSelectedChallenge] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleChallengeSelect = (challenge: string) => {
    setSelectedChallenge(challenge);
    
    // Add user message
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      type: 'user',
      content: challenge,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);

    // Simulate bot response
    setTimeout(() => {
      const botResponses: { [key: string]: string } = {
        'Generating more leads': `Great! Lead generation is a priority for many businesses. To better assist you, could you tell us:
        
1. What industry are you in?
2. What's your current lead generation method?
3. What's your target monthly lead count?

Once we understand these, we can recommend tailored solutions.`,
        'Managing operations': `Operations management is key to scaling efficiently. Help us understand better:

1. What's your team size?
2. What operational challenges are you facing?
3. Are you looking to automate, streamline, or both?

Let's find the right solution for your needs.`,
        'Customer support': `Customer support excellence builds loyalty. To help you better:

1. How many customer inquiries do you handle monthly?
2. What's your current support channel?
3. Are you looking to reduce response time or improve satisfaction?

We can recommend the best approach.`,
        'Automating workflows': `Workflow automation saves time and reduces errors. Tell us:

1. Which processes are you looking to automate?
2. What tools are you currently using?
3. What's your automation budget?

Let's design an efficient workflow solution.`,
        'Building software': `Software development is our specialty! Help us understand:

1. What type of software do you need?
2. Do you have an existing product or starting from scratch?
3. What's your timeline and budget?

Let's bring your vision to life.`,
        'Improving online presence': `Online presence is crucial for growth. We'd like to know:

1. What's your main goal - visibility, engagement, or sales?
2. What channels are you currently on?
3. Who's your target audience?

Let's enhance your digital footprint.`,
        'Something else': `We'd love to hear more about your unique challenge! 

Please describe:
1. What's the main problem you're trying to solve?
2. How is it affecting your business?
3. What outcome would success look like?

Our team will find the best solution for you.`
      };

      const response = botResponses[challenge] || `Thank you for sharing that challenge. Our team specializes in solving exactly these kinds of problems. 

Would you like to schedule a consultation call to discuss your specific needs? Our consultants can provide personalized recommendations tailored to your business.

You can also contact us at contact@threecircuits.com or call us to get started.`;

      const botMsg: Message = {
        id: `msg-${Date.now()}`,
        type: 'bot',
        content: response,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMsg]);
    }, 500);
  };

  const handleSendMessage = () => {
    if (!userInput.trim()) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      type: 'user',
      content: userInput,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setUserInput('');
    setIsLoading(true);

    // Simulate bot thinking and response
    setTimeout(() => {
      const botResponses = [
        `Thank you for that information. Based on what you've shared, I'd recommend exploring our services. Our team has extensive experience in similar scenarios and can provide customized solutions.

Would you like to schedule a consultation with one of our business consultants?`,
        `That's valuable context. At ThreeCircuits, we've helped businesses overcome similar challenges. Let's dive deeper during a discovery call where we can assess your specific needs and recommend the best path forward.

When would be a good time for a brief consultation?`,
        `I appreciate you sharing those details. Our approach is customized to your unique business needs. I'd like to connect you with our team who can provide expert guidance.

Ready to take the next step? Let's schedule a call.`
      ];

      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      
      const botMsg: Message = {
        id: `msg-${Date.now()}`,
        type: 'bot',
        content: randomResponse,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMsg]);
      setIsLoading(false);
    }, 800);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-24 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-black/5"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-tc-blue to-tc-indigo text-white px-6 py-4 rounded-t-2xl flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">ThreeCircuits Consultant</h3>
                <p className="text-sm text-white/80">AI Business Advisor</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-surface-offwhite">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs px-4 py-3 rounded-lg ${
                      message.type === 'user'
                        ? 'bg-tc-blue text-white rounded-br-none'
                        : 'bg-white text-tc-dark rounded-bl-none border border-black/5'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">
                      {message.content}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Challenge Buttons (shown after initial message and no challenge selected) */}
              {selectedChallenge === null && messages.length === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  className="space-y-2 mt-4"
                >
                  {CHALLENGES.map((challenge) => (
                    <button
                      key={challenge}
                      onClick={() => handleChallengeSelect(challenge)}
                      className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium bg-white border border-tc-blue/30 text-tc-dark hover:bg-tc-blue hover:text-white transition-colors duration-200"
                    >
                      • {challenge}
                    </button>
                  ))}
                </motion.div>
              )}

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="px-4 py-3 rounded-lg bg-white rounded-bl-none border border-black/5">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-tc-blue rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-tc-blue rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-tc-blue rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-black/5 p-4 bg-white rounded-b-2xl">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type your message..."
                  disabled={!selectedChallenge || isLoading}
                  className="flex-1 px-4 py-2 rounded-lg border border-black/10 text-sm focus:outline-none focus:border-tc-blue focus:ring-1 focus:ring-tc-blue disabled:bg-gray-50 disabled:text-gray-400"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!userInput.trim() || !selectedChallenge || isLoading}
                  className="p-2 bg-tc-blue text-white rounded-lg hover:bg-tc-blue/90 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-tc-dark/50 mt-2">💡 Choose a challenge above to get started</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-gradient-to-r from-tc-blue to-tc-indigo text-white rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow z-40"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-6 h-6" />
        )}
      </motion.button>
    </>
  );
}
