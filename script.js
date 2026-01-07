<script>
  // ===== Pick UR Luck (Dealer runs the cup) =====
 <script>
  // ===== Pick UR Luck (Dealer controls the cup) =====
let roundActive = false;

function lockPlayerControls(lock) {
  document.querySelectorAll(".number-btn").forEach(btn => {
    btn.disabled = lock;
  });
}if (roundActive) return;
roundActive = true;

lockPlayerControls(true);
dealerMessage.textContent = "Dealer says: No more bets.";
if (roundActive) return;
roundActive = true;

lockPlayerControls(true);
dealerMessage.textContent = "Dealer says: No more bets.";

if (!roundActive) return;

dealerMessage.textContent = "Dealer says: Let’s see the dice.";
roundActive = false;
lockPlayerControls(false);
dealerMessage.textContent = "Dealer says: Place your bets.";

const dealerMessage = document.getElementById("dealerMessage");

  const statusEl = document.getElementById("status");
  const selectedList = document.getElementById("selectedList");
  const betEl = document.getElementById("bet");
  const creditsEl = document.getElementById("credits");

  const die1El = document.getElementById("die1");
  const die2El = document.getElementById("die2");
  const die3El = document.getElementById("die3");

  const shakeBtn = document.getElementById("shakeBtn");
  const liftBtn  = document.getElementById("liftBtn");
  const clearBtn = document.getElementById("clearBtn");
  function renderSelected() {
    selectedList.textContent = selected.size ? [...selected].sort((a,b)=>a-b).join(", ") : "None";
  }

  function resetDice() {
  // Optional buttons if you added them in HTML
  const dealerToggleBtn = document.getElementById("dealerToggleBtn");
  const dealRoundBtn = document.getElementById("dealRoundBtn");
  const infiniteCreditsBtn = document.getElementById("infiniteCreditsBtn");

  // ===== State =====
  const selected = new Set();
  let credits = 300;
  let bet = 0;

  let roundActive = false;
  let rolled = false;

  // Admin / Dealer identity
  let infiniteCredits = false;
  let dealerIsMan = true;

  // ===== Helpers =====
  function updateHUD() {
    creditsEl.textContent = credits;
    betEl.textContent = bet;
  }


    die1El.textContent = "?";
    die2El.textContent = "?";
    die3El.textContent = "?";
  }

  function setIdle() {
    shakeBtn.disabled = false;
    liftBtn.disabled = true;
  }

  function setShaken() {
    shakeBtn.disabled = true;
    liftBtn.disabled = false;
  }

  function randDie() {
    return Math.floor(Math.random() * 6) + 1;
  }

  function countMatches(rolls, picksSet) {
    let m = 0;
    for (const r of rolls) if (picksSet.has(r)) m++;
    return m;
  }

  function revealAndPayout() {
    const rolls = [randDie(), randDie(), randDie()];
    die1El.textContent = rolls[0];
    die2El.textContent = rolls[1];
    die3El.textContent = rolls[2];

    const matches = countMatches(rolls, selected);

    let payout = 0;
    if (matches === 1) payout = bet * 1;
    if (matches === 2) payout = bet * 2;
    if (matches === 3) payout = bet * 3;

    credits += payout;

    rolled = true;
    setIdle();

    // Dealer polish message (ONE line only)
    statusEl.textContent =
      matches === 0
        ? `Status: Dealer lifted the cup. No matches. You lost ${bet} credits.`
        : `Status: Dealer lifted the cup. ${matches} match(es)! Payout: ${payout} credits.`;

    bet = 0;
    updateHUD();
  }

  // ===== Player number picking =====
  document.querySelectorAll(".numCard").forEach(btn => {
    btn.addEventListener("click", () => {
      const n = Number(btn.dataset.n);

      if (selected.has(n)) {
        selected.delete(n);
        btn.classList.remove("active");
      } else {
        selected.add(n);
        btn.classList.add("active");
      }
      renderSelected();
    });
  });

  // ===== Betting chips =====
  document.querySelectorAll(".chip[data-chip]").forEach(btn => {
    btn.addEventListener("click", () => {
      const add = Number(btn.dataset.chip);

      if (roundActive) return alert("Finish this round first (dealer lift), then bet again.");
      if (!infiniteCredits && credits - add < 0) return alert("Not enough credits for that bet.");

      bet += add;
      updateHUD();
    });
  });

  // ===== Clear =====
  clearBtn.addEventListener("click", () => {
    if (roundActive && !rolled) return alert("Round started. Dealer must lift cup first, then Clear.");

    selected.clear();
    document.querySelectorAll(".numCard").forEach(b => b.classList.remove("active"));

    bet = 0;
    roundActive = false;
    rolled = false;

    resetDice();
    setIdle();
    renderSelected();
    updateHUD();

    statusEl.textContent = "Status: Cleared. Waiting…";
  });
dealerMessage.textContent = "Dealer says: No more bets.";


  // ===== Dealer: Shake =====
  shakeBtn.addEventListener("click", () => {
    if (selected.size === 0) return alert("Pick at least ONE number (1–6) first.");
    if (bet <= 0) return alert("Place a bet first (+5 / +10 / +25).");
    if (!infiniteCredits && credits < bet) return alert("Not enough credits to cover your bet.");

    if (!infiniteCredits) credits -= bet;
    updateHUD();

    roundActive = true;
    rolled = false;

    resetDice();
    setShaken();

    // Dealer polish message (ONE line only)
    statusEl.textContent = dealerIsMan
      ? "Status: Dealer (Man) is shaking the cup…"
      : "Status: Dealer (Lady) is shaking the cup…";
  });
dealerMessage.textContent = "Dealer says: Let’s see the dice.";


  // ===== Dealer: Lift =====
  liftBtn.addEventListener("click", () => {
    if (!roundActive) return alert("Dealer must press Shake Cup first.");
    if (rolled) return alert("Round already revealed. Press Clear or place a new bet.");

    revealAndPayout();
  });
dealerMessage.textContent = "Dealer says: Place your bets.";


  // ===== Optional: Dealer identity toggle =====
  if (dealerToggleBtn) {
    dealerToggleBtn.addEventListener("click", () => {
      dealerIsMan = !dealerIsMan;
      dealerToggleBtn.textContent = dealerIsMan ? "Dealer: Man 🎩" : "Dealer: Lady 💄";
      statusEl.textContent = dealerIsMan ? "Status: Dealer set to Man 🎩" : "Status: Dealer set to Lady 💄";
    });
  }

  // ===== Optional: Dealer one-button round =====
  if (dealRoundBtn) {
    dealRoundBtn.addEventListener("click", () => {
      if (selected.size === 0) return alert("Pick at least ONE number (1–6) first.");
      if (bet <= 0) return alert("Place a bet first (+5 / +10 / +25).");
      if (!infiniteCredits && credits < bet) return alert("Not enough credits to cover your bet.");

      // Shake
      if (!infiniteCredits) credits -= bet;
      updateHUD();
      roundActive = true;
      rolled = false;
      resetDice();
      setShaken();

      statusEl.textContent = "Status: Dealer is dealing… shaking…";

      // Auto lift
      setTimeout(() => {
        if (!rolled) revealAndPayout();
      }, 700);
    });
  }

  // ===== Optional: Admin infinite credits toggle =====
  if (infiniteCreditsBtn) {
    infiniteCreditsBtn.addEventListener("click", () => {
      infiniteCredits = !infiniteCredits;

      if (infiniteCredits) {
        credits = 999999;
        infiniteCreditsBtn.textContent = "ADMIN: Infinite Credits (ON)";
        statusEl.textContent = "Status: ADMIN Infinite Credits ENABLED ♾️";
      } else {
        credits = 300;
        infiniteCreditsBtn.textContent = "ADMIN: Infinite Credits (OFF)";
        statusEl.textContent = "Status: ADMIN Infinite Credits DISABLED";
      }

      updateHUD();
    });
  }

  // ===== Start-up =====
  renderSelected();
  updateHUD();
  resetDice();
  setIdle();
</script>

 

  function renderSelected() {
    selectedList.textContent = selected.size ? [...selected].sort((a,b)=>a-b).join(", ") : "None";
  }

  function resetDice() {
    die1El.textContent = "?";
    die2El.textContent = "?";
    die3El.textContent = "?";
  }

  function setIdle() {
    shakeBtn.disabled = false;
    liftBtn.disabled = true;
  }

  function setShaken() {
    shakeBtn.disabled = true;
    liftBtn.disabled = false;
  }

  function randDie() {
    return Math.floor(Math.random() * 6) + 1; // 1–6
  }

  function countMatches(rolls, picksSet) {
    let m = 0;
    for (const r of rolls) if (picksSet.has(r)) m++;
    return m;
  }

  function runLiftRevealAndPayout() {
    const rolls = [randDie(), randDie(), randDie()];
    die1El.textContent = rolls[0];
    die2El.textContent = rolls[1];
    die3El.textContent = rolls[2];

    const matches = countMatches(rolls, selected);

    let payout = 0;
    if (matches === 1) payout = bet * 1;
    if (matches === 2) payout = bet * 2;
    if (matches === 3) payout = bet * 3;

    credits += payout;

    rolled = true;
    setIdle();

    statusEl.textContent =
      matches === 0
        ? `Status: Dealer lifted cup. No matches. You lost ${bet} credits.`
        : `Status: Dealer lifted cup. ${matches} match(es)! Payout: ${payout} credits.`;

    bet = 0;
    updateHUD();
  }

  // ===== Player picks numbers (players do NOT control cup) =====
  document.querySelectorAll(".numCard").forEach(btn => {
    btn.addEventListener("click", () => {
      const n = Number(btn.dataset.n);
      if (selected.has(n)) {
        selected.delete(n);
        btn.classList.remove("active");
      } else {
        selected.add(n);
        btn.classList.add("active");
      }
      renderSelected();
    });
  });
<section class="howToPlay">
  <div class="howTitle">How to Play</div>
  <ul class="howList">
    <li>Players pick one or more numbers (1–6).</li>
    <li>Players place a bet using the chip buttons.</li>
    <li><strong>Dealer controls the cup.</strong></li>
    <li>Dealer shakes the cup and lifts to reveal 3 dice.</li>
    <li>Matches pay out:
      <ul>
        <li>1 match = 1× bet</li>
        <li>2 matches = 2× bet</li>
        <li>3 matches = 3× bet</li>
      </ul>
    </li>
  </ul>
</section>



  // ===== Betting chips =====
  document.querySelectorAll(".chip[data-chip]").forEach(btn => {
    btn.addEventListener("click", () => {
      const add = Number(btn.dataset.chip);
<div class="bettingRow">

      if (roundActive) return alert("Finish this round first (lift cup), then bet again.");
      if (!infiniteCredits && credits - add < 0) return alert("Not enough credits for that bet.");

      bet += add;
      updateHUD();
    });
  });

  // ===== Clear =====
  clearBtn.addEventListener("click", () => {
    if (roundActive && !rolled) return alert("Round started. Dealer must lift cup first, then Clear.");

    selected.clear();
    document.querySelectorAll(".numCard").forEach(b => b.classList.remove("active"));

    bet = 0;
    roundActive = false;
    rolled = false;

    resetDice();
    setIdle();
    renderSelected();
    updateHUD();

    statusEl.textContent = "Status: Cleared. Waiting…";
  });

  // ===== Dealer: Shake =====
  shakeBtn.addEventListener("click", () => {
    if (selected.size === 0) return alert("Pick at least ONE number (1–6) first.");
    if (bet <= 0) return alert("Place a bet first (+5 / +10 / +25).");
    if (!infiniteCredits && credits < bet) return alert("Not enough credits to cover your bet.");

    if (!infiniteCredits) credits -= bet;
    updateHUD();

    roundActive = true;
    rolled = false;

    resetDice();
    setShaken();

    statusEl.textContent = "Status: Dealer is shaking the cup…";
  });

  // ===== Dealer: Lift =====
  liftBtn.addEventListener("click", () => {
    if (!roundActive) return alert("Dealer must press Shake Cup first.");
    if (rolled) return alert("Round already revealed. Press Clear or place a new bet.");

    runLiftRevealAndPayout();
  });

  // ===== Dealer Identity Toggle (optional) =====
  if (dealerToggleBtn) {
    dealerToggleBtn.addEventListener("click", () => {
      dealerIsMan = !dealerIsMan;
      dealerToggleBtn.textContent = dealerIsMan ? "Dealer: Man 🎩" : "Dealer: Lady 💄";
      statusEl.textContent = dealerIsMan ? "Status: Dealer set to Man 🎩" : "Status: Dealer set to Lady 💄";
    });
  }

  // ===== Dealer One-Button Round (optional) =====
  if (dealRoundBtn) {
    dealRoundBtn.addEventListener("click", () => {
      if (selected.size === 0) return alert("Pick at least ONE number (1–6) first.");
      if (bet <= 0) return alert("Place a bet first (+5 / +10 / +25).");
      if (!infiniteCredits && credits < bet) return alert("Not enough credits to cover your bet.");

      // Shake
      if (!infiniteCredits) credits -= bet;
      updateHUD();
      roundActive = true;
      rolled = false;
      resetDice();
      setShaken();
      statusEl.textContent = "Status: Dealer is dealing… shaking…";
statusEl.textContent = "Status: Dealer is shaking the cup…";
statusEl.textContent = dealerIsMan
  ? "Status: Dealer (Man) is shaking the cup…"
  : "Status: Dealer (Lady) is shaking the cup…";

      // Auto lift
      setTimeout(() => {
        if (!rolled) runLiftRevealAndPayout();
      }, 700);
    });
  }statusEl.textContent =
  matches === 0
    ? `Status: Dealer lifted the cup. No matches. You lost ${bet} credits.`
    : `Status: Dealer lifted the cup. ${matches} match(es)! Payout: ${payout} credits.`;

  // ===== Admin Infinite Credits Toggle (optional) =====
  if (infiniteCreditsBtn) {
    infiniteCreditsBtn.addEventListener("click", () => {
      infiniteCredits = !infiniteCredits;
      if (infiniteCredits) {
        credits = 999999;
        infiniteCreditsBtn.textContent = "ADMIN: Infinite Credits (ON)";
        statusEl.textContent = "Status: ADMIN Infinite Credits ENABLED ♾️";
      } else {
        credits = 300;
        infiniteCreditsBtn.textContent = "ADMIN: Infinite Credits (OFF)";
        statusEl.textContent = "Status: ADMIN Infinite Credits DISABLED";
      }
      updateHUD();
    });
  }

  // ===== Start-up =====
  renderSelected();
  updateHUD();
  resetDice();
  setIdle();
</script>

.howToPlay{
  margin-bottom:16px;
  padding:16px;
  border-radius:18px;
  background: rgba(0,0,0,.18);
  border:1px solid var(--line);
}

.howTitle{
  font-weight:900;
  margin-bottom:8px;
}

.howList{
  font-size:14px;
  line-height:1.6;
  padding-left:18px;
}

.howList ul{
  margin-top:6px;
  padding-left:18px;
}

const dealerMessage = document.getElementById("dealerMessage");


dealerMessage.textContent = "Dealer says: No more bets.";


dealerMessage.textContent = "Dealer says: Let’s see the dice.";


dealerMessage.textContent = "Dealer says: Place your bets.";


document.getElementById("restartBtn").addEventListener("click", () => {
  credits = 300;
  updateCredits(); // use your existing function
  roundActive = false;
  lockPlayerControls(false);
  dealerMessage.textContent = "Dealer says: Place your bets.";
});

dealerMessage.textContent = "Dealer says: Rolling...";
document.body.classList.add("rolling");

function setDiceGlow(isWin) {
  const diceEl = document.getElementById("diceResult");
  if (!diceEl) return;

  diceEl.classList.remove("win", "lose");
  diceEl.classList.add(isWin ? "win" : "lose");
}
setDiceGlow(true);

setDiceGlow(true);

setDiceGlow(false);

const roundSummary = document.getElementById("roundSummary");

if (roundSummary) {
  roundSummary.textContent = `Matches: ${matches} | Payout: x${matches} | Credits: ${credits}`;
}
setDiceGlow(matches > 0);

selectedNumbers = [];
updateSelectedNumbersDisplay(); // whatever your function is called










