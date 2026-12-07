// Pop-up reindeer that share facts about the current mission.
// The page is picked from the file name (how-ai-works/04-neurons.html -> 4); anything else uses the HQ facts.
(() => {
  const FACTS = {
    0: [
      ["Blitzen", "Reindeer eyes change color with the seasons: golden in summer, deep blue in the dark Arctic winter. Blue eyes scatter more light, which helps them see in the gloom."],
      ["Vixen", "Both male and female reindeer grow antlers. Females keep theirs through winter, so a reindeer with antlers at Christmas is probably a girl."],
      ["Donner", "A 2012 study in the BMJ found that reindeer noses are packed with tiny blood vessels. Scientists joked it explains why Rudolph's nose glows red."],
      ["Comet", "Every mission here is a real piece of how chatbots like ChatGPT and Claude work. Nothing is made up. It's just simplified."],
    ],
    1: [
      ["Dasher", "GPT-2's tokenizer has 50,257 tokens in its vocabulary. Newer models use even bigger vocabularies."],
      ["Vixen", "Rule of thumb from OpenAI: in English, 1 token is about 4 characters, or about three quarters of a word."],
      ["Comet", "Byte Pair Encoding was invented in 1994 by Philip Gage as a way to compress files. AI researchers borrowed it for language models years later."],
      ["Cupid", "In 2023, people found \"glitch tokens\" like \" SolidGoldMagikarp\" in GPT-3's vocabulary. The model had barely seen them in training, so asking about them made it act very strangely."],
      ["Donner", "Tokenizers are trained mostly on English, so the same sentence in many other languages takes more tokens. That makes it slower and more expensive to process."],
    ],
    2: [
      ["Prancer", "In 1913, mathematician Andrey Markov counted vowel and consonant pairs in Pushkin's poem Eugene Onegin by hand. That's the ancestor of the bigram model you just built."],
      ["Blitzen", "Claude Shannon generated fake English with letter and word n-gram models in his famous 1948 paper, A Mathematical Theory of Communication."],
      ["Dancer", "Our grid has 27 x 27 = 729 cells. A bigram table for a 50,000-token vocabulary would need 2.5 billion cells, and most would be zero."],
      ["Vixen", "In 2006, Google released n-gram counts from about one trillion words of web text. Counting was the state of the art for a long time."],
    ],
    3: [
      ["Cupid", "GPT stands for Generative Pre-trained Transformer. \"Generative\" is the predict-append-repeat loop from this mission."],
      ["Comet", "GPT-2 (2019) learned from about 40 GB of text from web pages that had been linked on Reddit."],
      ["Dasher", "Your phone keyboard's next-word suggestions come from a small language model playing the same game."],
      ["Donner", "A model writes one token per step, and every step runs the whole network again. That's why long answers take longer."],
    ],
    4: [
      ["Blitzen", "In 1943, Warren McCulloch and Walter Pitts described the first mathematical model of a neuron."],
      ["Prancer", "Frank Rosenblatt introduced the perceptron, a learning artificial neuron, in 1958. The newspapers got very excited."],
      ["Vixen", "GPT-3 has 175 billion parameters: weights and biases, just like the sliders on this page."],
      ["Dancer", "Real brain neurons are much more complicated than artificial ones. The human brain has roughly 86 billion of them. Artificial neurons are only loosely inspired by them."],
    ],
    5: [
      ["Comet", "Gradient descent is old: the mathematician Augustin-Louis Cauchy described it in 1847."],
      ["Dasher", "Rumelhart, Hinton and Williams made backpropagation famous in a 1986 paper. It's still how nearly every neural network learns today."],
      ["Cupid", "GPT-3 was trained on about 300 billion tokens. Meta's Llama 3 (2024) was trained on over 15 trillion."],
      ["Donner", "Big models train on thousands of GPUs at once, running the same nudge-the-weights loop for weeks or months."],
    ],
    6: [
      ["Vixen", "word2vec (Google, 2013) made the \"king - man + woman = queen\" example famous."],
      ["Blitzen", "Each token in GPT-3's largest model becomes a list of 12,288 numbers. We show 2 so it fits on screen."],
      ["Prancer", "Linguist J. R. Firth wrote in 1957: \"You shall know a word by the company it keeps.\" That's the idea behind embeddings."],
      ["Comet", "The famous analogy demos cheat a little: they exclude the input words from the answer. Without that rule, king - man + woman often lands closest to... king."],
      ["Dancer", "Embeddings aren't only for chatbots. Search engines and \"you might also like\" recommendations use them too."],
    ],
    7: [
      ["Dasher", "The Transformer came from the 2017 paper \"Attention Is All You Need\", written by eight researchers at Google."],
      ["Cupid", "Attention for neural networks was introduced in 2014 by Bahdanau, Cho and Bengio for translating between languages."],
      ["Donner", "GPT-3's largest model has 96 layers, and each layer has 96 attention heads."],
      ["Blitzen", "Attention compares each token with all the tokens before it, so the work grows with the square of the length. Double the text and the attention work goes up about 4 times."],
    ],
    8: [
      ["Vixen", "\"Temperature\" really is borrowed from physics. Softmax with temperature has the same formula as the Boltzmann distribution, which describes particles at a given temperature."],
      ["Prancer", "Top-p (nucleus) sampling comes from a 2019 paper called \"The Curious Case of Neural Text Degeneration\"."],
      ["Comet", "Even at temperature 0, answers can differ slightly between runs. Tiny rounding differences on GPUs can flip a near-tie between two tokens."],
      ["Dancer", "Ask a chatbot the same question twice and get different answers? That's sampling, not the model changing its mind."],
    ],
    9: [
      ["Rudolph", "ChatGPT launched on November 30, 2022. Analysts estimated it reached 100 million users in about two months."],
      ["Blitzen", "In OpenAI's InstructGPT paper (2022), people preferred answers from a 1.3 billion parameter model trained with human feedback over the 175 billion parameter GPT-3."],
      ["Cupid", "RLHF stands for Reinforcement Learning from Human Feedback. People rank answers, and the model is trained toward the ones people prefer."],
      ["Donner", "A model only knows what was in its training data, up to its training cutoff. Tools like web search let it look up newer things."],
    ],
  };

  const m = location.pathname.match(/\/how-ai-works\/(\d\d)-[^/]*\.html$/);
  // this page's topic facts plus general reindeer trivia, shown in random order.
  // Track 2/3 pages set window.REINDEER_FACTS = [["Name", "fact"], ...] in their own script.
  const topic = () => window.REINDEER_FACTS || (m ? FACTS[Number(m[1])] : []) || [];
  const facts = [];
  const fill = () => { if (!facts.length) facts.push(...topic(), ...FACTS[0].slice(0, 3), ...(window.EGG_WHISPERS || [])); }; // whispers: js/eggs.js

  let hidden = false;
  try { hidden = sessionStorage.getItem("rr-shoo") === "1"; } catch {}
  let last = -1;

  const box = document.createElement("aside");
  box.className = "reindeer-pop";
  // no aria-live: a new fact pops up every 30 s, and screen readers would announce each one
  box.setAttribute("aria-label", "Reindeer fun fact");
  box.innerHTML = `<div class="deer" aria-hidden="true">🦌</div>
    <div class="bubble"><b class="who"></b><p class="fact"></p>
    <button class="more">Another fact!</button><button class="shoo">Shoo 🦌</button></div>`;
  const tab = document.createElement("button");
  tab.className = "reindeer-tab";
  tab.textContent = "🦌 Fun fact?";

  function show() {
    fill();
    let i;
    do i = Math.floor(Math.random() * facts.length); while (i === last && facts.length > 1);
    last = i;
    const [who, fact] = facts[i];
    box.querySelector(".who").textContent = `${who} says:`;
    box.querySelector(".fact").textContent = fact;
    box.classList.add("in");
    tab.hidden = true;
  }
  function hide() {
    box.classList.remove("in");
    tab.hidden = false;
  }
  box.querySelector(".more").onclick = show;
  box.querySelector(".shoo").onclick = () => {
    hidden = true;
    try { sessionStorage.setItem("rr-shoo", "1"); } catch {}
    hide();
  };
  tab.onclick = () => { hidden = false; try { sessionStorage.removeItem("rr-shoo"); } catch {} show(); };

  document.body.append(box, tab);
  tab.hidden = !hidden;
  if (!hidden) setTimeout(show, 6000);
  // pop back up with a new fact now and then, unless shooed
  setInterval(() => { if (!hidden) box.classList.contains("in") ? hide() : show(); }, 30000);
})();
