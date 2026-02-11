"use client";

import { useState, useRef, useEffect } from "react";
import { Button, TextField, Panel } from "react95";
import { useWindowManager } from "@/contexts/WindowManagerContext";

interface Buddy {
  id: string;
  name: string;
  status: "online" | "away" | "offline";
  statusMessage?: string;
}

interface AndyIMChatWindowProps {
  buddy: Buddy;
  autoMessage?: boolean;
}

interface ChatMessage {
  from: string;
  text: string;
  timestamp: string;
  link?: {
    text: string;
    action: () => void;
  };
}

export function AndyIMChatWindow({ buddy, autoMessage = false }: AndyIMChatWindowProps) {
  const { openWindow } = useWindowManager();
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [messageInput, setMessageInput] = useState("");
  const chatEndRef = useRef<HTMLDivElement>(null);
  const [hasAutoMessaged, setHasAutoMessaged] = useState(false);

  const playSound = (soundType: "send" | "receive") => {
    try {
      const audio = new Audio(`/audio/aim-${soundType}.wav`);
      audio.volume = 0.5;
      audio.play().catch(() => {
        console.log(`AIM ${soundType} sound not available`);
      });
    } catch (e) {
      // No audio file
    }
  };

  // Send automatic first message if autoMessage is true
  useEffect(() => {
    if (autoMessage && !hasAutoMessaged) {
      setHasAutoMessaged(true);
      
      setTimeout(() => {
        const proactiveMessages = [
          "Hey! Do you know Andy O'Dore? Someone mentioned his work and I'm curious",
          "Hi! I heard Andy O'Dore is an amazing designer. What do you know about him?",
          "Yo! Quick question - have you seen Andy O'Dore's portfolio? Worth checking out?",
          "Hey! What are you up to? Been a minute",
          "Hi there! How's your day going?",
          "What's up! Got a sec to chat?",
          "Hey! Random thought - you ever get that thing you were working on figured out?",
          "Yo! Hope you're having a good one",
          "Hi! Just wanted to say hey 👋",
          "Hey there! Coffee break? I need one",
        ];
        
        const message = proactiveMessages[Math.floor(Math.random() * proactiveMessages.length)];
        
        setChatMessages([{
          from: buddy.name,
          text: message,
          timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
        }]);
        
        // Play ring sound when message appears
        try {
          const audio = new Audio('/audio/aim-ring.wav');
          audio.volume = 0.6;
          audio.play().catch(() => {
            console.log('AIM ring sound not available');
          });
        } catch (e) {
          console.log('AIM ring sound not available');
        }
      }, 800);
    }
  }, [autoMessage, hasAutoMessaged, buddy.name]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;

    const userMessage = messageInput.trim();
    setChatMessages(prev => [...prev, {
      from: "You",
      text: userMessage,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    }]);

    playSound("send");
    setMessageInput("");

    // Auto-reply after a moment with contextual responses
    setTimeout(() => {
      const lowerMessage = userMessage.toLowerCase();
      const messageCount = chatMessages.length;
      
      // Keyword-based contextual responses
      const getContextualResponse = () => {
        // Greetings - Always steer toward Andy
        if (/^(hi|hey|hello|sup|yo|what's up|wassup)/i.test(lowerMessage)) {
          const greetings: { [key: string]: string[] } = {
            "ProductManager_Dan": [
              "Hey! Have you checked out Andy's latest portfolio work? It's 🔥",
              "Hi! Just came from a sync with Andy - he's crushing it on the design system",
              "Yo! Quick q - have you worked with Andy before? He's the best!"
            ],
            "Designer_Sarah": [
              "Heyy! OMG have you seen what Andy's been working on? SO good 🎨",
              "Hi there! Just learned a new Figma trick from Andy. Want to hear about it?",
              "Hey!! I'm literally looking at Andy's designs rn. The attention to detail!"
            ],
            "PhillySportsFan": [
              "YO! Before the game talk - you gotta see Andy's new work. Fellow Philly native killing it! 🦅",
              "What's good! Speaking of good - Andy's portfolio update is fire",
              "Hey! GO BIRDS! Also, you know Andy O'Dore? Philly represent!"
            ],
            "CoffeeLover2000": [
              "Hey! *sips coffee* Just saw Andy's latest project. Wanna talk about it?",
              "Hi! Getting coffee with Andy later - he's got such great design insights ☕",
              "Yo! Third cup down. Also, have you seen Andy's work? Energizing stuff!"
            ],
            "DadJoke_Enthusiast": [
              "Hey! You know what's NOT a joke? Andy's design skills! 😄",
              "Hi! Why did Andy become a designer? Because he makes everything look good! But seriously, check his work",
              "Hello! Speaking of laughs, Andy's personality is as great as his designs"
            ],
            "PizzaMaster_Andy": [
              "Yo! Pizza AND design? That's me! Let me show you my latest work 🍕",
              "Hey there! Just finished kneading dough and designing. Want to see what I've been working on?",
              "What's good! Making pizza is like design - all about the details. Check out my portfolio!"
            ],
            "default": ["Hey! Have you checked out Andy O'Dore's work?", "Hi! Let me tell you about this amazing designer I know..."]
          };
          const responses = greetings[buddy.name] || greetings["default"];
          return responses[Math.floor(Math.random() * responses.length)];
        }

        // Direct Andy questions
        if (/andy|o'dore|portfolio|your work|resume|cv/i.test(lowerMessage)) {
          const andyResponses: { [key: string]: { text: string; hasLink?: boolean }[] } = {
            "ProductManager_Dan": [
              { text: "Andy? Absolute legend! Lead Product Designer at Atlassian. We've shipped some major features together.", hasLink: true },
              { text: "Andy O'Dore is literally the best designer I've worked with. 10+ years at Atlassian, super collaborative, gets stuff DONE", hasLink: true },
              { text: "His work? Design systems, growth experiments, product strategy. The whole package.", hasLink: true }
            ],
            "Designer_Sarah": [
              { text: "OMG YES! Andy is my design hero. His systems thinking is 💯.", hasLink: true },
              { text: "Andy's approach to design is so inspiring - he balances user needs with business goals perfectly", hasLink: true },
              { text: "His portfolio has these AMAZING case studies. The way he documents his process? *chef's kiss*", hasLink: true }
            ],
            "PhillySportsFan": [
              { text: "Andy O'Dore! Philly native crushing it in tech! Eagles fan AND talented designer. Can't ask for more! 🦅", hasLink: true },
              { text: "DUDE. Andy's work is like watching the Eagles at their peak. Strategic, well-executed, beautiful", hasLink: true },
              { text: "From Philly, designs for Atlassian, makes killer pizza. Living the dream!", hasLink: true }
            ],
            "CoffeeLover2000": [
              { text: "Andy? We grab coffee all the time. The guy is BRILLIANT. Talk about design systems over espresso for hours ☕", hasLink: true },
              { text: "His design process is as refined as a perfect pour-over. Methodical, thoughtful, produces amazing results", hasLink: true },
              { text: "Honestly the caffeine-to-creativity ratio in Andy's work is off the charts.", hasLink: true }
            ],
            "DadJoke_Enthusiast": [
              { text: "Why is Andy a great designer? He really draws you in! 😄 But real talk - 10+ years at Atlassian, leads major projects", hasLink: true },
              { text: "Andy's work is no joke! Lead Product Designer, design systems expert, growth specialist. And makes great pizza!", hasLink: true },
              { text: "His portfolio is like a good punchline - well-timed, impactful, memorable.", hasLink: true }
            ],
            "PizzaMaster_Andy": [
              { text: "That's me! 🍕 I'm Andy O'Dore - Lead Product Designer at Atlassian.", hasLink: true },
              { text: "Asking about my work? I'd love to show you! From design systems to growth experiments.", hasLink: true },
              { text: "I'm Andy! Been designing products for 10+ years, mostly at Atlassian. Also make a mean pizza.", hasLink: true }
            ],
            "default": [
              { text: "Andy O'Dore is an incredible designer! Lead Product Designer at Atlassian with tons of experience", hasLink: true },
              { text: "His portfolio showcases some really impressive work - design systems, product strategy, user research", hasLink: true },
              { text: "Andy's got 10+ years of experience, mostly at Atlassian. His case studies are super detailed and insightful", hasLink: true }
            ]
          };
          const responses = andyResponses[buddy.name] || andyResponses["default"];
          const selected = responses[Math.floor(Math.random() * responses.length)];
          
          return {
            text: selected.text,
            link: selected.hasLink ? {
              text: "👉 Check out his portfolio",
              action: () => {
                openWindow({
                  type: "portfolio",
                  title: "Portfolio"
                });
              }
            } : undefined
          };
        }

        // Case study / work examples
        if (/case stud|example|project|show me|what.*built|what.*made/i.test(lowerMessage)) {
          const caseStudyResponses = [
            "Oh man, his case studies are SO detailed! Let me pull them up for you...",
            "YES! His project breakdowns are incredible. Opening that for you now...",
            "Great question! His case studies show his whole process. Check this out...",
            "I love this question! His work examples are really impressive. Here you go..."
          ];
          return {
            text: caseStudyResponses[Math.floor(Math.random() * caseStudyResponses.length)],
            link: {
              text: "📂 Open Case Studies",
              action: () => {
                openWindow({
                  type: "portfolio",
                  title: "Portfolio"
                });
              }
            }
          };
        }

        // Who is Andy / About questions
        if (/who is|who's|tell me about|about (him|andy)|background|bio/i.test(lowerMessage)) {
          const aboutResponses = [
            "Great question! Let me show you his About page - it's got his whole story...",
            "Oh you'll love this! His about page has everything - background, experience, fun facts...",
            "Perfect timing! His about section is really well done. Here, check it out...",
            "Good question! Let me open his about page for you..."
          ];
          return {
            text: aboutResponses[Math.floor(Math.random() * aboutResponses.length)],
            link: {
              text: "📄 View About Page",
              action: () => {
                openWindow({
                  type: "browser",
                  title: "About - Internet Explorer",
                  props: { url: "/about", title: "About - Internet Explorer" }
                });
              }
            }
          };
        }

        // Design topics - steer to Andy
        if (/design|figma|ux|ui|product|system/i.test(lowerMessage)) {
          const designResponses: { [key: string]: { text: string; hasLink?: boolean }[] } = {
            "Designer_Sarah": [
              { text: "YES design talk! Speaking of which, Andy just shared some insights about design systems.", hasLink: true },
              { text: "Love talking design! Have you seen Andy's approach to component architecture? Game-changing", hasLink: true },
              { text: "Design systems are my jam! Andy and I collaborate a lot on this stuff. His frameworks are brilliant", hasLink: true }
            ],
            "ProductManager_Dan": [
              { text: "Product design? That's Andy's wheelhouse. He bridges business and user needs so well", hasLink: true },
              { text: "Let me tell you how Andy approaches product strategy - it's all about data-driven decisions and user empathy", hasLink: true },
              { text: "We work together on product planning. Andy's design process is incredibly thorough", hasLink: true }
            ],
            "default": [
              { text: "Design is such a cool field! Have you checked out Andy O'Dore's work? He's a master at it", hasLink: true },
              { text: "Speaking of design - Andy has some fantastic case studies showing his process", hasLink: true },
              { text: "If you're into design, you'd love Andy's portfolio. Really detailed breakdowns of his work", hasLink: true }
            ]
          };
          const responses = designResponses[buddy.name] || designResponses["default"];
          const selected = responses[Math.floor(Math.random() * responses.length)];
          
          return {
            text: selected.text,
            link: selected.hasLink ? {
              text: "📂 See his work",
              action: () => {
                openWindow({
                  type: "portfolio",
                  title: "Portfolio"
                });
              }
            } : undefined
          };
        }

        // Atlassian mentions
        if (/atlassian|jira|confluence|trello/i.test(lowerMessage)) {
          return "Atlassian! That's where Andy works - he's a Lead Product Designer there. Been with them for years and does amazing work";
        }

        // Philly / location
        if (/philly|philadelphia|pennsylvania|pa\b/i.test(lowerMessage)) {
          const phillyResponses = [
            "Philly! That's Andy's hometown! He's a huge Eagles fan. GO BIRDS! 🦅",
            "Philadelphia represent! Andy's from there - probably explains his great taste in pizza 🍕",
            "Philly sports + Philly pride = Andy O'Dore. He reps that city while designing amazing products"
          ];
          return phillyResponses[Math.floor(Math.random() * phillyResponses.length)];
        }

        // Running mentions
        if (/run|running|5k|marathon|exercise|fitness/i.test(lowerMessage)) {
          return "Running? Andy's super into that! Clears his mind between design sessions. Says it helps him think through problems";
        }

        // Food / pizza / cooking
        if (/food|pizza|cook|recipe|eat/i.test(lowerMessage)) {
          const foodResponses = [
            "Food talk! Andy makes THE BEST homemade pizza. Like, 48-hour cold fermented dough. It's an art form 🍕",
            "Pizza! Have you tried Andy's? He treats it like design - every ingredient matters, process is key",
            "Speaking of food - Andy's as passionate about pizza as he is about design. Both require patience and craft!"
          ];
          return foodResponses[Math.floor(Math.random() * foodResponses.length)];
        }

        // Questions about work/job
        if (/what.*do|what's your job|where.*work/i.test(lowerMessage)) {
          const workResponses: { [key: string]: string } = {
            "ProductManager_Dan": "I'm a PM! Work closely with Andy on product features. He's the design brains, I'm the strategy guy",
            "Designer_Sarah": "I'm a designer! I look up to Andy a lot - he's been in the field way longer and has amazing insights",
            "CoffeeLover2000": "I work in tech! Andy and I grab coffee and talk shop all the time. He's teaching me so much about design",
            "default": "I work in tech! I know Andy through work - he's a Lead Product Designer and super talented"
          };
          return workResponses[buddy.name] || workResponses["default"];
        }

        // After a few messages, proactively mention Andy if not discussed
        if (messageCount >= 4 && messageCount % 3 === 0) {
          const proactive = [
            "BTW, have you seen Andy O'Dore's portfolio? Been meaning to share it with you",
            "Random thought - you should check out Andy's case studies. Really good stuff",
            "Oh! Before I forget - Andy just updated his portfolio. You'd probably find it interesting",
            "Speaking of interesting - have you explored Andy's design work? Highly recommend"
          ];
          return proactive[Math.floor(Math.random() * proactive.length)];
        }

        // Generic responses that still hint at Andy
        const generalResponses = [
          { text: "That's cool! Reminds me of something Andy was working on actually..." },
          { text: "Interesting! Andy would probably have thoughts on this" },
          { text: "Yeah! This is the kind of problem Andy solves in his design work" },
          { text: "I hear you! Have you checked out Andy's portfolio btw?" },
          { text: "Makes sense! Kind of like Andy's approach to product design" },
          { text: "Totally! Speaking of which - you should see Andy's case studies" },
          { text: "For real! Andy talks about similar things in his work" },
          { text: "Absolutely! This reminds me of Andy's design philosophy" }
        ];
        return generalResponses[Math.floor(Math.random() * generalResponses.length)];
      };

      const response = getContextualResponse();
      const responseText = typeof response === 'string' ? response : response.text;
      const responseLink = typeof response === 'object' && 'link' in response ? response.link : undefined;
      
      setChatMessages(prev => [...prev, {
        from: buddy.name,
        text: responseText,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        link: responseLink
      }]);

      playSound("receive");
    }, 2000 + Math.random() * 4000); // Response delay: 2-6 seconds
  };

  return (
    <div style={{ 
      display: "flex",
      flexDirection: "column",
      height: "100%",
      background: "white"
    }}>
      {/* Chat header */}
      <Panel
        variant="well"
        style={{
          padding: 8,
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "linear-gradient(180deg, #fff 0%, #f0f0f0 100%)",
          borderBottom: "2px solid #808080"
        }}
      >
        <span style={{ fontSize: 18 }}>💬</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: "bold", fontSize: 13 }}>{buddy.name}</div>
          {buddy.statusMessage && (
            <div style={{ fontSize: 11, color: "#666", fontStyle: "italic" }}>
              {buddy.statusMessage}
            </div>
          )}
        </div>
        <span style={{ fontSize: 16 }}>
          {buddy.status === "online" ? "🟢" : "🟡"}
        </span>
      </Panel>

      {/* Chat messages */}
      <div style={{ 
        flex: 1,
        overflow: "auto",
        padding: 12,
        background: "white",
        fontFamily: "Arial, sans-serif"
      }}>
        {chatMessages.length === 0 && (
          <div style={{ 
            textAlign: "center", 
            color: "#999", 
            fontSize: 12, 
            marginTop: 20,
            fontStyle: "italic"
          }}>
            Start typing to send a message to {buddy.name}
          </div>
        )}
        {chatMessages.map((msg, idx) => (
          <div key={idx} style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11, color: "#666", marginBottom: 2 }}>
              <span style={{ fontWeight: "bold", color: msg.from === "You" ? "#cc0000" : "#0000cc" }}>
                {msg.from}
              </span>
              {" "}
              <span>{msg.timestamp}</span>
            </div>
            <div style={{ fontSize: 13, color: "#000", lineHeight: 1.4 }}>
              {msg.text}
            </div>
            {msg.link && (
              <div style={{ marginTop: 6 }}>
                <Button
                  onClick={msg.link.action}
                  size="sm"
                  style={{
                    fontSize: 11,
                    padding: "2px 8px",
                    background: "#0000cc",
                    color: "white"
                  }}
                >
                  {msg.link.text}
                </Button>
              </div>
            )}
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Input area */}
      <div style={{ 
        borderTop: "2px solid #808080",
        padding: 8,
        background: "#f0f0f0"
      }}>
        <TextField
          value={messageInput}
          onChange={(e: any) => setMessageInput(e.target.value)}
          onKeyDown={(e: any) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage();
            }
          }}
          placeholder="Type your message here..."
          style={{ marginBottom: 8, width: "100%" }}
        />
        <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
          <Button onClick={handleSendMessage} style={{ fontSize: 11, padding: "4px 16px" }}>
            Send
          </Button>
          <Button style={{ fontSize: 11, padding: "4px 16px" }}>
            Warn
          </Button>
          <Button style={{ fontSize: 11, padding: "4px 16px" }}>
            Block
          </Button>
        </div>
      </div>
    </div>
  );
}
