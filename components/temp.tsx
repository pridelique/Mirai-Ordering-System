<div className="mt-4 flex items-center gap-2">

        {/* Add to cart */}
        <button
          onClick={() => setQty(1)}
          className={`
            flex-1 font-bold text-[10px] py-1.5 rounded-sm transition
            ${hasQty
              ? "bg-indigo-500 hover:bg-indigo-400"
              : "bg-gray-700 text-gray-400 cursor-pointer hover:bg-gray-600"
            }
          `}
        >
          {hasQty ? "Add to cart" : "Select quantity"}
        </button>

        {/* quantity */}
        <div className={`
          flex items-center border rounded-md overflow-hidden text-[10px]
          ${hasQty ? "border-gray-600 bg-gray-700" : "border-gray-700 bg-gray-800 opacity-60"}
        `}>
          <button
            onClick={() => setQty(Math.max(0, qty - 1))}
            className="px-2 py-1.5 hover:bg-gray-600"
          >
            -
          </button>

          <span className="w-8 flex items-center justify-center font-bold">
            {qty}
          </span>

          <button
            onClick={() => setQty(qty + 1)}
            className="px-2 py-1.5 hover:bg-gray-600"
          >
            +
          </button>
        </div>

      </div>