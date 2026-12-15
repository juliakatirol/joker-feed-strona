const grid = document.querySelector("#adventGrid");
const giftTitle = document.querySelector("#giftTitle");

// Tutaj dodajesz swoje prezenty
const gifts = {
  1: {
    name: "Reindeer Antlers to START Christmas",
    file: "adwent/1.png"
  },

  2: {
    name: "NAKLEJKA LOGA SKLEPU",
    file: "adwent/2.png"
  },

  3: {
    name: "MGIEŁKA ROZMIARU AMPUŁKI O ZAPACHU PIERNIKA",
    file: "adwent/3.png"
  },

  4: {
    name: "MGIEŁKA ROZMIARU AMPUŁKI O ZAPACHU CZEKOLADY",
    file: "adwent/4.png"
  },

  5: {
    name: "SMACZEK PIERNIK",
    file: "adwent/5.png"
  },

  6: {
    name: "BROKAT NA CAŁE CIAŁO, GRZYWĘ I OGONA DLA KONIA",
    file: "adwent/6.zip"
  },

  7: {
    name: "SMACZEK ZIOŁOWY ROZGWIAZDA",
    file: "adwent/7.png"
  },

  8: {
    name: "OLEJ NA KOPYTA",
    file: "adwent/9.png"
  },

  9: {
    name: "MASEŁKO DLA KONIA",
    file: "adwent/9.png"
  },

  10: {
    name: "SZAMPON O ZAPACHU MANDARYNEK",
    file: "adwent/10.png"
  },

  11: {
    name: "ODŻYWKA O ZAPACHU MANDARYNEK",
    file: "adwent/11.png"
  },

  12: {
    name: "PĄCZEK SMACZEK O SMAKU MARCHEWKI",
    file: "adwent/12.png"
  },

  13: {
    name: "KUBEK DLA JEŹDŹCA",
    file: "adwent/13.zip"
  },

  14: {
    name: "PĄCZEK SMACZEK O SMAKU BURAKA",
    file: "adwent/14.png"
  },

   15: {
    name: "BON ZAKUPOWY 50 JS",
    file: "adwent/15.png"
  },

   16: {
    name: "PREPARAT DO PRANIA WEŁNY OWCZEJ",
    file: "adwent/16.png"
  },

   17: {
    name: "MGIEŁKA ZAPACHOWA LUKRECJA",
    file: "adwent/17.png"
  },

   18: {
    name: "SMACZEK SANRIO",
    file: "adwent/18.png"
  },

   19: {
    name: "SMACZEK SERCE",
    file: "adwent/19.png"
  },

   20: {
    name: "ŁYŻKA DO PASZ ITP.",
    file: "adwent/20.png"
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
        "HO HO HOLD ON 🎅\n\n" +
        "Nice try, you sneaky little elf\n" +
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