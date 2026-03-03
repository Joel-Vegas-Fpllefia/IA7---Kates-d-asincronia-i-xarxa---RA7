import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

import Pokemon from "./components/pokemon";

function App() {
  const [visibility_poke, SetVisibility] = useState(false);
  const [seconsAct1, SetSecons1] = useState(0);
  const [seconsAct2, SetSecons2] = useState(0);
  const [seconsAct3, SetSecons3] = useState(0);
  // Actividad 2.1
  const [list_poke, SetListPoke] = useState([]);
  // Funcion para act 1
  function callback_hell() {
    let pokemon_list = [];
    const start = Date.now();
    SetVisibility(true);
    fetch("https://pokeapi.co/api/v2/pokemon/1")
      .then((r) => r.json())
      .then((p1) => {
        pokemon_list.push(p1);
        console.log("1: ", p1.name);
        fetch("https://pokeapi.co/api/v2/pokemon/2")
          .then((r) => r.json())
          .then((p2) => {
            pokemon_list.push(p2);
            console.log("2: ", p2.name);
            fetch("https://pokeapi.co/api/v2/pokemon/3")
              .then((r) => r.json())
              .then((p3) => {
                pokemon_list.push(p3);
                console.log("3: ", p3.name);
                fetch("https://pokeapi.co/api/v2/pokemon/4")
                  .then((r) => r.json())
                  .then((p4) => {
                    pokemon_list.push(p4);
                    console.log("4: ", p4.name);
                    fetch("https://pokeapi.co/api/v2/pokemon/5")
                      .then((r) => r.json())
                      .then((p5) => {
                        pokemon_list.push(p5);
                        console.log("5: ", p5.name);
                        fetch("https://pokeapi.co/api/v2/pokemon/6")
                          .then((r) => r.json())
                          .then((p6) => {
                            pokemon_list.push(p6);
                            console.log("6: ", p6.name);
                            fetch("https://pokeapi.co/api/v2/pokemon/7")
                              .then((r) => r.json())
                              .then((p7) => {
                                pokemon_list.push(p7);
                                console.log("7: ", p7.name);
                                fetch("https://pokeapi.co/api/v2/pokemon/8")
                                  .then((r) => r.json())
                                  .then((p8) => {
                                    pokemon_list.push(p8);
                                    console.log("8: ", p8.name);
                                    fetch("https://pokeapi.co/api/v2/pokemon/9")
                                      .then((r) => r.json())
                                      .then((p9) => {
                                        pokemon_list.push(p9);
                                        console.log("9: ", p9.name);
                                        fetch(
                                          "https://pokeapi.co/api/v2/pokemon/10",
                                        )
                                          .then((r) => r.json())
                                          .then((p10) => {
                                            pokemon_list.push(p10);
                                            console.log("10: ", p10.name);
                                            fetch(
                                              "https://pokeapi.co/api/v2/pokemon/11",
                                            )
                                              .then((r) => r.json())
                                              .then((p11) => {
                                                pokemon_list.push(p11);
                                                console.log("11: ", p11.name);
                                                fetch(
                                                  "https://pokeapi.co/api/v2/pokemon/12",
                                                )
                                                  .then((r) => r.json())
                                                  .then((p12) => {
                                                    pokemon_list.push(p12);
                                                    console.log(
                                                      "12: ",
                                                      p12.name,
                                                    );
                                                    SetListPoke(pokemon_list);
                                                    SetSecons1(
                                                      (Date.now() - start) /
                                                        1000,
                                                    );
                                                  });
                                              });
                                          });
                                      });
                                  });
                              });
                          });
                      });
                  });
              });
          });
      });
  }
  useEffect(callback_hell, []);

  async function activity2() {
    SetSecons2(0);
    const start = Date.now();
    let pokemon = [];
    try {
      const p1 = await fetch("https://pokeapi.co/api/v2/pokemon/1").then((r) =>
        r.json(),
      );
      pokemon.push(p1);
      const p2 = await fetch("https://pokeapi.co/api/v2/pokemon/2").then((r) =>
        r.json(),
      );
      pokemon.push(p2);
      const p3 = await fetch("https://pokeapi.co/api/v2/pokemon/3").then((r) =>
        r.json(),
      );
      pokemon.push(p3);
      const p4 = await fetch("https://pokeapi.co/api/v2/pokemon/4").then((r) =>
        r.json(),
      );
      pokemon.push(p4);
      const p5 = await fetch("https://pokeapi.co/api/v2/pokemon/5").then((r) =>
        r.json(),
      );
      pokemon.push(p5);
      const p6 = await fetch("https://pokeapi.co/api/v2/pokemon/6").then((r) =>
        r.json(),
      );
      pokemon.push(p6);
      const p7 = await fetch("https://pokeapi.co/api/v2/pokemon/7").then((r) =>
        r.json(),
      );
      pokemon.push(p7);
      const p8 = await fetch("https://pokeapi.co/api/v2/pokemon/8").then((r) =>
        r.json(),
      );
      pokemon.push(p8);
      const p9 = await fetch("https://pokeapi.co/api/v2/pokemon/9").then((r) =>
        r.json(),
      );
      pokemon.push(p9);
      const p10 = await fetch("https://pokeapi.co/api/v2/pokemon/10").then(
        (r) => r.json(),
      );
      pokemon.push(p10);

      const p11 = await fetch("https://pokeapi.co/api/v2/pokemon/11").then(
        (r) => r.json(),
      );
      pokemon.push(p11);

      pokemon.push(
        await fetch("https://pokeapi.co/api/v2/pokemon/12").then((r) =>
          r.json(),
        ),
      );
    } finally {
      SetListPoke(pokemon);
      SetSecons2((Date.now() - start) / 1000);
    }
  }

  async function activity3() {
    const start = Date.now();
    const promises = [];
    try {
      for (let i = 1; i <= 12; i++) {
        promises.push(
          fetch(`https://pokeapi.co/api/v2/pokemon/${i}`).then((r) => r.json()),
        );
      }

      const pokemons = await Promise.all(promises);
      SetListPoke(pokemons);
    } finally {
      SetSecons3((Date.now() - start) / 1000);
    }
  }
  return (
    <>
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 px-4">
        <button
          onClick={callback_hell}
          className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-blue-500/50 border-4 border-blue-900 min-w-[200px]"
        >
          <p className="text-lg">Exercici 2.1</p>
          <p className="text-sm opacity-90">Tiempo: {seconsAct1}s</p>
        </button>

        <button
          onClick={activity2}
          className="bg-gradient-to-r from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white font-bold py-4 px-6 rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-green-500/50 border-4 border-green-900 min-w-[200px]"
        >
          <p className="text-lg">Exercici 2.2</p>
          <p className="text-sm opacity-90">Tiempo: {seconsAct2}s</p>
        </button>

        <button
          onClick={activity3}
          className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-yellow-500/50 border-4 border-yellow-700 min-w-[200px]"
        >
          <p className="text-lg">Exercici 2.3</p>
          <p className="text-sm opacity-90">Tiempo: {seconsAct3}s</p>
        </button>
      </div>

      <div className="card">
        {visibility_poke && <Pokemon list_pokemon={list_poke}></Pokemon>}
      </div>

      <p className="read-the-docs text-gray-400 text-sm mt-8">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
