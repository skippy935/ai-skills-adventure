// Every text appears in English (en) and German (de).
// Facts about Superpowers and gstack were checked against the repos on 2026-12-12.
window.COURSE = {
  factsChecked: { en: "Facts checked: 12 December 2026", de: "Fakten geprüft: 12. Dezember 2026" },

  ui: {
    siteTitle: { en: "AI Skills Adventure", de: "Abenteuer KI-Skills" },
    siteSubtitle: {
      en: "Learn how AI helpers use skills, then teach it to someone else.",
      de: "Lerne, wie KI-Helfer Skills benutzen, und erklär es danach jemand anderem."
    },
    map: { en: "Map", de: "Karte" },
    back: { en: "Back", de: "Zurück" },
    next: { en: "Next", de: "Weiter" },
    start: { en: "Start", de: "Los geht's" },
    again: { en: "Do it again", de: "Nochmal" },
    lesson: { en: "Lesson", de: "Lektion" },
    yourProgress: { en: "Your progress", de: "Dein Fortschritt" },
    stickerEarned: { en: "Sticker earned!", de: "Sticker verdient!" },
    startHere: { en: "Start here", de: "Starte hier" },
    newWord: { en: "New word", de: "Neues Wort" },
    tryAgain: { en: "Try again", de: "Versuch's nochmal" },
    finishFirst: { en: "Finish the activity to go on.", de: "Mach erst die Aufgabe fertig." },
    notQuite: { en: "Not quite.", de: "Nicht ganz." },
    yes: { en: "Yes!", de: "Ja!" },
    allPlaced: { en: "All done. Great work!", de: "Alles richtig. Super gemacht!" },
    dragHint: {
      en: "Drag a card to the right spot, or tap a card and then tap the spot.",
      de: "Zieh eine Karte an die richtige Stelle oder tippe erst die Karte und dann die Stelle an."
    },
    lessonDone: { en: "Lesson complete!", de: "Lektion geschafft!" },
    youEarned: { en: "You earned a sticker:", de: "Du hast einen Sticker verdient:" },
    nextLesson: { en: "Next lesson", de: "Nächste Lektion" },
    backToMap: { en: "Back to the map", de: "Zurück zur Karte" },
    teachBackTitle: { en: "Teach it back", de: "Erklär es weiter" },
    teachBackLine: {
      en: "Explain each idea in your own words.",
      de: "Erklär jede Idee mit deinen eigenen Worten."
    },
    resetProgress: { en: "Start over", de: "Von vorne anfangen" },
    resetConfirm: {
      en: "Delete all progress and answers and start over?",
      de: "Allen Fortschritt und alle Antworten löschen und von vorne anfangen?"
    },
    sources: { en: "Sources", de: "Quellen" },
    readAloud: { en: "Read aloud", de: "Vorlesen" },
    stopReading: { en: "Stop", de: "Stopp" },
    bonus: { en: "Bonus", de: "Bonus" },
    useMeWhen: { en: "🔔 Use me when…", de: "🔔 Benutz mich, wenn …" },
    askName: { en: "Hi! What's your name?", de: "Hallo! Wie heißt du?" },
    askNameWhy: {
      en: "Optional. It stays on this device and is only used to cheer you on.",
      de: "Freiwillig. Er bleibt auf diesem Gerät und wird nur benutzt, um dich anzufeuern."
    },
    namePlaceholder: { en: "Your name", de: "Dein Name" },
    nameSave: { en: "Let's go!", de: "Los geht's!" },
    nameSkip: { en: "Skip", de: "Überspringen" },
    hiName: { en: "Hi, {name}! 👋", de: "Hallo, {name}! 👋" },
    changeName: { en: "Change name", de: "Name ändern" },
    lessonDoneName: { en: "Great job, {name}!", de: "Super gemacht, {name}!" },
    shareProgress: { en: "Send my progress", de: "Fortschritt schicken" },
    shareCopied: { en: "Link copied, send it on!", de: "Link kopiert, schick ihn weiter!" },
    parentLink: { en: "For grown-ups: progress report", de: "Für Erwachsene: Lernbericht" }
  },

  lessons: [
    // ------------------------------------------------------------------ 1
    {
      id: "l1",
      color: "#FF7A59",
      sticker: "🤖",
      title: { en: "Meet your AI helper", de: "Lerne deinen KI-Helfer kennen" },
      idea: {
        en: "What an AI assistant is, and what a prompt is.",
        de: "Was ein KI-Assistent ist und was ein Prompt ist."
      },
      screens: [
        {
          type: "info",
          emoji: "🤖",
          title: { en: "A helper you can talk to", de: "Ein Helfer, mit dem du schreiben kannst" },
          body: [
            {
              en: "An AI assistant is a computer program you talk to by typing.",
              de: "Ein KI-Assistent ist ein Computerprogramm, mit dem du dich schreibend unterhältst."
            },
            {
              en: "Claude is one. You write a message. Claude writes back.",
              de: "Claude ist so einer. Du schreibst eine Nachricht. Claude antwortet."
            }
          ],
          word: {
            term: { en: "AI", de: "KI" },
            def: {
              en: "Short for Artificial Intelligence. Computer programs that can do things that used to need a human brain, like writing or answering questions.",
              de: "Kurz für Künstliche Intelligenz. Computerprogramme, die Dinge können, für die man früher ein menschliches Gehirn brauchte, zum Beispiel schreiben oder Fragen beantworten."
            }
          }
        },
        {
          type: "info",
          emoji: "📚",
          title: { en: "It knows a lot", de: "Es weiß ziemlich viel" },
          body: [
            {
              en: "The AI learned from a huge amount of text.",
              de: "Die KI hat aus riesig vielen Texten gelernt."
            },
            {
              en: "So it can explain homework, write a story, or even help build an app.",
              de: "Deshalb kann sie Hausaufgaben erklären, eine Geschichte schreiben oder sogar beim Bauen einer App helfen."
            }
          ]
        },
        {
          type: "info",
          emoji: "🤷",
          title: { en: "But it doesn't know you", de: "Aber dich kennt es nicht" },
          body: [
            {
              en: "It doesn't know your school, your plans, or what you like.",
              de: "Es kennt deine Schule nicht, deine Pläne nicht und weiß nicht, was du magst."
            },
            {
              en: "It only knows what you tell it. Often, every new chat starts from zero.",
              de: "Es weiß nur, was du ihm sagst. Oft fängt jeder neue Chat wieder bei null an."
            }
          ]
        },
        {
          type: "info",
          emoji: "💬",
          title: { en: "What is a prompt?", de: "Was ist ein Prompt?" },
          body: [
            {
              en: "The message you send to the AI is called a prompt.",
              de: "Die Nachricht, die du der KI schickst, heißt Prompt."
            }
          ],
          word: {
            term: { en: "Prompt", de: "Prompt" },
            def: {
              en: "The message or instruction you give to an AI.",
              de: "Die Nachricht oder Anweisung, die du einer KI gibst."
            }
          }
        },
        {
          type: "info",
          emoji: "🍕",
          title: { en: "Like ordering food", de: "Wie Essen bestellen" },
          body: [
            {
              en: "If you tell a waiter \"Food, please\", they have to guess what you want.",
              de: "Wenn du zum Kellner „Essen, bitte“ sagst, muss er raten, was du willst."
            },
            {
              en: "If you say \"A cheese pizza, no olives\", you get exactly that.",
              de: "Wenn du „Eine Käsepizza ohne Oliven“ sagst, bekommst du genau das."
            },
            {
              en: "Prompts work the same way. Clear prompts get better answers.",
              de: "Bei Prompts ist es genauso. Klare Prompts bekommen bessere Antworten."
            }
          ]
        },
        {
          type: "choice",
          emoji: "🎂",
          title: { en: "Your turn: pick the better prompt", de: "Du bist dran: Wähl den besseren Prompt" },
          question: {
            en: "You want a birthday card message for your friend Mia. She loves horses. Which prompt should you send?",
            de: "Du willst einen Text für eine Geburtstagskarte für deine Freundin Mia. Sie liebt Pferde. Welchen Prompt schickst du?"
          },
          chat: true,
          options: [
            {
              text: { en: "\"Write something.\"", de: "„Schreib was.“" },
              reply: {
                en: "Sure! Here is a poem about the sea: \"The waves are blue, the sand is warm...\"",
                de: "Klar! Hier ist ein Gedicht über das Meer: „Die Wellen sind blau, der Sand ist warm …“"
              },
              fb: {
                en: "See what happened? The AI had to guess. It didn't know about the card, Mia, or horses. Try the other prompt.",
                de: "Siehst du? Die KI musste raten. Sie wusste nichts von der Karte, von Mia oder von Pferden. Probier den anderen Prompt."
              }
            },
            {
              text: {
                en: "\"Write a short, funny birthday card message for my friend Mia. She loves horses.\"",
                de: "„Schreib einen kurzen, lustigen Text für eine Geburtstagskarte für meine Freundin Mia. Sie liebt Pferde.“"
              },
              correct: true,
              reply: {
                en: "Happy birthday, Mia! 🐴 Hope your day is so much fun you gallop all the way to bedtime!",
                de: "Alles Gute zum Geburtstag, Mia! 🐴 Ich hoffe, dein Tag ist so toll, dass du bis zum Schlafengehen durchgaloppierst!"
              },
              fb: {
                en: "Great pick! You said who it's for, what you need, and what she likes. That's a clear prompt.",
                de: "Gute Wahl! Du hast gesagt, für wen es ist, was du brauchst und was sie mag. Das ist ein klarer Prompt."
              }
            }
          ]
        },
        {
          type: "choice",
          emoji: "❓",
          title: { en: "Quick check", de: "Kurzer Check" },
          question: { en: "What is a prompt?", de: "Was ist ein Prompt?" },
          options: [
            {
              text: { en: "The AI's answer", de: "Die Antwort der KI" },
              fb: {
                en: "Close! But the answer comes from the AI. The prompt is what you send to it.",
                de: "Fast! Aber die Antwort kommt von der KI. Der Prompt ist das, was du ihr schickst."
              }
            },
            {
              text: { en: "The message you give the AI", de: "Die Nachricht, die du der KI gibst" },
              correct: true,
              fb: {
                en: "Yes! A prompt is your message or instruction to the AI.",
                de: "Ja! Ein Prompt ist deine Nachricht oder Anweisung an die KI."
              }
            },
            {
              text: { en: "A button that switches the AI on", de: "Ein Knopf, der die KI einschaltet" },
              fb: {
                en: "Not quite. There's no special button. The prompt is just the words you type to the AI.",
                de: "Nicht ganz. Es gibt keinen besonderen Knopf. Der Prompt sind einfach die Wörter, die du der KI schreibst."
              }
            }
          ]
        },
        {
          type: "choice",
          emoji: "🧠",
          title: { en: "One more", de: "Noch eine" },
          question: { en: "Which sentence about Claude is true?", de: "Welcher Satz über Claude stimmt?" },
          options: [
            {
              text: { en: "Claude is a person who types really fast.", de: "Claude ist ein Mensch, der sehr schnell tippt." },
              fb: {
                en: "It can feel like chatting with a person, but Claude is a computer program.",
                de: "Es fühlt sich vielleicht an wie ein Chat mit einem Menschen, aber Claude ist ein Computerprogramm."
              }
            },
            {
              text: { en: "Claude already knows everything about you.", de: "Claude weiß schon alles über dich." },
              fb: {
                en: "Nope. It only knows what you tell it. That's why clear prompts matter.",
                de: "Nein. Es weiß nur, was du ihm erzählst. Deshalb sind klare Prompts so wichtig."
              }
            },
            {
              text: {
                en: "Claude is an AI assistant you talk to by typing.",
                de: "Claude ist ein KI-Assistent, mit dem du dich schreibend unterhältst."
              },
              correct: true,
              fb: {
                en: "Exactly right!",
                de: "Genau richtig!"
              }
            }
          ]
        }
      ]
    },

    // ------------------------------------------------------------------ 2
    {
      id: "l2",
      color: "#F5A300",
      sticker: "📇",
      title: { en: "What is a skill?", de: "Was ist ein Skill?" },
      idea: {
        en: "A saved instruction card the AI picks up when it needs it.",
        de: "Eine gespeicherte Anleitungskarte, die die KI nimmt, wenn sie sie braucht."
      },
      screens: [
        {
          type: "info",
          emoji: "🗃️",
          title: { en: "Imagine a recipe box", de: "Stell dir eine Rezeptbox vor" },
          body: [
            {
              en: "Nobody remembers every recipe. So cooks keep recipe cards in a box.",
              de: "Niemand kann sich alle Rezepte merken. Deshalb haben Köche Rezeptkarten in einer Box."
            },
            {
              en: "Want pancakes? Pull out the pancake card and follow it.",
              de: "Lust auf Pfannkuchen? Nimm die Pfannkuchen-Karte raus und mach, was draufsteht."
            }
          ]
        },
        {
          type: "info",
          emoji: "📇",
          title: { en: "A skill is a recipe card for AI", de: "Ein Skill ist eine Rezeptkarte für die KI" },
          body: [
            {
              en: "A skill is a saved set of instructions.",
              de: "Ein Skill ist eine gespeicherte Anleitung."
            },
            {
              en: "The AI picks it up when it needs it, just like a cook picks a recipe card.",
              de: "Die KI nimmt ihn, wenn sie ihn braucht, so wie ein Koch eine Rezeptkarte nimmt."
            }
          ],
          word: {
            term: { en: "Skill", de: "Skill" },
            def: {
              en: "A saved set of instructions an AI can use when a job needs it. (\"Skill\" is English for \"ability\".)",
              de: "Eine gespeicherte Anleitung, die eine KI benutzen kann, wenn eine Aufgabe sie braucht. („Skill“ ist Englisch für „Fähigkeit“.)"
            }
          }
        },
        {
          type: "info",
          emoji: "🔍",
          title: { en: "What's on a skill card?", de: "Was steht auf einer Skill-Karte?" },
          list: [
            { icon: "📛", text: { en: "A name", de: "Ein Name" } },
            {
              icon: "🔔",
              text: {
                en: "A \"use me when…\" line. It tells the AI when the card is useful.",
                de: "Eine Zeile „Benutz mich, wenn …“. Sie sagt der KI, wann die Karte nützlich ist."
              }
            },
            {
              icon: "📝",
              text: { en: "The steps: exactly what to do.", de: "Die Schritte: was genau zu tun ist." }
            }
          ]
        },
        {
          type: "info",
          emoji: "👀",
          title: { en: "The AI reads the labels first", de: "Die KI liest zuerst die Etiketten" },
          body: [
            {
              en: "The AI doesn't read every card all the time.",
              de: "Die KI liest nicht ständig alle Karten."
            },
            {
              en: "It only looks at the names and the \"use me when\" lines.",
              de: "Sie schaut nur auf die Namen und die „Benutz mich, wenn“-Zeilen."
            },
            {
              en: "When one fits the job, it opens that card and follows the steps.",
              de: "Wenn eine zur Aufgabe passt, öffnet sie diese Karte und folgt den Schritten."
            }
          ]
        },
        {
          type: "info",
          emoji: "✏️",
          title: { en: "Skills are just writing", de: "Skills sind einfach Text" },
          body: [
            {
              en: "A real skill is a short text file, written in normal words, like a note.",
              de: "Ein echter Skill ist eine kurze Textdatei in ganz normalen Worten, wie ein Zettel."
            },
            {
              en: "That means people can write their own skills and share them.",
              de: "Deshalb können Leute eigene Skills schreiben und mit anderen teilen."
            }
          ]
        },
        {
          type: "place",
          layout: "card",
          title: { en: "Build a skill card", de: "Bau eine Skill-Karte" },
          intro: {
            en: "Put each piece in the right place on the card.",
            de: "Leg jedes Teil an die richtige Stelle der Karte."
          },
          cardTitle: { en: "Skill card", de: "Skill-Karte" },
          targets: [
            { id: "name", label: { en: "📛 Name", de: "📛 Name" } },
            { id: "when", label: { en: "🔔 Use me when…", de: "🔔 Benutz mich, wenn …" } },
            { id: "steps", label: { en: "📝 Steps", de: "📝 Schritte" } }
          ],
          chips: [
            {
              target: "steps",
              text: {
                en: "1. Say thank you. 2. Name the gift. 3. Say something kind.",
                de: "1. Sag Danke. 2. Nenn das Geschenk. 3. Sag etwas Nettes."
              },
              why: {
                en: "This is a list of things to do in order, so these are the steps.",
                de: "Das ist eine Liste von Dingen, die man der Reihe nach macht, also sind es die Schritte."
              }
            },
            {
              target: "name",
              text: { en: "Thank-you note helper", de: "Dankeskarten-Helfer" },
              why: {
                en: "This is a short title, so it's the card's name.",
                de: "Das ist ein kurzer Titel, also ist es der Name der Karte."
              }
            },
            {
              target: "when",
              text: {
                en: "…someone wants to say thanks for a present.",
                de: "… jemand sich für ein Geschenk bedanken will."
              },
              why: {
                en: "This tells the AI when the card is useful, so it goes on the \"use me when\" line.",
                de: "Das sagt der KI, wann die Karte nützlich ist, also gehört es in die „Benutz mich, wenn“-Zeile."
              }
            }
          ]
        },
        {
          type: "info",
          emoji: "🗃️",
          title: { en: "Now you be the AI", de: "Jetzt bist du die KI" },
          body: [
            {
              en: "The AI has three skill cards in its box.",
              de: "Die KI hat drei Skill-Karten in ihrer Box."
            },
            {
              en: "Someone asks for help. Read the \"use me when\" lines and pick the card the AI should use.",
              de: "Jemand bittet um Hilfe. Lies die „Benutz mich, wenn“-Zeilen und wähl die Karte, die die KI nehmen soll."
            }
          ]
        },
        {
          type: "choice",
          style: "cards",
          title: { en: "Pick the right skill (1 of 3)", de: "Wähl den richtigen Skill (1 von 3)" },
          request: {
            en: "\"My aunt sent me a book for my birthday. Can you help me say thanks?\"",
            de: "„Meine Tante hat mir ein Buch zum Geburtstag geschickt. Hilfst du mir, Danke zu sagen?“"
          },
          options: "SKILLBOX",
          answer: "thanks",
          success: {
            steps: {
              en: "The AI opens the card and follows the steps: thank, name the gift, say something kind.",
              de: "Die KI öffnet die Karte und folgt den Schritten: Danke sagen, Geschenk nennen, etwas Nettes sagen."
            },
            reply: {
              en: "Dear Aunt Lisa, thank you so much for the book! I've already started reading it. You always know what I like!",
              de: "Liebe Tante Lisa, vielen Dank für das Buch! Ich habe schon angefangen zu lesen. Du weißt immer, was mir gefällt!"
            }
          }
        },
        {
          type: "choice",
          style: "cards",
          title: { en: "Pick the right skill (2 of 3)", de: "Wähl den richtigen Skill (2 von 3)" },
          request: {
            en: "\"I have a test about the planets on Friday. Help me practise!\"",
            de: "„Ich schreibe Freitag einen Test über die Planeten. Hilf mir beim Üben!“"
          },
          options: "SKILLBOX",
          answer: "quiz",
          success: {
            steps: {
              en: "The AI follows the quiz card: ask one question at a time, then say if the answer is right.",
              de: "Die KI folgt der Quiz-Karte: immer nur eine Frage stellen, dann sagen, ob die Antwort stimmt."
            },
            reply: {
              en: "Question 1: Which planet is closest to the Sun?",
              de: "Frage 1: Welcher Planet ist der Sonne am nächsten?"
            }
          }
        },
        {
          type: "choice",
          style: "cards",
          title: { en: "Pick the right skill (3 of 3)", de: "Wähl den richtigen Skill (3 von 3)" },
          request: {
            en: "\"It's my birthday soon and I want a sleepover with friends. Where do I start?\"",
            de: "„Ich habe bald Geburtstag und will eine Übernachtungsparty mit Freundinnen machen. Wo fange ich an?“"
          },
          options: "SKILLBOX",
          answer: "party",
          success: {
            steps: {
              en: "The AI follows the party card: guests, food, games, and a checklist.",
              de: "Die KI folgt der Party-Karte: Gäste, Essen, Spiele und eine Checkliste."
            },
            reply: {
              en: "Fun! Let's start with the guest list. How many friends can sleep over?",
              de: "Cool! Fangen wir mit der Gästeliste an. Wie viele Freundinnen dürfen übernachten?"
            }
          }
        }
      ]
    },

    // ------------------------------------------------------------------ 3
    {
      id: "l3",
      color: "#14B8A6",
      sticker: "📌",
      title: { en: "Why skills help", de: "Warum Skills helfen" },
      idea: {
        en: "Write the instructions once instead of every time.",
        de: "Die Anleitung einmal aufschreiben statt jedes Mal neu."
      },
      screens: [
        {
          type: "info",
          emoji: "😵‍💫",
          title: { en: "The forgetful babysitter", de: "Der vergessliche Babysitter" },
          body: [
            {
              en: "Imagine a babysitter who forgets everything overnight.",
              de: "Stell dir einen Babysitter vor, der über Nacht alles vergisst."
            },
            {
              en: "Every evening you explain it all again: bedtime is 8. No sweets. Feed the cat.",
              de: "Jeden Abend erklärst du alles neu: Schlafenszeit ist um 8. Keine Süßigkeiten. Die Katze füttern."
            }
          ]
        },
        {
          type: "info",
          emoji: "📌",
          title: { en: "The note on the fridge", de: "Der Zettel am Kühlschrank" },
          body: [
            {
              en: "Now you write it all on a note and stick it on the fridge.",
              de: "Jetzt schreibst du alles auf einen Zettel und hängst ihn an den Kühlschrank."
            },
            {
              en: "You write it once. The babysitter reads it whenever they need it.",
              de: "Du schreibst es einmal. Der Babysitter liest es, wann immer er es braucht."
            }
          ]
        },
        {
          type: "info",
          emoji: "📇",
          title: { en: "A skill is that fridge note", de: "Ein Skill ist dieser Kühlschrank-Zettel" },
          body: [
            {
              en: "Without skills, you'd type the same instructions in every chat.",
              de: "Ohne Skills müsstest du in jedem Chat dieselbe Anleitung tippen."
            },
            {
              en: "With a skill, you write them once. The AI uses them whenever they fit.",
              de: "Mit einem Skill schreibst du sie einmal. Die KI benutzt sie, wann immer sie passt."
            }
          ]
        },
        {
          type: "repeat",
          title: { en: "Try it: with and without a skill", de: "Probier's aus: mit und ohne Skill" },
          intro: {
            en: "You want a bedtime story every night. Your rules: short, funny, and it ends with a question.",
            de: "Du willst jeden Abend eine Gutenachtgeschichte. Deine Regeln: kurz, lustig, und am Ende eine Frage."
          },
          rules: {
            en: "Keep it short. Make it funny. End with a question for me.",
            de: "Halte es kurz. Mach es lustig. Stell mir am Ende eine Frage."
          },
          days: [
            {
              ask: { en: "A story about a dragon.", de: "Eine Geschichte über einen Drachen." },
              story: {
                en: "🐉 Dex the dragon sneezed and toasted his own marshmallows. Yum! What would you toast?",
                de: "🐉 Drache Dex niest und röstet dabei aus Versehen seine Marshmallows. Lecker! Was würdest du rösten?"
              }
            },
            {
              ask: { en: "A story about a robot.", de: "Eine Geschichte über einen Roboter." },
              story: {
                en: "🤖 Robo tried to dance, but only knew the robot dance. Perfect! What dance should Robo learn next?",
                de: "🤖 Robo wollte tanzen, konnte aber nur den Roboter-Tanz. Perfekt! Welchen Tanz soll Robo als Nächstes lernen?"
              }
            },
            {
              ask: { en: "A story about a cat.", de: "Eine Geschichte über eine Katze." },
              story: {
                en: "🐱 Mimi the cat sat on the laptop and sent 400 emails. Oops! What would your cat type?",
                de: "🐱 Katze Mimi setzte sich auf den Laptop und schickte 400 E-Mails. Hoppla! Was würde deine Katze tippen?"
              }
            }
          ],
          ui: {
            without: { en: "Without a skill", de: "Ohne Skill" },
            with: { en: "With a skill", de: "Mit Skill" },
            night: { en: "Night", de: "Abend" },
            typeRules: { en: "✍️ Type the rules, then send", de: "✍️ Regeln tippen und senden" },
            typeRulesAgain: { en: "✍️ Type the rules again, then send", de: "✍️ Regeln nochmal tippen und senden" },
            sendOnly: { en: "📨 Just send", de: "📨 Einfach senden" },
            counter: { en: "Words of rules you typed:", de: "Getippte Regel-Wörter:" },
            skillSaved: {
              en: "Now the rules are saved as a skill called \"Bedtime story\". The AI picks it up by itself.",
              de: "Jetzt sind die Regeln als Skill namens „Gutenachtgeschichte“ gespeichert. Die KI nimmt ihn von selbst."
            },
            result: {
              en: "Without a skill you typed {a} words of rules. With a skill: {b}. Same great stories, much less work!",
              de: "Ohne Skill hast du {a} Regel-Wörter getippt. Mit Skill: {b}. Gleich gute Geschichten, viel weniger Arbeit!"
            },
            tired: {
              en: "Phew, typing the same thing again...",
              de: "Puh, schon wieder dasselbe tippen …"
            }
          }
        },
        {
          type: "info",
          emoji: "🎯",
          title: { en: "Same good steps every time", de: "Jedes Mal dieselben guten Schritte" },
          body: [
            {
              en: "Skills also keep the AI steady. It follows the same good steps each time.",
              de: "Skills sorgen auch dafür, dass die KI gleichmäßig arbeitet. Sie folgt jedes Mal denselben guten Schritten."
            },
            {
              en: "And you can share skills, like sharing a recipe. Next, you'll meet two big skill collections that people share for free.",
              de: "Und man kann Skills teilen, so wie ein Rezept. Gleich lernst du zwei große Skill-Sammlungen kennen, die Leute kostenlos teilen."
            }
          ]
        },
        {
          type: "choice",
          emoji: "💡",
          title: { en: "Quick check", de: "Kurzer Check" },
          question: { en: "Why are skills helpful?", de: "Warum sind Skills hilfreich?" },
          options: [
            {
              text: { en: "They make the AI type faster.", de: "Sie lassen die KI schneller tippen." },
              fb: {
                en: "Skills don't change the AI's speed. They save you from repeating yourself.",
                de: "Skills machen die KI nicht schneller. Sie ersparen dir, dich ständig zu wiederholen."
              }
            },
            {
              text: {
                en: "You write the instructions once, and the AI reuses them.",
                de: "Du schreibst die Anleitung einmal, und die KI benutzt sie immer wieder."
              },
              correct: true,
              fb: { en: "Yes! Write once, use many times.", de: "Ja! Einmal schreiben, oft benutzen." }
            },
            {
              text: { en: "You never need to write prompts again.", de: "Du musst nie wieder Prompts schreiben." },
              fb: {
                en: "You still write prompts. The skill just adds the instructions you'd otherwise repeat.",
                de: "Prompts schreibst du trotzdem. Der Skill ergänzt nur die Anleitung, die du sonst jedes Mal wiederholen müsstest."
              }
            }
          ]
        },
        {
          type: "choice",
          emoji: "📰",
          title: { en: "What would help Leo?", de: "Was würde Leo helfen?" },
          question: {
            en: "Every week Leo asks the AI to write his class newsletter. Every week he types the same 10 rules. What would help?",
            de: "Jede Woche lässt Leo die KI seinen Klassen-Newsletter schreiben. Jede Woche tippt er dieselben 10 Regeln. Was würde helfen?"
          },
          options: [
            {
              text: { en: "Start a new chat each time.", de: "Jedes Mal einen neuen Chat starten." },
              fb: {
                en: "A new chat starts from zero, so he'd still have to repeat the rules.",
                de: "Ein neuer Chat fängt bei null an, also müsste er die Regeln trotzdem wiederholen."
              }
            },
            {
              text: { en: "Learn to type faster.", de: "Schneller tippen lernen." },
              fb: {
                en: "That helps a little, but he'd still type the same rules every week.",
                de: "Das hilft ein bisschen, aber er würde trotzdem jede Woche dieselben Regeln tippen."
              }
            },
            {
              text: { en: "Save the rules as a skill.", de: "Die Regeln als Skill speichern." },
              correct: true,
              fb: {
                en: "Exactly. A \"Newsletter\" skill means he writes the rules once.",
                de: "Genau. Mit einem „Newsletter“-Skill schreibt er die Regeln nur einmal."
              }
            }
          ]
        }
      ]
    },

    // ------------------------------------------------------------------ 4
    {
      id: "l4",
      color: "#7C5CFF",
      sticker: "⚡",
      title: { en: "Superpowers", de: "Superpowers" },
      idea: {
        en: "Skills that give a coding AI good working habits.",
        de: "Skills, die einer Programmier-KI gute Arbeitsgewohnheiten geben."
      },
      screens: [
        {
          type: "info",
          emoji: "💻",
          title: { en: "AIs that build apps", de: "KIs, die Apps bauen" },
          body: [
            {
              en: "Some AI helpers build apps, games and websites. To do that, they write code.",
              de: "Manche KI-Helfer bauen Apps, Spiele und Webseiten. Dafür schreiben sie Code."
            },
            {
              en: "We'll call them coding AIs.",
              de: "Wir nennen sie Programmier-KIs."
            }
          ],
          word: {
            term: { en: "Code", de: "Code" },
            def: {
              en: "Instructions written in a special language that a computer follows. Apps, games and websites are made of code.",
              de: "Anweisungen in einer besonderen Sprache, die ein Computer befolgt. Apps, Spiele und Webseiten bestehen aus Code."
            }
          }
        },
        {
          type: "info",
          emoji: "⚡",
          title: { en: "Meet Superpowers", de: "Das ist Superpowers" },
          body: [
            {
              en: "Superpowers is a collection of about 15 skills for coding AIs.",
              de: "Superpowers ist eine Sammlung von etwa 15 Skills für Programmier-KIs."
            },
            {
              en: "It was made by Jesse Vincent and his team. It's free for anyone to use.",
              de: "Jesse Vincent und sein Team haben sie gemacht. Jeder darf sie kostenlos benutzen."
            },
            {
              en: "Its skills teach the AI good habits for building things carefully.",
              de: "Ihre Skills bringen der KI gute Gewohnheiten bei, um Dinge sorgfältig zu bauen."
            }
          ]
        },
        {
          type: "info",
          emoji: "🎮",
          title: { en: "Power-ups that switch on by themselves", de: "Power-ups, die sich selbst einschalten" },
          body: [
            {
              en: "In some games, a power-up switches on by itself right when you need it.",
              de: "In manchen Spielen schaltet sich ein Power-up genau dann von selbst ein, wenn du es brauchst."
            },
            {
              en: "Superpowers works like that. Before every task, the AI checks if a skill fits.",
              de: "Superpowers funktioniert so. Vor jeder Aufgabe prüft die KI, ob ein Skill passt."
            },
            {
              en: "If one fits, it has to use it. That's a rule, not a suggestion.",
              de: "Wenn einer passt, muss sie ihn benutzen. Das ist eine Regel, kein Vorschlag."
            }
          ]
        },
        {
          type: "info",
          emoji: "🙋",
          title: { en: "Habit 1: Ask before building", de: "Gewohnheit 1: Erst fragen, dann bauen" },
          body: [
            {
              en: "Before building anything, the AI asks you questions to find out what you really want.",
              de: "Bevor die KI irgendetwas baut, stellt sie dir Fragen, um herauszufinden, was du wirklich willst."
            },
            {
              en: "Then it writes down the idea and checks it with you. (This skill is called \"brainstorming\".)",
              de: "Dann schreibt sie die Idee auf und fragt dich, ob es so stimmt. (Dieser Skill heißt „brainstorming“.)"
            }
          ]
        },
        {
          type: "info",
          emoji: "🗺️",
          title: { en: "Habit 2: Make a plan", de: "Gewohnheit 2: Einen Plan machen" },
          body: [
            {
              en: "Next, the AI breaks the work into small, bite-sized tasks.",
              de: "Danach teilt die KI die Arbeit in kleine, mundgerechte Aufgaben auf."
            },
            {
              en: "Each task says exactly what to do and how to check that it worked.",
              de: "Bei jeder Aufgabe steht genau, was zu tun ist und wie man prüft, ob es geklappt hat."
            }
          ]
        },
        {
          type: "info",
          emoji: "🧪",
          title: { en: "Habit 3: Test first", de: "Gewohnheit 3: Zuerst testen" },
          body: [
            {
              en: "A test is a tiny check that code does what it should. Like poking a cake with a toothpick to see if it's baked.",
              de: "Ein Test ist eine kleine Prüfung, ob der Code macht, was er soll. So wie wenn du mit einem Zahnstocher in einen Kuchen stichst, um zu sehen, ob er fertig ist."
            },
            {
              en: "Superpowers makes the AI write the test first. The test fails, because nothing is built yet.",
              de: "Superpowers lässt die KI zuerst den Test schreiben. Der Test schlägt fehl, weil noch nichts gebaut ist."
            },
            {
              en: "Then the AI writes just enough code to make the test pass.",
              de: "Dann schreibt die KI gerade genug Code, damit der Test besteht."
            }
          ],
          word: {
            term: { en: "Test", de: "Test" },
            def: {
              en: "A small check that makes sure a piece of code works.",
              de: "Eine kleine Prüfung, die sicherstellt, dass ein Stück Code funktioniert."
            }
          }
        },
        {
          type: "info",
          emoji: "🕵️",
          title: { en: "Habit 4: Debug like a detective", de: "Gewohnheit 4: Fehlersuche wie ein Detektiv" },
          body: [
            {
              en: "Superpowers has one big rule for bugs: no fixing until you've found the real cause.",
              de: "Superpowers hat eine große Regel für Bugs: Nichts reparieren, bevor du die echte Ursache gefunden hast."
            },
            {
              en: "So the AI works in 4 steps:",
              de: "Deshalb arbeitet die KI in 4 Schritten:"
            }
          ],
          list: [
            { icon: "🔎", text: { en: "Find the real cause.", de: "Die echte Ursache finden." } },
            { icon: "🪙", text: { en: "Compare with something that works.", de: "Mit etwas vergleichen, das funktioniert." } },
            { icon: "💭", text: { en: "Make one guess and test it.", de: "Eine Vermutung aufstellen und testen." } },
            { icon: "🛠️", text: { en: "Fix it, and check that it worked.", de: "Reparieren und prüfen, ob es geklappt hat." } }
          ],
          word: {
            term: { en: "Bug / debugging", de: "Bug / Debugging" },
            def: {
              en: "A bug is a mistake in code that makes something go wrong. Debugging means finding and fixing it.",
              de: "Ein Bug ist ein Fehler im Code, durch den etwas schiefgeht. Debugging heißt, ihn zu finden und zu beheben."
            }
          }
        },
        {
          type: "info",
          emoji: "✅",
          title: { en: "Habit 5: Prove it's done", de: "Gewohnheit 5: Beweisen, dass es fertig ist" },
          body: [
            {
              en: "The AI isn't allowed to say \"Done!\" until it has checked that it really works.",
              de: "Die KI darf erst „Fertig!“ sagen, wenn sie geprüft hat, dass es wirklich funktioniert."
            },
            {
              en: "\"I think it works\" isn't good enough. It needs proof.",
              de: "„Ich glaube, es funktioniert“ reicht nicht. Sie braucht einen Beweis."
            }
          ]
        },
        {
          type: "info",
          emoji: "👓",
          title: { en: "Habit 6: Get a second look", de: "Gewohnheit 6: Jemand anderes drüberschauen lassen" },
          body: [
            {
              en: "When a big piece of work is finished, it gets reviewed. A review means checking someone's work for problems.",
              de: "Wenn ein großes Stück Arbeit fertig ist, wird es überprüft. Bei so einem Review schaut man die Arbeit nach Fehlern durch."
            },
            {
              en: "If the review finds a serious problem, it must be fixed before moving on.",
              de: "Wenn dabei ein ernstes Problem gefunden wird, muss es repariert werden, bevor es weitergeht."
            }
          ]
        },
        {
          type: "place",
          layout: "slots",
          title: { en: "Put the habits in order", de: "Bring die Gewohnheiten in die richtige Reihenfolge" },
          intro: {
            en: "How does a Superpowers AI build something? Put the steps in order.",
            de: "Wie baut eine KI mit Superpowers etwas? Bring die Schritte in die richtige Reihenfolge."
          },
          targets: [
            { id: "s1", label: { en: "Step 1", de: "Schritt 1" } },
            { id: "s2", label: { en: "Step 2", de: "Schritt 2" } },
            { id: "s3", label: { en: "Step 3", de: "Schritt 3" } },
            { id: "s4", label: { en: "Step 4", de: "Schritt 4" } }
          ],
          chips: [
            {
              target: "s3",
              text: { en: "🧪 Build it, test first", de: "🧪 Bauen, zuerst testen" },
              why: {
                en: "Building comes after there's a plan to follow.",
                de: "Gebaut wird erst, wenn es einen Plan gibt."
              }
            },
            {
              target: "s1",
              text: { en: "🙋 Ask questions about the idea", de: "🙋 Fragen zur Idee stellen" },
              why: {
                en: "Asking questions comes first, before anything else. You can't plan what you don't understand yet.",
                de: "Fragen kommen ganz zuerst. Man kann nichts planen, was man noch nicht versteht."
              }
            },
            {
              target: "s4",
              text: { en: "👓 Get it reviewed", de: "👓 Überprüfen lassen" },
              why: {
                en: "A review checks finished work, so it comes last.",
                de: "Ein Review prüft fertige Arbeit, deshalb kommt es zum Schluss."
              }
            },
            {
              target: "s2",
              text: { en: "🗺️ Make a plan of small tasks", de: "🗺️ Einen Plan mit kleinen Aufgaben machen" },
              why: {
                en: "The plan comes after the questions (so the AI knows what you want) and before building.",
                de: "Der Plan kommt nach den Fragen (damit die KI weiß, was du willst) und vor dem Bauen."
              }
            }
          ]
        },
        {
          type: "info",
          emoji: "⭐",
          title: { en: "Game: Bug detective", de: "Spiel: Bug-Detektiv" },
          body: [
            {
              en: "In a little game, you catch stars. Each star should give you 1 point.",
              de: "In einem kleinen Spiel fängst du Sterne. Jeder Stern soll 1 Punkt geben."
            },
            {
              en: "But the score stays at 0! The AI uses the Superpowers debugging skill. Help it choose each step.",
              de: "Aber der Punktestand bleibt bei 0! Die KI benutzt den Debugging-Skill von Superpowers. Hilf ihr bei jedem Schritt."
            }
          ]
        },
        {
          type: "choice",
          emoji: "🔎",
          title: { en: "Detective step 1: Find the cause", de: "Detektiv-Schritt 1: Ursache finden" },
          question: { en: "What should the AI do first?", de: "Was soll die KI zuerst tun?" },
          options: [
            {
              text: { en: "Change some code quickly and hope it works", de: "Schnell irgendwas am Code ändern und hoffen" },
              fb: {
                en: "That's guessing! Superpowers' rule: no fixes until you've found the real cause.",
                de: "Das ist Raten! Die Regel von Superpowers: Nichts reparieren, bevor die echte Ursache gefunden ist."
              }
            },
            {
              text: {
                en: "Look closely at what happens when you catch a star",
                de: "Genau anschauen, was passiert, wenn man einen Stern fängt"
              },
              correct: true,
              fb: {
                en: "Good detective work! The AI finds that catching a star does happen. But the score doesn't change.",
                de: "Gute Detektivarbeit! Die KI findet heraus: Das Fangen klappt. Aber der Punktestand ändert sich nicht."
              }
            },
            {
              text: { en: "Say \"Fixed!\" and hope nobody checks", de: "„Repariert!“ sagen und hoffen, dass keiner nachschaut" },
              fb: {
                en: "It isn't fixed yet. And Superpowers never lets the AI say it's done without proof.",
                de: "Es ist noch gar nicht repariert. Und Superpowers lässt die KI nie ohne Beweis „fertig“ sagen."
              }
            }
          ]
        },
        {
          type: "choice",
          emoji: "🪙",
          title: { en: "Detective step 2: Compare", de: "Detektiv-Schritt 2: Vergleichen" },
          question: {
            en: "The game also has coins, and the coin counter works fine. What next?",
            de: "Im Spiel gibt es auch Münzen, und der Münzzähler funktioniert. Was jetzt?"
          },
          options: [
            {
              text: { en: "Delete the whole game and start again", de: "Das ganze Spiel löschen und neu anfangen" },
              fb: {
                en: "Way too much! First learn from the part that already works.",
                de: "Viel zu viel! Lern erst von dem Teil, der schon funktioniert."
              }
            },
            {
              text: {
                en: "Compare the star code with the coin code",
                de: "Den Stern-Code mit dem Münz-Code vergleichen"
              },
              correct: true,
              fb: {
                en: "Smart! Comparing shows a difference: coins add points to \"score\". Stars add points to \"scroe\". A typo!",
                de: "Schlau! Beim Vergleichen fällt ein Unterschied auf: Münzen zählen zu „score“. Sterne zählen zu „scroe“. Ein Tippfehler!"
              }
            }
          ]
        },
        {
          type: "choice",
          emoji: "💭",
          title: { en: "Detective step 3: Test one guess", de: "Detektiv-Schritt 3: Eine Vermutung testen" },
          question: {
            en: "The AI's guess: the typo \"scroe\" is the problem. What now?",
            de: "Die Vermutung der KI: Der Tippfehler „scroe“ ist das Problem. Was jetzt?"
          },
          options: [
            {
              text: { en: "Change ten things at once", de: "Zehn Dinge gleichzeitig ändern" },
              fb: {
                en: "If you change ten things, you won't know which one helped. One guess at a time.",
                de: "Wenn du zehn Dinge änderst, weißt du nicht, welches geholfen hat. Immer nur eine Vermutung auf einmal."
              }
            },
            {
              text: {
                en: "Test just that one guess with a small change",
                de: "Nur diese eine Vermutung mit einer kleinen Änderung testen"
              },
              correct: true,
              fb: {
                en: "Yes! One small test. And the guess was right: with the spelling fixed, a star gives 1 point.",
                de: "Ja! Ein kleiner Test. Und die Vermutung stimmt: Mit der richtigen Schreibweise gibt ein Stern 1 Punkt."
              }
            }
          ]
        },
        {
          type: "choice",
          emoji: "🛠️",
          title: { en: "Detective step 4: Fix it properly", de: "Detektiv-Schritt 4: Richtig reparieren" },
          question: { en: "How should the AI finish the job?", de: "Wie soll die KI die Arbeit abschließen?" },
          options: [
            {
              text: { en: "Fix it and say \"Done!\" without checking", de: "Reparieren und ohne Prüfen „Fertig!“ sagen" },
              fb: {
                en: "Almost! Superpowers says: prove it works before saying it's done.",
                de: "Fast! Superpowers sagt: Erst beweisen, dass es funktioniert, dann „fertig“ sagen."
              }
            },
            {
              text: {
                en: "Write a test that catches this bug, fix it, and check that the test passes",
                de: "Einen Test schreiben, der diesen Bug erkennt, reparieren und prüfen, ob der Test besteht"
              },
              correct: true,
              fb: {
                en: "⭐ Score: 1! Bug squashed, and the test makes sure it never comes back.",
                de: "⭐ Punkte: 1! Bug erledigt, und der Test sorgt dafür, dass er nicht zurückkommt."
              }
            }
          ]
        },
        {
          type: "choice",
          emoji: "⚡",
          title: { en: "Quick check", de: "Kurzer Check" },
          question: { en: "How do Superpowers skills get used?", de: "Wie werden die Skills von Superpowers benutzt?" },
          options: [
            {
              text: {
                en: "They switch on by themselves when they fit the task",
                de: "Sie schalten sich von selbst ein, wenn sie zur Aufgabe passen"
              },
              correct: true,
              fb: {
                en: "Right! Like automatic power-ups.",
                de: "Richtig! Wie automatische Power-ups."
              }
            },
            {
              text: { en: "Only once a year, as a special treat", de: "Nur einmal im Jahr, als besondere Belohnung" },
              fb: {
                en: "Ha, no. They get checked before every single task.",
                de: "Haha, nein. Sie werden vor jeder einzelnen Aufgabe geprüft."
              }
            },
            {
              text: { en: "Only if you pay extra", de: "Nur wenn man extra bezahlt" },
              fb: {
                en: "Superpowers is free for anyone to use.",
                de: "Superpowers ist für alle kostenlos."
              }
            }
          ]
        }
      ]
    },

    // ------------------------------------------------------------------ 5
    {
      id: "l5",
      color: "#1E88E5",
      sticker: "🏆",
      title: { en: "gstack", de: "gstack" },
      idea: {
        en: "Skills that make a coding AI act like different team members.",
        de: "Skills, mit denen eine Programmier-KI wie verschiedene Teammitglieder arbeitet."
      },
      screens: [
        {
          type: "info",
          emoji: "🏢",
          title: { en: "Meet gstack", de: "Das ist gstack" },
          body: [
            {
              en: "gstack is another free skill collection for coding AIs.",
              de: "gstack ist eine weitere kostenlose Skill-Sammlung für Programmier-KIs."
            },
            {
              en: "It was made by Garry Tan. He runs Y Combinator, a famous company that helps new startups get going.",
              de: "Garry Tan hat sie gemacht. Er leitet Y Combinator, eine berühmte Firma, die neuen Start-ups beim Durchstarten hilft."
            }
          ],
          word: {
            term: { en: "Startup", de: "Start-up" },
            def: {
              en: "A brand-new company that's trying to grow fast.",
              de: "Eine ganz neue Firma, die schnell wachsen will."
            }
          }
        },
        {
          type: "info",
          emoji: "⚽",
          title: { en: "A team, not just habits", de: "Ein Team, nicht nur Gewohnheiten" },
          body: [
            {
              en: "gstack's skills make the AI act like different members of a team.",
              de: "Mit den Skills von gstack verhält sich die KI wie verschiedene Mitglieder eines Teams."
            },
            {
              en: "Each one has its own job, like the positions on a sports team.",
              de: "Jedes hat seine eigene Aufgabe, so wie die Positionen in einer Sportmannschaft."
            }
          ]
        },
        {
          type: "info",
          emoji: "⌨️",
          title: { en: "You call the player", de: "Du rufst den Spieler auf" },
          body: [
            {
              en: "To call a team member, you usually type a slash and its name. For example: /qa",
              de: "Um ein Teammitglied aufzurufen, tippst du meistens einen Schrägstrich und seinen Namen. Zum Beispiel: /qa"
            },
            {
              en: "Then the AI plays that role, like a coach sending a player onto the field.",
              de: "Dann übernimmt die KI diese Rolle, so wie ein Trainer einen Spieler aufs Feld schickt."
            }
          ],
          word: {
            term: { en: "Slash command", de: "Slash-Befehl" },
            def: {
              en: "A command that starts with / (a slash), like /review. It tells the AI which skill to use.",
              de: "Ein Befehl, der mit / (einem Schrägstrich, englisch „slash“) anfängt, zum Beispiel /review. Er sagt der KI, welchen Skill sie benutzen soll."
            }
          }
        },
        {
          type: "roles",
          emoji: "🧭",
          title: { en: "The planners", de: "Die Planer" },
          roles: [
            {
              cmd: "/office-hours",
              icon: "🧑‍🏫",
              role: { en: "The mentor", de: "Die Mentorin" },
              text: {
                en: "Pushes back on your idea before you build anything, then writes a plan the others can read.",
                de: "Hinterfragt deine Idee, bevor du etwas baust, und schreibt dann einen Plan, den die anderen lesen können."
              }
            },
            {
              cmd: "/plan-ceo-review",
              icon: "👔",
              role: { en: "The boss (CEO)", de: "Die Chefin (CEO)" },
              text: {
                en: "Rethinks the idea and looks for a better version of it. A CEO is the top boss of a company.",
                de: "Denkt die Idee neu und sucht nach einer besseren Version. CEO ist die oberste Chefin einer Firma."
              }
            },
            {
              cmd: "/plan-eng-review",
              icon: "📐",
              role: { en: "The engineer", de: "Der Ingenieur" },
              text: {
                en: "Decides how it will be built and plans the tests before any code is written.",
                de: "Legt fest, wie es gebaut wird, und plant die Tests, bevor Code geschrieben wird."
              }
            }
          ]
        },
        {
          type: "roles",
          emoji: "🔍",
          title: { en: "The checkers", de: "Die Prüfer" },
          roles: [
            {
              cmd: "/review",
              icon: "🧐",
              role: { en: "The code checker", de: "Die Code-Prüferin" },
              text: {
                en: "Reads the new code and hunts for bugs that could break things. Fixes the easy ones and asks you about the rest.",
                de: "Liest den neuen Code und sucht Bugs, die etwas kaputt machen könnten. Repariert die einfachen und fragt dich bei den anderen."
              }
            },
            {
              cmd: "/qa",
              icon: "🧪",
              role: { en: "The tester", de: "Der Tester" },
              text: {
                en: "Tries out your website like a real person, in a real browser (the app you use to visit websites, like Chrome or Safari). Finds bugs, fixes them, and checks again.",
                de: "Probiert deine Webseite aus wie ein echter Mensch, in einem echten Browser (dem Programm, mit dem du Webseiten öffnest, zum Beispiel Chrome oder Safari). Findet Bugs, repariert sie und prüft nochmal."
              }
            }
          ]
        },
        {
          type: "roles",
          emoji: "🏁",
          title: { en: "The finisher and the guard", de: "Der Abschließer und die Wache" },
          roles: [
            {
              cmd: "/gstack-ship",
              icon: "🚀",
              role: { en: "The finisher", de: "Die Abschließerin" },
              text: {
                en: "Runs the tests and checks, then hands in the finished work for a person to approve, with a list of what was checked.",
                de: "Lässt die Tests und Prüfungen laufen und reicht die fertige Arbeit dann zur Freigabe ein, mit einer Liste, was geprüft wurde."
              }
            },
            {
              cmd: "/careful",
              icon: "🛡️",
              role: { en: "The safety guard", de: "Die Sicherheitswache" },
              text: {
                en: "Warns before the AI runs a command that could delete important things.",
                de: "Warnt, bevor die KI einen Befehl ausführt, der wichtige Dinge löschen könnte."
              }
            }
          ]
        },
        {
          type: "info",
          emoji: "📊",
          title: { en: "gstack tests itself", de: "gstack testet sich selbst" },
          body: [
            {
              en: "gstack has about 65 skills, but only 10 are switched on at the start. You can add more later.",
              de: "gstack hat etwa 65 Skills, aber am Anfang sind nur 10 eingeschaltet. Mehr kann man später dazunehmen."
            },
            {
              en: "It measures whether each skill really helps. Skills that lose get deleted.",
              de: "Es misst, ob jeder Skill wirklich hilft. Skills, die verlieren, werden gelöscht."
            },
            {
              en: "For example, a debugging skill called /investigate was removed because tests showed it didn't help.",
              de: "Zum Beispiel wurde ein Debugging-Skill namens /investigate entfernt, weil Tests zeigten, dass er nicht half."
            }
          ]
        },
        {
          type: "place",
          layout: "jobs",
          title: { en: "Who do you call?", de: "Wen rufst du?" },
          intro: {
            en: "Match each job to the team member who does it.",
            de: "Ordne jede Aufgabe dem Teammitglied zu, das sie erledigt."
          },
          targets: [
            {
              id: "office",
              label: { en: "\"I have a new app idea. Is it a good one?\"", de: "„Ich habe eine neue App-Idee. Ist sie gut?“" },
              hint: {
                en: "This job needs the mentor, who questions an idea before anything is built.",
                de: "Hierfür brauchst du die Mentorin, die eine Idee hinterfragt, bevor etwas gebaut wird."
              }
            },
            {
              id: "ceo",
              label: { en: "\"Is this plan the best version of my idea?\"", de: "„Ist dieser Plan die beste Version meiner Idee?“" },
              hint: {
                en: "This job needs the boss, who rethinks the plan and looks for a better version.",
                de: "Hierfür brauchst du die Chefin, die den Plan neu denkt und eine bessere Version sucht."
              }
            },
            {
              id: "review",
              label: { en: "\"Check my new code for bugs.\"", de: "„Prüf meinen neuen Code auf Bugs.“" },
              hint: {
                en: "This job needs the code checker, who reads new code.",
                de: "Hierfür brauchst du die Code-Prüferin, die neuen Code liest."
              }
            },
            {
              id: "qa",
              label: {
                en: "\"Click through my website like a real user.\"",
                de: "„Klick dich durch meine Webseite wie eine echte Nutzerin.“"
              },
              hint: {
                en: "This job needs the tester, who tries things out in a real browser.",
                de: "Hierfür brauchst du den Tester, der Dinge in einem echten Browser ausprobiert."
              }
            },
            {
              id: "ship",
              label: { en: "\"It's all finished. Run the checks and hand it in.\"", de: "„Alles fertig. Lass die Prüfungen laufen und reich es ein.“" },
              hint: {
                en: "This job needs the finisher, who does the final checks and hands the work in.",
                de: "Hierfür brauchst du die Abschließerin, die die letzten Prüfungen macht und die Arbeit einreicht."
              }
            },
            {
              id: "careful",
              label: { en: "\"Stop me before I delete something important!\"", de: "„Halt mich auf, bevor ich etwas Wichtiges lösche!“" },
              hint: {
                en: "This job needs the safety guard.",
                de: "Hierfür brauchst du die Sicherheitswache."
              }
            }
          ],
          chips: [
            { target: "qa", text: { en: "🧪 /qa · Tester", de: "🧪 /qa · Tester" }, why: { en: "/qa is the tester.", de: "/qa ist der Tester." } },
            { target: "careful", text: { en: "🛡️ /careful · Guard", de: "🛡️ /careful · Wache" }, why: { en: "/careful is the safety guard.", de: "/careful ist die Sicherheitswache." } },
            { target: "office", text: { en: "🧑‍🏫 /office-hours · Mentor", de: "🧑‍🏫 /office-hours · Mentorin" }, why: { en: "/office-hours is the mentor.", de: "/office-hours ist die Mentorin." } },
            { target: "ship", text: { en: "🚀 /gstack-ship · Finisher", de: "🚀 /gstack-ship · Abschließerin" }, why: { en: "/gstack-ship is the finisher.", de: "/gstack-ship ist die Abschließerin." } },
            { target: "review", text: { en: "🧐 /review · Code checker", de: "🧐 /review · Code-Prüferin" }, why: { en: "/review is the code checker.", de: "/review ist die Code-Prüferin." } },
            { target: "ceo", text: { en: "👔 /plan-ceo-review · Boss", de: "👔 /plan-ceo-review · Chefin" }, why: { en: "/plan-ceo-review is the boss.", de: "/plan-ceo-review ist die Chefin." } }
          ]
        },
        {
          type: "choice",
          emoji: "⌨️",
          title: { en: "Quick check", de: "Kurzer Check" },
          question: { en: "How do you usually use a gstack skill?", de: "Wie benutzt man einen gstack-Skill meistens?" },
          options: [
            {
              text: {
                en: "Wait for it to switch on by itself",
                de: "Warten, bis er sich von selbst einschaltet"
              },
              fb: {
                en: "That's how Superpowers works. In gstack you usually call the team member yourself.",
                de: "So funktioniert Superpowers. Bei gstack rufst du das Teammitglied meistens selbst auf."
              }
            },
            {
              text: { en: "Type a slash and its name, like /qa", de: "Einen Schrägstrich und den Namen tippen, zum Beispiel /qa" },
              correct: true,
              fb: {
                en: "Yes! Like a coach calling a player onto the field.",
                de: "Ja! Wie ein Trainer, der einen Spieler aufs Feld ruft."
              }
            },
            {
              text: { en: "Phone Garry Tan", de: "Garry Tan anrufen" },
              fb: {
                en: "Ha! No phone calls needed. You type a command like /review.",
                de: "Haha! Kein Anruf nötig. Du tippst einen Befehl wie /review."
              }
            }
          ]
        }
      ]
    },

    // ------------------------------------------------------------------ 6
    {
      id: "l6",
      color: "#E84393",
      sticker: "⚖️",
      title: { en: "Superpowers vs gstack", de: "Superpowers und gstack im Vergleich" },
      idea: {
        en: "How the two are alike, and how they're different.",
        de: "Was gleich ist und was anders."
      },
      screens: [
        {
          type: "info",
          emoji: "🤝",
          title: { en: "How they're alike", de: "Was gleich ist" },
          list: [
            {
              icon: "📇",
              text: { en: "Both are collections of skills.", de: "Beide sind Sammlungen von Skills." }
            },
            {
              icon: "💻",
              text: {
                en: "Both are for coding AIs, like Claude, and work with other AI helpers too.",
                de: "Beide sind für Programmier-KIs wie Claude und funktionieren auch mit anderen KI-Helfern."
              }
            },
            { icon: "🎁", text: { en: "Both are free.", de: "Beide sind kostenlos." } },
            {
              icon: "🧠",
              text: {
                en: "Both care about planning before building, testing, and checking work.",
                de: "Beiden ist wichtig: planen vor dem Bauen, testen und die Arbeit überprüfen."
              }
            }
          ]
        },
        {
          type: "compare",
          emoji: "🎮",
          title: { en: "Difference 1: Habits or team?", de: "Unterschied 1: Gewohnheiten oder Team?" },
          left: {
            en: "Superpowers teaches the AI how to work: good habits, step by step. Like a pack of power-ups.",
            de: "Superpowers bringt der KI bei, wie sie arbeiten soll: gute Gewohnheiten, Schritt für Schritt. Wie ein Paket Power-ups."
          },
          right: {
            en: "gstack gives the AI different jobs to play: mentor, tester, guard… Like a team roster.",
            de: "gstack gibt der KI verschiedene Rollen: Mentorin, Tester, Wache … Wie die Aufstellung einer Mannschaft."
          }
        },
        {
          type: "compare",
          emoji: "🔔",
          title: { en: "Difference 2: Automatic or on call?", de: "Unterschied 2: Automatisch oder auf Abruf?" },
          left: {
            en: "Its skills switch on by themselves whenever they fit the task.",
            de: "Ihre Skills schalten sich von selbst ein, wann immer sie zur Aufgabe passen."
          },
          right: {
            en: "You usually call the team member you want, by typing something like /review.",
            de: "Du rufst meistens das Teammitglied auf, das du willst, indem du so etwas wie /review tippst."
          }
        },
        {
          type: "compare",
          emoji: "📦",
          title: { en: "Difference 3: Size and scorekeeping", de: "Unterschied 3: Größe und Punktezählen" },
          left: {
            en: "About 15 skills, made by Jesse Vincent and his team.",
            de: "Etwa 15 Skills, gemacht von Jesse Vincent und seinem Team."
          },
          right: {
            en: "About 65 skills (10 at the start), made by Garry Tan. It publishes its test results and deletes skills that lose.",
            de: "Etwa 65 Skills (10 am Anfang), gemacht von Garry Tan. Es veröffentlicht seine Testergebnisse und löscht Skills, die verlieren."
          }
        },
        {
          type: "place",
          layout: "bins",
          title: { en: "Sort it out", de: "Sortier es" },
          intro: {
            en: "Is each sentence true for Superpowers, gstack, or both?",
            de: "Stimmt jeder Satz für Superpowers, für gstack oder für beide?"
          },
          targets: [
            { id: "sp", label: { en: "⚡ Superpowers", de: "⚡ Superpowers" } },
            { id: "both", label: { en: "🤝 Both", de: "🤝 Beide" } },
            { id: "gs", label: { en: "🏆 gstack", de: "🏆 gstack" } }
          ],
          chips: [
            {
              target: "both",
              text: { en: "Made of skills", de: "Besteht aus Skills" },
              why: { en: "Both are skill collections, so this goes in the middle.", de: "Beide sind Skill-Sammlungen, also gehört das in die Mitte." }
            },
            {
              target: "sp",
              text: { en: "Skills switch on by themselves", de: "Skills schalten sich selbst ein" },
              why: { en: "That's Superpowers. With gstack you usually call the skill yourself.", de: "Das ist Superpowers. Bei gstack rufst du den Skill meistens selbst auf." }
            },
            {
              target: "gs",
              text: { en: "You call team members like /qa", de: "Man ruft Teammitglieder wie /qa auf" },
              why: { en: "Team members called with a slash are gstack's thing.", de: "Teammitglieder, die man mit Schrägstrich aufruft, gibt es bei gstack." }
            },
            {
              target: "both",
              text: { en: "Free to use", de: "Kostenlos" },
              why: { en: "Both are free, so this goes in the middle.", de: "Beide sind kostenlos, also gehört das in die Mitte." }
            },
            {
              target: "sp",
              text: { en: "Made by Jesse Vincent", de: "Gemacht von Jesse Vincent" },
              why: { en: "Jesse Vincent made Superpowers.", de: "Jesse Vincent hat Superpowers gemacht." }
            },
            {
              target: "gs",
              text: { en: "Made by Garry Tan", de: "Gemacht von Garry Tan" },
              why: { en: "Garry Tan made gstack.", de: "Garry Tan hat gstack gemacht." }
            },
            {
              target: "both",
              text: { en: "Plans before building", de: "Plant vor dem Bauen" },
              why: { en: "Both plan first: Superpowers with brainstorming and plans, gstack with /office-hours and the plan reviews.", de: "Beide planen zuerst: Superpowers mit Brainstorming und Plänen, gstack mit /office-hours und den Plan-Reviews." }
            },
            {
              target: "sp",
              text: { en: "Debugs in 4 detective steps", de: "Debuggt in 4 Detektiv-Schritten" },
              why: { en: "The 4-step detective method is a Superpowers skill.", de: "Die 4-Schritte-Detektivmethode ist ein Skill von Superpowers." }
            },
            {
              target: "gs",
              text: { en: "Deletes skills that don't help", de: "Löscht Skills, die nicht helfen" },
              why: { en: "gstack measures its skills and removes the ones that don't help.", de: "gstack misst seine Skills und entfernt die, die nicht helfen." }
            }
          ]
        },
        {
          type: "choice",
          emoji: "🤔",
          title: { en: "Which one fits?", de: "Was passt?" },
          question: {
            en: "Mia wants her AI to follow good habits automatically, without remembering any commands. Which fits best?",
            de: "Mia möchte, dass ihre KI automatisch gute Gewohnheiten befolgt, ohne dass sie sich Befehle merken muss. Was passt am besten?"
          },
          options: [
            {
              text: { en: "⚡ Superpowers", de: "⚡ Superpowers" },
              correct: true,
              fb: {
                en: "Yes! Superpowers' skills switch on by themselves.",
                de: "Ja! Die Skills von Superpowers schalten sich von selbst ein."
              }
            },
            {
              text: { en: "🏆 gstack", de: "🏆 gstack" },
              fb: {
                en: "With gstack, Mia would usually type commands like /review. She wants it automatic.",
                de: "Bei gstack würde Mia meistens Befehle wie /review tippen. Sie will es aber automatisch."
              }
            }
          ]
        },
        {
          type: "choice",
          emoji: "🌐",
          title: { en: "Which one fits?", de: "Was passt?" },
          question: {
            en: "Sam wants to call in a \"tester\" who clicks through his website like a real person. Which fits best?",
            de: "Sam will einen „Tester“ dazuholen, der sich wie ein echter Mensch durch seine Webseite klickt. Was passt am besten?"
          },
          options: [
            {
              text: { en: "⚡ Superpowers", de: "⚡ Superpowers" },
              fb: {
                en: "Superpowers is about habits, not team roles. A \"tester\" you can call is gstack's /qa.",
                de: "Bei Superpowers geht es um Gewohnheiten, nicht um Rollen. Einen „Tester“ zum Aufrufen gibt es bei gstack: /qa."
              }
            },
            {
              text: { en: "🏆 gstack", de: "🏆 gstack" },
              correct: true,
              fb: {
                en: "Right! He'd type /qa to call the tester.",
                de: "Richtig! Er würde /qa tippen, um den Tester zu rufen."
              }
            }
          ]
        },
        {
          type: "info",
          emoji: "🌈",
          title: { en: "Which one is better?", de: "Welches ist besser?" },
          body: [
            {
              en: "Neither! They're different tools for the same goal: careful, good work.",
              de: "Keins! Es sind verschiedene Werkzeuge für dasselbe Ziel: sorgfältige, gute Arbeit."
            },
            {
              en: "Some people like automatic habits. Some like calling a team. And anyone can write their own skills.",
              de: "Manche mögen automatische Gewohnheiten. Manche rufen lieber ein Team. Und jeder kann eigene Skills schreiben."
            }
          ]
        }
      ]
    },

    // ------------------------------------------------------------------ bonus
    {
      id: "bonus",
      bonus: true,
      color: "#F97316",
      sticker: "🛠️",
      title: { en: "Make your own skill", de: "Bau deinen eigenen Skill" },
      idea: {
        en: "Write a skill card for something in your life, then test it.",
        de: "Schreib eine Skill-Karte für etwas aus deinem Leben und teste sie."
      },
      screens: [
        {
          type: "info",
          emoji: "🛠️",
          title: { en: "Your turn to make a skill", de: "Jetzt baust du einen Skill" },
          body: [
            {
              en: "You know what goes on a skill card: a name, a \"use me when…\" line, and the steps.",
              de: "Du weißt, was auf eine Skill-Karte gehört: ein Name, eine „Benutz mich, wenn …“-Zeile und die Schritte."
            },
            {
              en: "Now make one for something in your own life. Some ideas:",
              de: "Jetzt machst du eine für etwas aus deinem eigenen Leben. Ein paar Ideen:"
            }
          ],
          list: [
            { icon: "🎒", text: { en: "Packing my school bag", de: "Schultasche packen" } },
            { icon: "🐶", text: { en: "Looking after my pet", de: "Mich um mein Haustier kümmern" } },
            { icon: "🎂", text: { en: "Planning a surprise for someone", de: "Eine Überraschung für jemanden planen" } }
          ]
        },
        {
          type: "skillmaker",
          title: { en: "Write your skill card", de: "Schreib deine Skill-Karte" },
          intro: {
            en: "Fill in the card. The preview shows what it looks like.",
            de: "Füll die Karte aus. Die Vorschau zeigt, wie sie aussieht."
          },
          ui: {
            name: { en: "📛 Name", de: "📛 Name" },
            namePh: { en: "e.g. School bag helper", de: "z. B. Schultaschen-Helfer" },
            when: { en: "🔔 Use me when…", de: "🔔 Benutz mich, wenn …" },
            whenPh: { en: "e.g. someone needs to pack their school bag", de: "z. B. jemand seine Schultasche packen muss" },
            steps: { en: "📝 Steps", de: "📝 Schritte" },
            stepPh: { en: "Step", de: "Schritt" },
            preview: { en: "Preview", de: "Vorschau" },
            need: {
              en: "Fill in a name, the \"use me when\" line and at least one step.",
              de: "Füll einen Namen, die „Benutz mich, wenn“-Zeile und mindestens einen Schritt aus."
            },
            ready: { en: "Your card is ready! Next, test it.", de: "Deine Karte ist fertig! Als Nächstes testest du sie." },
            empty: { en: "(empty)", de: "(leer)" }
          }
        },
        {
          type: "skilltest",
          title: { en: "Test your skill", de: "Teste deinen Skill" },
          intro: {
            en: "Write a request, like someone asking the AI for help. Will the AI pick up your card?",
            de: "Schreib eine Bitte, so als würde jemand die KI um Hilfe bitten. Nimmt die KI deine Karte?"
          },
          ui: {
            ph: { en: "e.g. Can you help me pack my school bag?", de: "z. B. Hilfst du mir, meine Schultasche zu packen?" },
            send: { en: "📨 Send to the AI", de: "📨 An die KI senden" },
            checking: { en: "The AI reads the \"use me when\" line…", de: "Die KI liest die „Benutz mich, wenn“-Zeile …" },
            match: {
              en: "It fits! The AI picks up your card and follows your steps.",
              de: "Passt! Die KI nimmt deine Karte und folgt deinen Schritten."
            },
            noMatch: {
              en: "Hmm, this request doesn't match your \"use me when\" line, so the AI leaves your card in the box. Try a request that fits, or make your line clearer.",
              de: "Hmm, diese Bitte passt nicht zu deiner „Benutz mich, wenn“-Zeile, also lässt die KI deine Karte in der Box. Probier eine Bitte, die passt, oder mach deine Zeile klarer."
            },
            noCard: {
              en: "First write your skill card on the screen before.",
              de: "Schreib zuerst deine Skill-Karte auf der Seite davor."
            },
            tip: {
              en: "Tip: a real AI understands what words mean. Our pretend AI is simpler: it looks for the same words. So use some words from your \"use me when\" line.",
              de: "Tipp: Eine echte KI versteht, was Wörter bedeuten. Unsere Spiel-KI ist einfacher: Sie sucht nach gleichen Wörtern. Benutz also ein paar Wörter aus deiner „Benutz mich, wenn“-Zeile."
            },
            tryOff: { en: "Try one that doesn't fit:", de: "Probier eine, die nicht passt:" },
            offTopic: { en: "What's the tallest mountain in the world?", de: "Was ist der höchste Berg der Welt?" }
          }
        },
        {
          type: "skillfile",
          emoji: "📄",
          title: { en: "Your skill as a real file", de: "Dein Skill als echte Datei" },
          body: [
            {
              en: "This is what your card looks like as a real skill file.",
              de: "So sieht deine Karte als echte Skill-Datei aus."
            },
            {
              en: "The part between the --- lines is the label the AI reads first. Below it are the steps.",
              de: "Der Teil zwischen den Strich-Linien (---) ist das Etikett, das die KI zuerst liest. Darunter stehen die Schritte."
            }
          ],
          ui: {
            copy: { en: "📋 Copy my skill", de: "📋 Skill kopieren" },
            copied: { en: "Copied!", de: "Kopiert!" },
            descPrefix: { en: "Use when ", de: "Benutz mich, wenn " }
          }
        }
      ]
    }
  ],

  // A real AI matches requests by meaning; the pretend AI in the bonus test only
  // compares words, so these common words are ignored when comparing.
  stopWords: [
    "when", "someone", "somebody", "wants", "want", "with", "what", "that", "this", "have", "help",
    "from", "your", "they", "their", "about", "please", "could", "would", "need", "needs", "like",
    "make", "them", "then", "there", "just", "some", "will", "should", "into", "doing",
    "wenn", "jemand", "jemandem", "will", "mochte", "bitte", "kannst", "hilf", "helfen", "hilfe",
    "mich", "mein", "meine", "meinen", "einen", "eine", "einer", "dass", "oder", "aber", "auch",
    "noch", "nach", "sich", "sind", "habe", "haben", "wird", "werden", "soll", "machen", "benutz",
    "dieser", "diese", "mochten", "fur", "kann", "konnen", "etwas", "einem"
  ],

  // Skill cards used by the "pick the right skill" rounds in lesson 2.
  skillBox: [
    {
      id: "party",
      icon: "🎉",
      name: { en: "Party planner", de: "Party-Planer" },
      when: { en: "Use me when someone wants to plan a party.", de: "Benutz mich, wenn jemand eine Party planen will." }
    },
    {
      id: "thanks",
      icon: "✉️",
      name: { en: "Thank-you note helper", de: "Dankeskarten-Helfer" },
      when: { en: "Use me when someone wants to say thanks for a present.", de: "Benutz mich, wenn sich jemand für ein Geschenk bedanken will." }
    },
    {
      id: "quiz",
      icon: "❓",
      name: { en: "Quiz maker", de: "Quiz-Macher" },
      when: { en: "Use me when someone wants to practise for a test.", de: "Benutz mich, wenn jemand für einen Test üben will." }
    }
  ],
  skillBoxWrong: {
    en: "Not this one. The \"{name}\" card says: \"{when}\" That's not what this person asked for. Which line matches?",
    de: "Diese nicht. Auf der Karte „{name}“ steht: „{when}“ Darum hat die Person nicht gebeten. Welche Zeile passt?"
  },
  skillBoxRequestLabel: { en: "Someone asks:", de: "Jemand fragt:" },
  skillBoxLabel: { en: "Skill box", de: "Skill-Box" },

  teachBack: {
    intro: [
      {
        en: "You know a lot now! The best way to really understand something is to explain it.",
        de: "Du weißt jetzt richtig viel! Am besten versteht man etwas, wenn man es erklärt."
      },
      {
        en: "Write each idea in your own words. Use the sentence starters if you get stuck. Then explain it out loud to someone.",
        de: "Schreib jede Idee mit deinen eigenen Worten auf. Nimm die Satzanfänge, wenn du nicht weiterweißt. Dann erklär es jemandem laut."
      }
    ],
    modeWrite: { en: "✍️ Write", de: "✍️ Schreiben" },
    modeSpeak: { en: "🗣️ Practise out loud", de: "🗣️ Laut üben" },
    starters: { en: "Sentence starters", de: "Satzanfänge" },
    placeholder: { en: "Write it your way…", de: "Schreib es auf deine Art …" },
    check: { en: "Check my explanation", de: "Erklärung prüfen" },
    found: { en: "You mentioned:", de: "Das hast du erwähnt:" },
    maybeAdd: { en: "Maybe also mention:", de: "Vielleicht erwähnst du auch:" },
    allFound: {
      en: "Brilliant! You covered all the key ideas.",
      de: "Klasse! Du hast alle wichtigen Ideen drin."
    },
    tooShort: {
      en: "Write a bit more first. Two or three sentences is perfect.",
      de: "Schreib erst noch ein bisschen mehr. Zwei oder drei Sätze sind perfekt."
    },
    noGrade: {
      en: "This isn't a test. Your own words are what count.",
      de: "Das ist kein Test. Deine eigenen Worte zählen."
    },
    speakTips: [
      { en: "Find someone: a parent, a friend, or your brother.", de: "Such dir jemanden: Mama, Papa, eine Freundin oder deinen Bruder." },
      { en: "Use the comparison (recipe card, fridge note, power-ups, team).", de: "Benutz den Vergleich (Rezeptkarte, Kühlschrank-Zettel, Power-ups, Team)." },
      { en: "Ask them: \"Did that make sense?\"", de: "Frag sie: „War das verständlich?“" }
    ],
    yourWords: { en: "Your words:", de: "Deine Worte:" },
    nothingYet: { en: "(You haven't written this one yet.)", de: "(Das hast du noch nicht aufgeschrieben.)" },
    card: { en: "Card", de: "Karte" },
    of: { en: "of", de: "von" },
    print: { en: "🖨️ Print my answers", de: "🖨️ Antworten drucken" },
    copy: { en: "📋 Copy my answers", de: "📋 Antworten kopieren" },
    copied: { en: "Copied!", de: "Kopiert!" },
    finish: { en: "🎓 I'm done!", de: "🎓 Fertig!" },
    finishNeed: { en: "Write something on every card to finish.", de: "Schreib auf jede Karte etwas, um fertig zu werden." },
    certTitle: { en: "AI Skills Explainer", de: "KI-Skills-Erklärerin" },
    certText: {
      en: "You finished every lesson and explained it all in your own words. Now go teach someone!",
      de: "Du hast alle Lektionen geschafft und alles mit deinen eigenen Worten erklärt. Jetzt bring es jemandem bei!"
    },
    cards: [
      {
        id: "t1",
        title: { en: "AI assistants and prompts", de: "KI-Assistenten und Prompts" },
        starters: [
          { en: "An AI assistant is…", de: "Ein KI-Assistent ist …" },
          { en: "A prompt is…", de: "Ein Prompt ist …" },
          { en: "A clear prompt is better because…", de: "Ein klarer Prompt ist besser, weil …" }
        ],
        keys: [
          { label: { en: "program / helper", de: "Programm / Helfer" }, words: ["program", "programm", "computer", "helper", "helfer", "assistant", "assistent"] },
          { label: { en: "message", de: "Nachricht" }, words: ["message", "nachricht", "instruction", "anweisung", "type", "tipp", "schreib", "write"] },
          { label: { en: "clear", de: "klar" }, words: ["clear", "klar", "exact", "genau", "detail", "guess", "raten"] }
        ]
      },
      {
        id: "t2",
        title: { en: "What a skill is", de: "Was ein Skill ist" },
        starters: [
          { en: "A skill is like a ___ because…", de: "Ein Skill ist wie eine ___, weil …" },
          { en: "A skill card has…", de: "Auf einer Skill-Karte steht …" },
          { en: "The AI picks a skill when…", de: "Die KI nimmt einen Skill, wenn …" }
        ],
        keys: [
          { label: { en: "recipe card", de: "Rezeptkarte" }, words: ["recipe", "rezept", "card", "karte", "cheat", "spickzettel"] },
          { label: { en: "saved instructions", de: "gespeicherte Anleitung" }, words: ["instruction", "anleitung", "saved", "gespeichert", "steps", "schritte"] },
          { label: { en: "when it needs it", de: "wenn sie ihn braucht" }, words: ["when", "wenn", "need", "brauch", "fits", "passt"] }
        ]
      },
      {
        id: "t3",
        title: { en: "Why skills help", de: "Warum Skills helfen" },
        starters: [
          { en: "Without skills, you have to…", de: "Ohne Skills musst du …" },
          { en: "With a skill, you…", de: "Mit einem Skill …" },
          { en: "It's like a note on the fridge because…", de: "Es ist wie ein Zettel am Kühlschrank, weil …" }
        ],
        keys: [
          { label: { en: "write it once", de: "einmal aufschreiben" }, words: ["once", "einmal", "one time"] },
          { label: { en: "no repeating", de: "nicht wiederholen" }, words: ["repeat", "wiederhol", "again", "nochmal", "every time", "jedes mal", "same", "selbe", "gleiche"] },
          { label: { en: "fridge note", de: "Kühlschrank-Zettel" }, words: ["fridge", "kühlschrank", "note", "zettel", "babysitter"] }
        ]
      },
      {
        id: "t4",
        title: { en: "Superpowers", de: "Superpowers" },
        starters: [
          { en: "Superpowers was made by…", de: "Superpowers wurde gemacht von …" },
          { en: "Its skills teach the AI habits like…", de: "Seine Skills bringen der KI Gewohnheiten bei, zum Beispiel …" },
          { en: "The skills switch on…", de: "Die Skills schalten sich …" }
        ],
        keys: [
          { label: { en: "Jesse Vincent", de: "Jesse Vincent" }, words: ["jesse", "vincent"] },
          { label: { en: "good habits", de: "gute Gewohnheiten" }, words: ["habit", "gewohnheit"] },
          { label: { en: "plan / test / debug", de: "planen / testen / debuggen" }, words: ["plan", "test", "debug", "bug", "question", "frag", "review", "detective", "detektiv"] },
          { label: { en: "automatic", de: "automatisch" }, words: ["automatic", "automatisch", "by themselves", "by itself", "von selbst", "selbst ein", "power-up", "powerup"] }
        ]
      },
      {
        id: "t5",
        title: { en: "gstack", de: "gstack" },
        starters: [
          { en: "gstack was made by…", de: "gstack wurde gemacht von …" },
          { en: "Its skills make the AI act like…", de: "Mit seinen Skills verhält sich die KI wie …" },
          { en: "To call a team member, you…", de: "Um ein Teammitglied zu rufen, …" }
        ],
        keys: [
          { label: { en: "Garry Tan", de: "Garry Tan" }, words: ["garry", "gary"] },
          { label: { en: "team members", de: "Teammitglieder" }, words: ["team", "role", "rolle", "player", "spieler", "member", "mitglied"] },
          { label: { en: "a role (tester, reviewer…)", de: "eine Rolle (Tester, Prüfer …)" }, words: ["tester", "review", "prüf", "mentor", "guard", "wache", "boss", "chef", "ceo", "engineer", "ingenieur", "/qa"] },
          { label: { en: "slash command", de: "Slash-Befehl" }, words: ["/", "slash", "schrägstrich", "command", "befehl", "type", "tipp"] }
        ]
      },
      {
        id: "t6",
        title: { en: "Comparing them", de: "Der Vergleich" },
        starters: [
          { en: "They're alike because both…", de: "Sie sind gleich, weil beide …" },
          { en: "Superpowers is more about…, but gstack is more about…", de: "Bei Superpowers geht es mehr um …, bei gstack mehr um …" },
          { en: "I would pick ___ because…", de: "Ich würde ___ nehmen, weil …" }
        ],
        keys: [
          { label: { en: "both use skills", de: "beide nutzen Skills" }, words: ["both", "beide", "skill"] },
          { label: { en: "habits vs team", de: "Gewohnheiten vs. Team" }, words: ["habit", "gewohnheit", "team", "role", "rolle"] },
          { label: { en: "automatic vs you call it", de: "automatisch vs. selbst aufrufen" }, words: ["automatic", "automatisch", "by themselves", "von selbst", "call", "ruf", "type", "tipp", "/"] }
        ]
      }
    ]
  }
};
