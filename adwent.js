const grid = document.querySelector("#adventGrid");
const giftTitle = document.querySelector("#giftTitle");

// Tutaj dodajesz swoje prezenty
const gifts = {
  1: {
    name: "Reindeer Antlers to Kick Off Christmas!",
    file: "adwent/rogi-renifera.png"
  },

  2: {
    name: "Nazwa drugiego prezentu",
    file: "adwent/2.png"
  },

  3: {
    name: "Nazwa trzeciego prezentu",
    file: "adwent/3.png"
  },

  4: {
    name: "Nazwa trzeciego prezentu",
    file: "adwent/4.png"
  },

  5: {
    name: "Nazwa trzeciego prezentu",
    file: "adwent/5.png"
  },

  6: {
    name: "Nazwa trzeciego prezentu",
    file: "adwent/6.png"
  }

};

// Dzisiejsza data
const today = new Date();

// Tworzymy 24 okienka
for (let day = 1; day <= 24; day++) {

  const button = document.createElement("button");

  button.type = "button";
  button.className = "advent-day";
  button.textContent = day;

  button.addEventListener("click", () => {

    // Data odblokowania okienka
    const unlockDate = new Date(2026, 11, day);

    // Próba otworzenia za wcześnie
    if (today < unlockDate) {

      alert(
        "HO HO HOLD ON! 🎅\n\n" +
        "Nice try, you sneaky little elf\n" +
        "Santa hasn't unlocked this present yet.\n\n" +
        "Come back on December " + day 
      );

      return;
    }

    const gift = gifts[day];

    // Prezent jeszcze nie został dodany
    if (!gift) {
      giftTitle.textContent =
        "DAY " + day + " Your surprise is being prepared 🎁";
      return;
    }

    // Pokazujemy nazwę prezentu
    giftTitle.textContent =
      "DAY " + day + gift.name;

    // Pobieramy produkt
    const link = document.createElement("a");

    link.href = gift.file;
    link.download = "";

    document.body.appendChild(link);
    link.click();
    link.remove();

  });

  grid.appendChild(button);
}