/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/prop-types */
/* eslint-disable no-undef */
import { useCallback } from "react";
import { createContext, useContext, useReducer, useEffect } from "react";

const Cities = createContext();
function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, isLoading: true };
    case "cities/loaded":
      return { ...state, isLoading: false, cities: action.payload };
    case "city/loaded":
      return { ...state, isLoading: false, currentCity: action.payload };
    case "city/created":
      return {
        ...state,
        isLoading: false,
        cities: [...state.cities, action.payload],
        currentCity: action.payload,
      };
    case "city/deleted":
      return {
        ...state,
        isLoading: false,
        cities: state.cities.filter((city) => city.id !== action.payload),
      };
    case "rejected":
      return { ...state, isLoading: false };
    default:
      throw new Error("Unknown action type");
  }
}
const initialState = {
  cities: [],
  currentCity: {},
  isLoading: false,
};


function CitiesProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    async function fetchCities() {
      dispatch({ type: "loading" });
      try {
        const res = await fetch("http://localhost:8080/cities");
        const data = await res.json();
        dispatch({ type: "cities/loaded", payload: data });
      } catch (e) {
        alert(e.message);
        dispatch({ type: "rejected" });
      }
    }
    fetchCities();
  }, []);

const getCity =useCallback( async function getCity(id) {
    dispatch({ type: "loading" });
    try {
      const res = await fetch(`http://localhost:8080/cities/${id}`);
      const data = await res.json();
      dispatch({ type: "city/loaded", payload: data });
    } catch (e) {
      alert(e.message);
      dispatch({ type: "rejected" });
    }
  },[]);

  async function createCity(newCity) {
    dispatch({ type: "loading" });
    try {
      const res = await fetch(`http://localhost:8080/cities/`, {
        method: "POST",
        body: JSON.stringify(newCity),
        headers: { "Content-Type": "application/json" },
      });
      const data = await res.json();
      dispatch({ type: "city/created", payload: data });
    } catch (e) {
      alert(e.message);
      dispatch({ type: "rejected" });
    }
  }

  async function deleteCity(id) {
    dispatch({ type: "loading" });
    try {
      await fetch(`http://localhost:8080/cities/${id}`, {
        method: "DELETE",
      });
      dispatch({ type: "city/deleted", payload: id });
    } catch (e) {
      alert(e.message);
      dispatch({ type: "rejected" });
    }
  }

  return (
    <Cities.Provider
      value={{
        cities: state.cities,
        currentCity: state.currentCity,
        isLoading: state.isLoading,
        getCity,
        createCity,
        deleteCity,
      }}
    >
      {children}
    </Cities.Provider>
  );
}

function useCities() {
  return useContext(Cities);
}

export { CitiesProvider, useCities };
