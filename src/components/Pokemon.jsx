function Pokemon({ list_pokemon }) {
  console.log(list_pokemon);
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-500 via-red-600 to-red-700 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-white text-center mb-8 drop-shadow-lg">
          Pokédex
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list_pokemon.map((poke) => (
            <div
              key={poke.id}
              className="bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-red-500/50 border-4 border-red-800"
            >
              <div className="bg-gradient-to-br from-red-600 to-red-700 p-4 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-white capitalize">
                  {poke.name}
                </h2>
                <span className="bg-white text-red-700 font-bold px-3 py-1 rounded-full text-sm">
                  #{poke.id.toString().padStart(3, "0")}
                </span>
              </div>

              <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-6 flex justify-center">
                <div className="bg-white rounded-full p-4 shadow-inner">
                  <img
                    src={poke.sprites.front_default}
                    alt={poke.name}
                    className="w-32 h-32 object-contain"
                  />
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">
                    Tipo
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    {poke.types.map((tipo, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 rounded-full text-white font-semibold text-sm capitalize bg-gradient-to-r from-blue-500 to-purple-500 shadow-md"
                      >
                        {tipo.type.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-3 border-2 border-gray-200">
                    <p className="text-xs text-gray-500 font-semibold uppercase">
                      Peso
                    </p>
                    <p className="text-xl font-bold text-gray-800">
                      {poke.weight / 10} kg
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 border-2 border-gray-200">
                    <p className="text-xs text-gray-500 font-semibold uppercase">
                      Altura
                    </p>
                    <p className="text-xl font-bold text-gray-800">
                      {poke.height / 10} m
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Pokemon;
